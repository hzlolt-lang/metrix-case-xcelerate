"""Очистка отгрузок и признаки для пар «точка × товар»."""
from pathlib import Path
import numpy as np
import pandas as pd

HIST_END = pd.Timestamp("2026-11-29")
SEED = 42


def load(data: Path):
    d = {n: pd.read_csv(data / f"{n}.csv") for n in
         ["outlets", "skus", "reps", "shipments", "val_pairs", "test_pairs"]}
    return d


def clean_shipments(ship, skus):
    """Убираем дубли строк и чиним ошибки количества по сумме документа."""
    n0 = len(ship)
    ship = ship.drop_duplicates().copy()
    x = ship.merge(skus[["sku_id", "price_kzt", "min_pack"]], on="sku_id", how="left")
    disc = 0.965  # типичная цена отгрузки = 96,5% прайса
    ratio = x["amount_kzt"] / (x["units"].replace(0, np.nan) * x["price_kzt"])
    bad = ratio.isna() | (ratio.abs() < 0.7) | (ratio.abs() > 1.3)
    est = x["amount_kzt"] / (x["price_kzt"] * disc)
    packs = np.maximum(np.round(np.abs(est) / x["min_pack"]), 1) * np.sign(est)
    fixed = packs * x["min_pack"]
    x.loc[bad, "units"] = fixed[bad]
    x["date"] = pd.to_datetime(x["date"])
    x["m"] = (x["date"].dt.year - 2025) * 12 + x["date"].dt.month - 12  # 0..11
    info = {"rows": n0, "dups": n0 - len(ship), "fixed_qty": int(bad.sum())}
    return x.drop(columns=["price_kzt", "min_pack"]), info


def pair_stats(ship):
    """Статистика по стоящим парам."""
    pos = ship[ship["doc_type"] == "отгрузка"]
    g = pos.groupby(["outlet_id", "sku_id"])
    st = pd.DataFrame({"first": g["date"].min(), "last": g["date"].max(),
                       "n_ship": g["doc_id"].nunique(), "first_m": g["m"].min()})
    st["units"] = ship.groupby(["outlet_id", "sku_id"])["units"].sum().reindex(st.index).clip(lower=0)
    st["months"] = (12 - st["first_m"]).clip(lower=1)
    st["q"] = st["units"] / st["months"]
    # средний интервал между заказами
    st["gap_days"] = (st["last"] - st["first"]).dt.days / (st["n_ship"] - 1).clip(lower=1)
    st["days_since_last"] = (HIST_END - st["last"]).dt.days
    return st.reset_index()


def outlet_table(outlets, ship, st, skus):
    o = outlets.copy()
    o["is_new"] = o["opened_at"].notna().astype(int)
    first_any = ship.groupby("outlet_id")["m"].min()
    o["first_m"] = o["outlet_id"].map(first_any).fillna(11)
    o["age_m"] = 12 - o["first_m"]
    pos = ship[ship["doc_type"] == "отгрузка"]
    tot = pos.groupby("outlet_id").agg(kzt=("amount_kzt", "sum"), docs=("doc_id", "nunique"))
    o = o.merge(tot, left_on="outlet_id", right_index=True, how="left").fillna({"kzt": 0, "docs": 0})
    o["kzt_m"] = o["kzt"] / o["age_m"].clip(lower=1)
    o["docs_m"] = o["docs"] / o["age_m"].clip(lower=1)
    stocked = st[st["n_ship"] >= 2].merge(skus[["sku_id", "group"]], on="sku_id")
    o["n_sku"] = o["outlet_id"].map(stocked.groupby("outlet_id").size()).fillna(0)
    grp = stocked.groupby(["outlet_id", "group"])["q"].sum().unstack(fill_value=0)
    share = grp.div(grp.sum(1), axis=0)
    share.columns = [f"sh_{i}" for i in range(share.shape[1])]
    o = o.merge(share, left_on="outlet_id", right_index=True, how="left")
    for c in share.columns:
        o[c] = o[c].fillna(0)
    return o


def matrix(st, outlets, skus):
    """Матрица log1p(q) по стоящим парам (NaN, если товара нет)."""
    s = st[st["n_ship"] >= 2]
    M = s.pivot(index="outlet_id", columns="sku_id", values="q")
    M = M.reindex(index=outlets["outlet_id"], columns=skus["sku_id"])
    return np.log1p(M)


