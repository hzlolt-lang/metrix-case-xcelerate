"""Кейс metrix: полное решение одним запуском:  python solve.py
Путь к данным задаётся в одном месте: DATA."""
import shutil
from pathlib import Path
import warnings
import numpy as np
import pandas as pd
import lightgbm as lgb
from sklearn.model_selection import GroupKFold

from features import build, pair_features, SEED

warnings.filterwarnings("ignore")
DATA = Path("data")
OUT = Path("submission")
MAX_NEW = 15
N_CAT = 6
SEEDS = (1, 2, 3)
PARAMS = dict(objective="l1", learning_rate=0.03, num_leaves=15, min_data_in_leaf=20,
              feature_fraction=0.8, bagging_fraction=0.8, bagging_freq=1, lambda_l2=1.0,
              verbose=-1, deterministic=True, force_row_wise=True, num_threads=2)
ROUNDS = 600


def fit_predict(Xtr, ytr, Xte_list):
    preds = [np.zeros(len(X)) for X in Xte_list]
    for s in SEEDS:
        m = lgb.train(dict(PARAMS, seed=s), lgb.Dataset(Xtr, ytr), ROUNDS)
        for i, X in enumerate(Xte_list):
            preds[i] += m.predict(X) / len(SEEDS)
    return preds, m


def err(p_log, y_log):
    return float(np.exp(np.mean(np.abs(p_log - y_log))))


def metrics(pred, y):
    pred = np.clip(pred, 0, None); y = np.asarray(y, float)
    m = y > 0
    return {"ошибка в разах": round(err(np.log1p(pred), np.log1p(y)), 3),
            "WAPE": round(float(np.abs(pred - y).sum() / y.sum()), 3),
            "±30%": round(float((np.abs(pred[m] - y[m]) <= 0.3 * y[m]).mean()), 3),
            "прогноз/факт": round(float(pred.sum() / y.sum()), 2), "пар": int(len(y))}


def starter_baseline(ctx, pairs):
    """Базовое решение из starter.ipynb (тип точки, сети отдельно, медиана q стоящих пар)."""
    o, st = ctx["o"], ctx["st"]
    cat = dict(zip(o["outlet_id"], np.where(o["is_key_account"] == 1, "KA", o["type"])))
    s = st[st["n_ship"] >= 2].copy()
    s["c"] = s["outlet_id"].map(cat)
    rate = s.groupby(["sku_id", "c"])["q"].median()
    med = s.groupby("sku_id")["q"].median()
    c = pairs["outlet_id"].map(cat)
    r = [rate.get((k, cc), np.nan) for k, cc in zip(pairs["sku_id"], c)]
    return pd.Series(r).fillna(pairs["sku_id"].map(med).reset_index(drop=True)).fillna(0).values


