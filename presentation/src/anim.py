"""Добавляет в первые слайды переходы и анимацию появления по группам объектов (имена anim_/chart_/chartL_/zoom_)."""
import re, sys, zipfile, shutil

SRC = sys.argv[1]
N_ANIM = int(sys.argv[2])  # сколько первых слайдов анимировать
STEP = 300  # мс между группами


def effect(i, spid, kind, delay, first):
    node = "afterEffect" if first else "withEffect"
    ids = iter(range(i, i + 10))
    head = f'<p:par><p:cTn id="{next(ids)}" presetID="{{pid}}" presetClass="entr" presetSubtype="{{sub}}" fill="hold" nodeType="{node}"><p:stCondLst><p:cond delay="{delay}"/></p:stCondLst><p:childTnLst>'
    vis = f'<p:set><p:cBhvr><p:cTn id="{next(ids)}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>'
    tail = '</p:childTnLst></p:cTn></p:par>'
    if kind in ("chart", "chartL", "chartS"):
        flt = "wipe(right)" if kind == "chartL" else "wipe(up)"
        sub = 8 if kind == "chartL" else 4
        dur = 1600 if kind == "chartS" else 1000
        body = f'<p:animEffect transition="in" filter="{flt}"><p:cBhvr><p:cTn id="{next(ids)}" dur="{dur}"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        return head.format(pid=22, sub=sub) + vis + body + tail, next(ids)
    if kind == "wheel":
        body = f'<p:animEffect transition="in" filter="wheel(1)"><p:cBhvr><p:cTn id="{next(ids)}" dur="1400"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        return head.format(pid=21, sub=1) + vis + body + tail, next(ids)
    if kind == "drive":
        tl = '<p:tav tm="0"><p:val><p:strVal val="0-#ppt_w"/></p:val></p:tav><p:tav tm="85000"><p:val><p:strVal val="#ppt_x+0.01"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_x"/></p:val></p:tav>'
        body = (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="{next(ids)}" dur="1800" decel="40000" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                f'<p:attrNameLst><p:attrName>ppt_x</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>{tl}</p:tavLst></p:anim>')
        return head.format(pid=2, sub=8) + vis + body + tail, next(ids)
    if kind in ("flyL", "flyR", "flyT", "drop"):
        if kind == "drop":
            attr, tav = "ppt_y", [(0, "#ppt_y-0.22"), (70000, "#ppt_y+0.01"), (85000, "#ppt_y-0.006"), (100000, "#ppt_y")]
            dur, pid, sub = 380, 2, 1
        else:
            attr = "ppt_y" if kind == "flyT" else "ppt_x"
            start = {"flyL": "0-#ppt_w/2", "flyR": "1+#ppt_w/2", "flyT": "0-#ppt_h/2"}[kind]
            tav = [(0, start), (100000, "#" + attr)]
            dur, pid, sub = 800, 2, {"flyL": 8, "flyR": 2, "flyT": 1}[kind]
        tl = "".join(f'<p:tav tm="{t}"><p:val><p:strVal val="{v}"/></p:val></p:tav>' for t, v in tav)
        body = (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="{next(ids)}" dur="{dur}" decel="50000" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                f'<p:attrNameLst><p:attrName>{attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>{tl}</p:tavLst></p:anim>')
        return head.format(pid=pid, sub=sub) + vis + body + tail, next(ids)
    if kind in ("zoom", "pop"):
        def sc(attr):
            return (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{next(ids)}" dur="700" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                    f'<p:attrNameLst><p:attrName>{attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:fltVal val="0"/></p:val></p:tav>'
                    f'<p:tav tm="100000"><p:val><p:strVal val="#{attr}"/></p:val></p:tav></p:tavLst></p:anim>')
        body = sc("ppt_w") + sc("ppt_h") + f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{next(ids)}" dur="700"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        return head.format(pid=53, sub=16) + vis + body + tail, next(ids)
    if kind == "pulse":
        body = f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{next(ids)}" dur="400"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        ent = head.format(pid=10, sub=0) + vis + body + tail
        e1 = next(ids)
        emph = (f'<p:par><p:cTn id="{e1}" presetID="6" presetClass="emph" presetSubtype="0" fill="hold" nodeType="withEffect"><p:stCondLst><p:cond delay="{delay + 500}"/></p:stCondLst><p:childTnLst>'
                f'<p:animScale><p:cBhvr><p:cTn id="{next(ids)}" dur="550" autoRev="1" repeatCount="indefinite" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr><p:by x="118000" y="118000"/></p:animScale>'
                '</p:childTnLst></p:cTn></p:par>')
        return ent + emph, next(ids)
    # плавное появление со сдвигом снизу
    body = (f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{next(ids)}" dur="500"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
            f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{next(ids)}" dur="500" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr>'
            f'<p:tavLst><p:tav tm="0"><p:val><p:strVal val="#ppt_y+0.04"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_y"/></p:val></p:tav></p:tavLst></p:anim>')
    return head.format(pid=42, sub=0) + vis + body + tail, next(ids)


def timing(objs):
    objs.sort(key=lambda o: (o[2], o[0]))
    nid = 5
    parts = []
    first = True
    cnt = {}
    gstart, cur = {}, 0
    for spid, kind, g in objs:  # группа начинается после «хвоста» предыдущей
        if g not in gstart:
            gstart[g] = cur
        k = cnt.get(g, 0)
        extra = k * 12 if kind == "drop" else (k * 450 if kind.startswith("fly") else 0)
        cnt[g] = k + (1 if kind == "drop" or kind.startswith("fly") else 0)
        cur = max(cur, gstart[g] + extra + (STEP + 500 if kind == "pop" else STEP))
    cnt = {}
    for spid, kind, g in objs:
        k = cnt.get(g, 0)
        extra = k * 12 if kind == "drop" else (k * 450 if kind.startswith("fly") else 0)
        cnt[g] = k + (1 if kind == "drop" or kind.startswith("fly") else 0)
        x, nid = effect(nid, spid, kind, gstart[g] + extra, first)
        parts.append(x)
        first = False
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            + "".join(parts) +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')


SPEED = 0.5  # во сколько раз короче анимации и паузы
def faster(xml):
    xml = re.sub(r'dur="(\d+)"', lambda m: f'dur="{m.group(1) if m.group(1) == "1" else max(150, int(int(m.group(1)) * SPEED))}"', xml)
    return re.sub(r'<p:cond delay="(\d+)"/>', lambda m: f'<p:cond delay="{int(int(m.group(1)) * SPEED)}"/>', xml)

zin = zipfile.ZipFile(SRC)
tmp = SRC + ".tmp"
zout = zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    d = zin.read(it.filename)
    m = re.fullmatch(r"ppt/slides/slide(\d+)\.xml", it.filename)
    if m and int(m.group(1)) <= N_ANIM:
        x = d.decode()
        objs = [(int(i), k, int(g)) for i, k, g in re.findall(r'<p:cNvPr id="(\d+)" name="(anim|chartL|chartS|chart|zoom|wheel|drop|pulse|flyL|flyR|flyT|pop|drive)_(\d+)_\d+"', x)]
        trans = '<p:transition spd="med"><p:fade/></p:transition>'
        add = trans + (faster(timing(objs)) if objs else "")
        x = x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + add, 1)
        d = x.encode()
    zout.writestr(it, d)
zout.close()
shutil.move(tmp, SRC)
print("animated slides:", N_ANIM)