def svd_impute(L, rank=6, iters=30):
    """Дозаполнение матрицы низкоранговым приближением (рекомендательный подход)."""
    X = L.values.copy()
    mask = ~np.isnan(X)
    col_mean = np.nanmean(X, axis=0)
    row_off = np.nanmean(X - col_mean, axis=1)
    row_off = np.nan_to_num(row_off)
    base = col_mean[None, :] + row_off[:, None]
    Z = np.where(mask, X, base)
    for _ in range(iters):
        mu = Z.mean(0)
        U, S, Vt = np.linalg.svd(Z - mu, full_matrices=False)
        R = (U[:, :rank] * S[:rank]) @ Vt[:rank] + mu
        Z = np.where(mask, X, R)
    return pd.DataFrame(R, index=L.index, columns=L.columns)


def knn_estimates(L, k=30):
    """Для каждой пары: взвешенное среднее log q у k самых похожих точек, где товар стоит,
    и доля похожих точек, где товар стоит вообще."""
    X = np.nan_to_num(L.values)
    norm = np.linalg.norm(X, axis=1, keepdims=True)
    Xn = X / np.where(norm == 0, 1, norm)
    S = Xn @ Xn.T
    np.fill_diagonal(S, -1)
    has = ~np.isnan(L.values)
    n, m = X.shape
    est = np.full((n, m), np.nan)
    pen = np.zeros((n, m))
    top_all = np.argsort(-S, axis=1)[:, :50]
    for j in range(m):
        idx = np.where(has[:, j])[0]
        if len(idx) == 0:
            continue
        Sj = S[:, idx]
        kk = min(k, len(idx))
        part = np.argpartition(-Sj, kk - 1, axis=1)[:, :kk]
        w = np.take_along_axis(Sj, part, 1).clip(min=1e-3)
        vals = L.values[idx][:, j][part]
        est[:, j] = (w * vals).sum(1) / w.sum(1)
        pen[:, j] = has[top_all, j].mean(1)
    return (pd.DataFrame(est, index=L.index, columns=L.columns),
            pd.DataFrame(pen, index=L.index, columns=L.columns))


def build(data: Path):
    d = load(data)
    ship, info = clean_shipments(d["shipments"], d["skus"])
    st = pair_stats(ship)
    o = outlet_table(d["outlets"], ship, st, d["skus"])
    L = matrix(st, d["outlets"], d["skus"])
    svd = svd_impute(L)
    knn, pen = knn_estimates(L)

    # сегментные медианы и проникновение
    s2 = st[st["n_ship"] >= 2].merge(o[["outlet_id", "type", "district", "locality", "is_key_account"]], on="outlet_id")
    s2["lq"] = np.log1p(s2["q"])
    n_type = o.groupby("type").size()
    seg = {}
    for key in [["type"], ["district"], ["locality"], ["type", "locality"], ["type", "district"]]:
        name = "_".join(key)
        agg = s2.groupby(["sku_id"] + key)["lq"].agg(["median", "size"]).reset_index()
        agg.columns = ["sku_id"] + key + [f"med_{name}", f"cnt_{name}"]
        seg[name] = (key, agg)
    sku_stats = s2.groupby("sku_id")["lq"].median().rename("med_sku").reset_index()
    sku_stats["pen_sku"] = sku_stats["sku_id"].map(s2.groupby("sku_id").size()) / len(o)

    # масштаб точки: насколько точка продаёт больше типичной точки своего типа по другим товарам
    s2 = s2.merge(seg["type"][1][["sku_id", "type", "med_type"]], on=["sku_id", "type"])
    s2["res"] = s2["lq"] - s2["med_type"]
    scale = s2.groupby("outlet_id")["res"].median().rename("outlet_scale")
    s2 = s2.merge(d["skus"][["sku_id", "group"]], on="sku_id")
    gscale = s2.groupby(["outlet_id", "group"])["res"].median().rename("group_scale").reset_index()

    ctx = dict(d=d, ship=ship, st=st, o=o, L=L, svd=svd, knn=knn, pen=pen, seg=seg,
               sku_stats=sku_stats, scale=scale, gscale=gscale, info=info)
    ctx.update(affinity(ctx))
    return ctx