def main():
    OUT.mkdir(exist_ok=True)
    shutil.copyfile(Path(__file__).with_name("method.md"), OUT / "method.md")  # описание метода лежит рядом с кодом
    rep = []  # строки отчёта
    ctx = build(DATA)
    d, o, st = ctx["d"], ctx["o"], ctx["st"]
    skus, val, test = d["skus"], d["val_pairs"], d["test_pairs"]
    rep.append(f"Очистка: строк {ctx['info']['rows']:,}, дублей убрано {ctx['info']['dups']:,}, "
               f"исправлено количество в {ctx['info']['fixed_qty']:,} строках (по сумме документа).")

    # ---------- обучение на val_pairs ----------
    Fv = pair_features(val, ctx)
    feats = [c for c in Fv.columns if c != "outlet_id"]
    yv = np.log1p(val["units_per_month"].values)

    oof = np.zeros(len(yv))
    folds = list(GroupKFold(5).split(Fv, yv, val["outlet_id"]))
    for tr, te in folds:
        (p,), _ = fit_predict(Fv.iloc[tr][feats], yv[tr], [Fv.iloc[te][feats]])
        oof[te] = p

    # все пары точка × товар (для категорий и плана)
    allp = pd.MultiIndex.from_product([o["outlet_id"], skus["sku_id"]],
                                      names=["outlet_id", "sku_id"]).to_frame(index=False)
    Ft = pair_features(test, ctx)
    Fa = pair_features(allp, ctx)
    (pt, pa), model = fit_predict(Fv[feats], yv, [Ft[feats], Fa[feats]])

    # сети: в val всего 18 пар (12 точек), модель их занижает. Для сетей берём простое правило
    # (медиана товара по типу + сила точки) со сдвигом, оцененным только по парам сетей.
    # Честная проверка: сдвиг считается внутри фолда по обучающим парам сетей.
    def simple_log(F):
        return F["type_plus_gscale"].fillna(F["med_type"]).fillna(F["med_sku"]).values
    sl = simple_log(Fv); ka = (Fv["is_key_account"] == 1).values
    shift_ka = float(np.median(sl[ka] - yv[ka]))
    def ka_rule(p, F):
        k = (F["is_key_account"] == 1).values
        p = p.copy(); p[k] = simple_log(F)[k] - shift_ka
        return p
    oof_raw = oof.copy()
    for tr, te in folds:
        trk = tr[ka[tr]]
        sh = float(np.median(sl[trk] - yv[trk]))
        m = np.zeros(len(yv), bool); m[te] = True; m &= ka
        oof[m] = sl[m] - sh
    pt = ka_rule(pt, Ft); pa = ka_rule(pa, Fa)
    rep.append(f"Сети: ошибка до смешивания {err(oof_raw[Fv.is_key_account == 1], yv[Fv.is_key_account == 1]):.2f}, "
               f"после {err(oof[Fv.is_key_account == 1], yv[Fv.is_key_account == 1]):.2f} (сети, 18 пар).")
    resid = yv - oof
    # проверка правила выбора постановок на val (как S3: +выручка за месяц, если партия ушла за 2 мес., иначе −стоимость партии)
    _sk = skus.set_index("sku_id"); _b = val.merge(o[["outlet_id", "rep_id"]], on="outlet_id")
    _pr = _b["sku_id"].map(_sk["price_kzt"]).values; _mp = _b["sku_id"].map(_sk["min_pack"]).values
    _R = np.quantile(resid, np.linspace(0.005, 0.995, 100)); _ys = np.expm1(oof[:, None] + _R[None, :]).clip(0)
    _ok = 2 * _ys >= _mp[:, None]; _b["p_ok"] = _ok.mean(1)
    _b["ev"] = np.where(_ok, _ys * _pr[:, None], -_mp[:, None] * _pr[:, None]).mean(1)
    _y = val["units_per_month"].values
    _b["gain"] = np.where(2 * _y >= _mp, _y * _pr, -_mp * _pr)
    bt_rows = []
    for th in [0.0, 0.5, 0.6, 0.7, 0.8]:
        sel = _b[(_b["ev"] > 0) & (_b["p_ok"] >= th)].sort_values("ev", ascending=False).groupby("rep_id").head(MAX_NEW)
        bt_rows.append((th, len(sel), sel["gain"].sum() / 1e6, (sel["gain"] < 0).mean()))
    orc = _b[_b["gain"] > 0].sort_values("gain", ascending=False).groupby("rep_id").head(MAX_NEW)["gain"].sum() / 1e6
    rep.append("\n## Проверка выбора постановок на val (правило S3, по 15 на ТП)\n\n| порог p_ok | строк | итог, млн ₸ | доля провалов |\n|---|---|---|---|\n"
               + "\n".join(f"| {a} | {b} | {c:.2f} | {d:.0%} |" for a, b, c, d in bt_rows)
               + f"\n\nИдеальный выбор (знает ответ): {orc:.2f} млн ₸. Берём порог 0,7: почти тот же итог, меньше провалов.")

    # ---------- forecast.csv ----------
    fc = test[["outlet_id", "sku_id"]].copy()
    fc["units_per_month"] = np.round(np.expm1(pt).clip(0), 2)
    fc.to_csv(OUT / "forecast.csv", index=False)

    # ---------- отчёт по ошибке ----------
    vv = val.merge(o[["outlet_id", "type", "is_new", "is_key_account", "locality"]], on="outlet_id") \
            .merge(skus[["sku_id", "group", "name"]], on="sku_id")
    vv["ours"] = np.expm1(oof).clip(0)
    vv["base"] = starter_baseline(ctx, val)
    vv["simple"] = np.expm1(Fv["type_plus_gscale"].fillna(Fv["med_type"]).fillna(Fv["med_sku"]).values
                            - np.median(Fv["type_plus_gscale"].fillna(Fv["med_type"]).fillna(Fv["med_sku"]) - yv)).clip(0)

    def table(by):
        rows = []
        for k, g in ([("все", vv)] if by is None else vv.groupby(by)):
            rows.append({"срез": k, "наша": metrics(g["ours"], g["units_per_month"])["ошибка в разах"],
                         "простое правило": metrics(g["simple"], g["units_per_month"])["ошибка в разах"],
                         "база": metrics(g["base"], g["units_per_month"])["ошибка в разах"], "пар": len(g)})
        return pd.DataFrame(rows).to_markdown(index=False)

    rep.append("\n## Ошибка на val_pairs (out-of-fold, ошибка в разах)\n")
    rep.append("Наша модель: " + str(metrics(vv["ours"], vv["units_per_month"])))
    rep.append("Простое правило: " + str(metrics(vv["simple"], vv["units_per_month"])))
    rep.append("База starter: " + str(metrics(vv["base"], vv["units_per_month"])))
    for by, t in [(None, "Всего"), ("group", "По группам"), ("type", "По типам точек"),
                  ("is_new", "Новые точки (1 = открылась недавно)"), ("is_key_account", "Сети (1)")]:
        rep.append(f"\n### {t}\n\n" + table(by))

    # перекос выбора
    bias = float(np.median(Fv["med_type"].values - yv))
    rep.append(f"\n## Перекос выбора\nМедиана стоящих пар того же типа точки выше факта новой постановки "
               f"в {np.exp(bias):.2f} раза. База starter: прогноз/факт = "
               f"{metrics(vv['base'], vv['units_per_month'])['прогноз/факт']}.")

    # где похожесть точек работает: kNN-оценка (с поправкой сдвига) против медианы типа, по товарам
    knn = Fv["knn"].fillna(Fv["med_type"]).values
    typ = Fv["med_type"].fillna(Fv["med_sku"]).values
    knn_c = knn - np.median(knn - yv)
    typ_c = typ - np.median(typ - yv)
    vv["e_knn"] = np.abs(knn_c - yv); vv["e_type"] = np.abs(typ_c - yv); vv["e_ours"] = np.abs(oof - yv)
    sim = vv.groupby(["sku_id", "name", "group"])[["e_knn", "e_type", "e_ours"]].mean().apply(np.exp).round(2)
    sim["похожесть помогает"] = np.where(sim["e_knn"] < sim["e_type"] * 0.97, "да",
                                         np.where(sim["e_knn"] > sim["e_type"] * 1.03, "нет, хуже", "не влияет"))
    sim = sim.reset_index().rename(columns={"e_knn": "похожие точки", "e_type": "медиана типа", "e_ours": "наша модель"})
    sim.to_csv(OUT / "similarity_by_sku.csv", index=False)
    rep.append("\n## Где «похожие точки продают похожее» работает (ошибка в разах на val)\n\n" +
               sim.groupby("group")[["похожие точки", "медиана типа", "наша модель"]].mean().round(2).to_markdown())
    rep.append("\n" + sim["похожесть помогает"].value_counts().to_string())

    big = vv.assign(r=np.abs(np.log1p(vv["ours"]) - np.log1p(vv["units_per_month"]))).nlargest(5, "r")
    rep.append("\n## Самые большие промахи\n\n" + big[["outlet_id", "name", "type", "is_new", "is_key_account",
                                                      "units_per_month", "ours"]].round(1).to_markdown(index=False))
    imp = pd.Series(model.feature_importance("gain"), feats).sort_values(ascending=False)
    rep.append("\n## Важность признаков (топ-12)\n\n" + (imp / imp.sum() * 100).round(1).head(12).to_markdown())

    # ---------- categories.csv ----------
    allp["pot"] = pa  # лог-потенциал
    allp = allp.merge(o[["outlet_id", "is_key_account", "rep_id", "type", "district"]], on="outlet_id")
    names = {6: ["A", "B", "C", "D", "E", "F"]}
    allp["category"] = "KA"
    for k, g in allp[allp["is_key_account"] == 0].groupby("sku_id"):
        q = pd.qcut(g["pot"].rank(method="first"), N_CAT, labels=names[N_CAT][::-1])
        allp.loc[g.index, "category"] = q.astype(str)
    allp[["outlet_id", "sku_id", "category"]].to_csv(OUT / "categories.csv", index=False)

    # подбор числа категорий: ошибка «медиана категории» на val (val-пары размечены той же моделью)
    # честная проверка: для val-пар берём out-of-fold прогноз, а не прогноз модели, видевшей их ответ
    vcat = val.merge(allp[["outlet_id", "sku_id", "is_key_account"]], on=["outlet_id", "sku_id"])
    vcat["pot"] = oof
    rows = []
    for k in (1, 3, 4, 5, 6):
        e = []
        for s, g in vcat.groupby("sku_id"):
            cut = allp[(allp["sku_id"] == s) & (allp["is_key_account"] == 0)]["pot"]
            edges = np.unique(np.quantile(cut, np.linspace(0, 1, k + 1)))
            c = np.where(g["is_key_account"] == 1, -1, np.clip(np.searchsorted(edges, g["pot"]) - 1, 0, k - 1))
            yy = np.log1p(g["units_per_month"].values)
            for cc in np.unique(c):
                mm = c == cc
                e.extend(np.abs(yy[mm] - np.median(yy[mm])))
        rows.append({"категорий": k, "ошибка в разах": round(float(np.exp(np.mean(e))), 3)})
    rep.append("\n## Сколько категорий брать (медиана факта в категории, val, out-of-fold)\n\n" + pd.DataFrame(rows).to_markdown(index=False))
    s01 = allp[allp["sku_id"] == "S19"].copy()
    s01["шт/мес"] = np.expm1(s01["pot"])
    port = s01.groupby("category").agg(точек=("outlet_id", "size"), медиана_шт=("шт/мес", "median"),
                                       мин=("шт/мес", "min"), макс=("шт/мес", "max"),
                                       пример=("outlet_id", "first")).round(1)
    tmix = s01.groupby(["category", "type"]).size().unstack(fill_value=0)
    port["чаще всего"] = tmix.apply(lambda r: ", ".join(f"{t} {v / r.sum():.0%}" for t, v in r.nlargest(2).items()), axis=1)
    rep.append("\n## Портрет категорий: Энергетик 0,45 л (S19)\n\n" + port.to_markdown())

    # ---------- plan.csv ----------
    sk = skus.set_index("sku_id")
    disc = 1.0  # сумма = штуки × цена прайса (требование организаторов)
    pos = ctx["ship"]
    last3 = pos[pos["m"] >= 9].groupby(["outlet_id", "sku_id"])["units"].sum().rename("u3")
    cur = st.merge(last3, left_on=["outlet_id", "sku_id"], right_index=True, how="left").fillna({"u3": 0})
    cur = cur.merge(o[["outlet_id", "rep_id", "first_m"]].rename(columns={"first_m": "o_first"}), on="outlet_id")
    act_m = (12 - cur[["first_m"]].max(axis=1).clip(lower=9)).clip(lower=1)
    cur["rate"] = np.where(cur["first_m"] <= 9, cur["u3"] / 3, cur["u3"] / act_m)
    cur["rate"] = np.maximum(cur["rate"], 0)
    # без движения: нет отгрузки дольше 3 обычных интервалов (не меньше 6 недель) или один завоз без повтора > 8 недель
    gap = cur["gap_days"].where(cur["n_ship"] > 1)
    stale = ((cur["n_ship"] > 1) & (cur["days_since_last"] > np.maximum(3 * gap, 42))) | \
            ((cur["n_ship"] == 1) & (cur["days_since_last"] > 56))
    cur["stale"] = stale
    rows_cur = cur[~stale & (cur["rate"] > 0)].copy()
    rows_cur["action"] = "current"
    rows_cur["units"] = rows_cur["rate"]
    rows_cur["reason"] = "Берёт регулярно: ~" + rows_cur["rate"].round(0).astype(int).astype(str) + " шт/мес за последние 3 месяца"

    dns1 = cur[stale].copy()
    dns1["action"] = "do_not_sell"; dns1["units"] = 0.0
    dns1["reason"] = np.where(dns1["n_ship"] == 1,
                              "Один завоз " + dns1["days_since_last"].astype(str) + " дн. назад, повторного заказа нет, товар лежит",
                              "Нет заказов " + dns1["days_since_last"].astype(str) + " дн. при обычном ритме раз в "
                              + gap[stale].fillna(0).round(0).astype(int).astype(str) + " дн., товар без движения")

    # кандидаты на новую постановку
    shipped = set(zip(st["outlet_id"], st["sku_id"]))
    valset = set(zip(val["outlet_id"], val["sku_id"]))
    cand = allp[[(a, b) not in shipped and (a, b) not in valset for a, b in zip(allp["outlet_id"], allp["sku_id"])]].copy()
    cand = cand.join(sk[["price_kzt", "min_pack", "weight_kg", "name"]], on="sku_id")
    R = np.quantile(resid, np.linspace(0.005, 0.995, 100))
    ysim = np.expm1(cand["pot"].values[:, None] + R[None, :]).clip(0)
    ok = 2 * ysim >= cand["min_pack"].values[:, None]
    price = cand["price_kzt"].values[:, None] * disc
    cand["p_ok"] = ok.mean(1)
    cand["ev"] = np.where(ok, ysim * price, -cand["min_pack"].values[:, None] * price).mean(1)  # как в S3: +выручка месяца или −партия
    cand["units"] = np.expm1(cand["pot"]).clip(0)
    new = cand[(cand["ev"] > 0) & (cand["p_ok"] >= 0.7)].sort_values("ev", ascending=False).groupby("rep_id").head(MAX_NEW).copy()
    new["action"] = "new"
    new["reason"] = ("Ожидаем ~" + new["units"].round(0).astype(int).astype(str) + " шт/мес; партия "
                     + new["min_pack"].astype(str) + " шт уйдёт за 2 мес. с вероятностью "
                     + (new["p_ok"] * 100).round(0).astype(int).astype(str) + "%")

    # не ставить: «похожие точки продают», а модель говорит, что партия не уйдёт
    naive = np.expm1(pair_features(cand[["outlet_id", "sku_id"]], ctx)["med_type"].fillna(0).values)
    cand["naive"] = naive
    trap = cand[(2 * cand["naive"] >= cand["min_pack"]) & (cand["p_ok"] <= 0.2)].copy()
    trap = trap.sort_values("naive", ascending=False).groupby("rep_id").head(20)
    trap["action"] = "do_not_sell"
    trap["reason"] = ("Точки этого типа берут ~" + trap["naive"].round(0).astype(int).astype(str)
                      + " шт/мес, но здесь ждём ~" + trap["units"].round(1).astype(str)
                      + " шт/мес, партия не уйдёт за 2 месяца")
    trap["units"] = 0.0

    plan = pd.concat([rows_cur, new, dns1, trap])[["rep_id", "outlet_id", "sku_id", "action", "units", "reason"]]
    plan = plan.join(sk[["price_kzt", "weight_kg"]], on="sku_id")
    plan["units"] = plan["units"].round(1)
    plan["amount_kzt"] = (plan["units"] * plan["price_kzt"] * disc).round()
    plan["kg"] = (plan["units"] * plan["weight_kg"]).round(2)
    plan = plan.sort_values(["rep_id", "action", "amount_kzt"], ascending=[True, True, False])
    plan = plan[["rep_id", "outlet_id", "sku_id", "action", "units", "amount_kzt", "kg", "reason"]]
    assert plan[plan["action"] == "new"].groupby("rep_id").size().max() <= MAX_NEW
    plan.to_csv(OUT / "plan.csv", index=False)

    summ = plan.groupby("action").agg(строк=("units", "size"), штук=("units", "sum"), тенге=("amount_kzt", "sum"))
    rep.append("\n## План на месяц\n\n" + summ.round(0).to_markdown())
    nn = new.assign(rev2=2 * new["units"] * new["price_kzt"] * disc)
    rep.append(f"\nНовых постановок: {len(new)}, ожидаемо +{nn['units'].sum():,.0f} шт/мес, "
               f"+{nn['units'].mul(nn['price_kzt'] * disc).sum():,.0f} ₸/мес. "
               f"Средняя вероятность, что партия уйдёт за 2 мес.: {new['p_ok'].mean():.0%}.")

    # проверка правила «без движения» на истории: срез на конец августа, смотрим, были ли потом заказы
    h = pos[(pos["doc_type"] == "отгрузка") & (pos["m"] <= 8)]
    cutoff = pd.Timestamp("2026-08-31")
    g = h.groupby(["outlet_id", "sku_id"])
    hs = pd.DataFrame({"n": g["doc_id"].nunique(), "first": g["date"].min(), "last": g["date"].max()})
    hs["gap"] = (hs["last"] - hs["first"]).dt.days / (hs["n"] - 1).clip(lower=1)
    hs["dsl"] = (cutoff - hs["last"]).dt.days
    fl = ((hs["n"] > 1) & (hs["dsl"] > np.maximum(3 * hs["gap"], 42))) | ((hs["n"] == 1) & (hs["dsl"] > 56))
    later = set(map(tuple, pos[(pos["doc_type"] == "отгрузка") & (pos["m"] >= 9)][["outlet_id", "sku_id"]].values))
    flagged = hs[fl].index
    fa = np.mean([k in later for k in flagged]) if len(flagged) else 0
    fl10 = hs["dsl"] > 70
    fa10 = np.mean([k in later for k in hs[fl10].index])
    rep.append(f"\n## Проверка «без движения» на истории (срез 31.08, смотрим сен-ноя)\n"
               f"Наше правило: помечено {len(flagged)} пар, из них потом снова заказали {fa:.0%}. "
               f"Правило starter «10 недель»: помечено {int(fl10.sum())}, снова заказали {fa10:.0%}.")

    # сводка по супервайзерам
    sv = plan.merge(d["reps"], on="rep_id")
    sup = sv.pivot_table(index="supervisor_id", columns="action", values="amount_kzt", aggfunc="sum", fill_value=0)
    sup["new_строк"] = sv[sv["action"] == "new"].groupby("supervisor_id").size()
    sup["dns_строк"] = sv[sv["action"] == "do_not_sell"].groupby("supervisor_id").size()
    rep.append("\n## Сводка по супервайзерам (₸/мес)\n\n" + sup.round(0).to_markdown())
    ex = new.merge(d["reps"], on="rep_id").merge(o[["outlet_id", "type", "district"]], on="outlet_id")
    r1 = ex[ex["rep_id"] == "R01"].head(5)
    rep.append("\n## Пример: ТП R01, новые постановки\n\n" + r1[["rep_name", "outlet_id", "type_y", "district_y", "name",
                                                                  "units", "p_ok"]].round(2).to_markdown(index=False)
               if "type_y" in r1 else "\n## Пример: ТП R01\n\n" + r1.to_markdown(index=False))

    (OUT / "report.md").write_text("# Отчёт решения (генерируется solve.py)\n\n" + "\n".join(rep), encoding="utf-8")
    print("\n".join(rep[:4]))
    print("готово:", sorted(p.name for p in OUT.iterdir()))


if __name__ == "__main__":
    np.random.seed(SEED)
    main()