def affinity(ctx):
    """«Сродство» точки к товару: насколько точка продаёт товар выше/ниже типичной точки своего типа,
    за вычетом общей силы точки. Из него получаем связи товаров (item-item) и районов."""
    L, o = ctx["L"], ctx["o"]
    med = ctx["seg"]["type"][1].pivot(index="type", columns="sku_id", values="med_type")
    T = o.set_index("outlet_id").loc[L.index, "type"].values
    Rm = L.to_numpy().copy() - med.reindex(columns=L.columns).loc[T].to_numpy()
    with np.errstate(all="ignore"):
        osc = np.nan_to_num(np.nanmedian(Rm, axis=1))
    R2 = Rm - osc[:, None]
    C = pd.DataFrame(Rm, columns=L.columns).corr(min_periods=30).to_numpy().copy()
    C2 = pd.DataFrame(R2, columns=L.columns).corr(min_periods=30).to_numpy().copy()
    np.fill_diagonal(C, np.nan); np.fill_diagonal(C2, np.nan)
    R2df = pd.DataFrame(R2, index=L.index, columns=L.columns)
    svd3 = svd_impute(R2df, rank=3).to_numpy(); svd8 = svd_impute(R2df, rank=8).to_numpy()
    long = R2df.stack().rename("a").reset_index().merge(o[["outlet_id", "district", "locality", "type"]], on="outlet_id")
    aff = {}
    for key in (["district"], ["locality"], ["type", "district"]):
        nm = "aff_" + "_".join(key)
        aff[nm] = (key, long.groupby(["sku_id"] + key)["a"].median().rename(nm).reset_index())
    return dict(Rm=Rm, R2=R2, Citem=C, Caff=C2, svd_aff3=svd3, svd_aff8=svd8, aff=aff)


def _item(M, C, r, c, topn=5):
    """Взвешенное среднее по 5 самым «родственным» товарам, которые точка уже берёт."""
    out = np.full(len(r), np.nan); outw = np.zeros(len(r))
    for i, (a, b) in enumerate(zip(r, c)):
        cc = C[b]; row = M[a]
        ok = ~np.isnan(row) & ~np.isnan(cc)
        if not ok.any():
            continue
        idx = np.where(ok)[0]
        top = idx[np.argsort(-cc[idx], kind="stable")][:topn]
        w = np.clip(cc[top], 0, None)
        if w.sum() > 0:
            out[i] = (w * row[top]).sum() / w.sum(); outw[i] = w.mean()
    return out, outw


CAT = ["type", "district", "locality", "sku_id", "group"]


def pair_features(pairs, ctx):
    d, o = ctx["d"], ctx["o"]
    f = pairs[["outlet_id", "sku_id"]].copy()
    ocols = ["outlet_id", "type", "area_m2", "checkouts", "district", "locality", "is_key_account",
             "is_new", "age_m", "kzt_m", "docs_m", "n_sku"] + [c for c in o.columns if c.startswith("sh_")]
    f = f.merge(o[ocols], on="outlet_id", how="left")
    f = f.merge(d["skus"][["sku_id", "group", "price_kzt", "min_pack", "weight_kg"]], on="sku_id", how="left")
    f = f.merge(ctx["sku_stats"], on="sku_id", how="left")
    for name, (key, agg) in ctx["seg"].items():
        f = f.merge(agg, on=["sku_id"] + key, how="left")
    f["pen_type"] = f["cnt_type"] / f["type"].map(o.groupby("type").size())
    f["outlet_scale"] = f["outlet_id"].map(ctx["scale"])
    f = f.merge(ctx["gscale"], on=["outlet_id", "group"], how="left")
    oi = {k: i for i, k in enumerate(ctx["L"].index)}
    si = {k: i for i, k in enumerate(ctx["L"].columns)}
    r = f["outlet_id"].map(oi).values
    c = f["sku_id"].map(si).values
    f["svd"] = ctx["svd"].values[r, c]
    f["knn"] = ctx["knn"].values[r, c]
    f["pen_nb"] = ctx["pen"].values[r, c]
    f["type_plus_scale"] = f["med_type"] + f["outlet_scale"].fillna(0)
    f["type_plus_gscale"] = f["med_type"] + f["group_scale"].fillna(f["outlet_scale"]).fillna(0)
    if "aff" in ctx:
        for nm, (key, tab) in ctx["aff"].items():
            f[nm] = f[["sku_id"] + key].astype(str).merge(tab.astype({k: str for k in ["sku_id"] + key}),
                                                          on=["sku_id"] + key, how="left")[nm].values
        f["pred_aff"] = f["med_type"] + f["outlet_scale"].fillna(0) + f["aff_district"].fillna(0)
        f["item_res"], f["item_w"] = _item(ctx["Rm"], ctx["Citem"], r, c)
        f["item_aff"], f["item_aff_w"] = _item(ctx["R2"], ctx["Caff"], r, c)
        f["svd_aff3"] = ctx["svd_aff3"][r, c]
        f["svd_aff8"] = ctx["svd_aff8"][r, c]
    cats = {"type": sorted(o["type"].unique()), "district": sorted(o["district"].unique()),
            "locality": sorted(o["locality"].unique()), "sku_id": sorted(d["skus"]["sku_id"]),
            "group": sorted(d["skus"]["group"].unique())}
    for col in CAT:
        f[col] = pd.Categorical(f[col], categories=cats[col])
    return f


FEATS = None  # заполняется в solve.py


def masked_ctx(ctx, drop):
    """Копия контекста, где пары drop считаются отсутствующими (чтобы признаки не подглядывали в ответ)."""
    c = dict(ctx)
    L = ctx["L"].copy()
    oi = {k: i for i, k in enumerate(L.index)}
    si = {k: i for i, k in enumerate(L.columns)}
    r = drop["outlet_id"].map(oi).values
    cc = drop["sku_id"].map(si).values
    arr = L.values.copy()
    arr[r, cc] = np.nan
    L = pd.DataFrame(arr, index=L.index, columns=L.columns)
    c["L"] = L
    c["svd"] = svd_impute(L)
    long = L.stack().rename("lq").reset_index()
    long = long.merge(ctx["o"][["outlet_id", "type"]], on="outlet_id")
    med = ctx["seg"]["type"][1][["sku_id", "type", "med_type"]]
    long = long.merge(med, on=["sku_id", "type"])
    long["res"] = long["lq"] - long["med_type"]
    c["scale"] = long.groupby("outlet_id")["res"].median().rename("outlet_scale")
    long = long.merge(ctx["d"]["skus"][["sku_id", "group"]], on="sku_id")
    c["gscale"] = long.groupby(["outlet_id", "group"])["res"].median().rename("group_scale").reset_index()
    return c


def placements(ctx):
    """Настоящие постановки за год: первая отгрузка в месяце 1..9 у точки, которая работала раньше.
    Ответ: средние отгрузки на 2-й и 3-й месяц, как в val_pairs."""
    st = ctx["st"].merge(ctx["o"][["outlet_id", "first_m"]].rename(columns={"first_m": "o_first"}), on="outlet_id")
    pl = st[(st["first_m"] >= 1) & (st["first_m"] <= 9) & (st["o_first"] < st["first_m"])][["outlet_id", "sku_id", "first_m"]]
    mon = ctx["ship"].groupby(["outlet_id", "sku_id", "m"])["units"].sum().rename("u").reset_index()
    y = 0
    for k in (1, 2):
        t = pl.assign(m=pl["first_m"] + k).merge(mon, on=["outlet_id", "sku_id", "m"], how="left")["u"].fillna(0).values
        y = y + t
    pl = pl.reset_index(drop=True)
    pl["y"] = np.clip(y / 2, 0, None)
    return pl


def hist_features(ctx, pl, folds=5, seed=SEED):
    rng = np.random.RandomState(seed)
    fold = rng.randint(0, folds, len(pl))
    parts = []
    for k in range(folds):
        sub = pl[fold == k]
        c = masked_ctx(ctx, sub)
        parts.append(pair_features(sub, c).assign(_i=sub.index.values))
    F = pd.concat(parts).sort_values("_i").drop(columns="_i").reset_index(drop=True)
    return F
