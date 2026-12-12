import zipfile,io,re,shutil
import sys; src=sys.argv[1] if len(sys.argv)>1 else 'metrix_case_presentation.pptx'; dst='/tmp/out.pptx'; T='Команда compassion'.encode()
def fx(b):
    zi=zipfile.ZipFile(io.BytesIO(b)); o=io.BytesIO(); zo=zipfile.ZipFile(o,'w',zipfile.ZIP_DEFLATED)
    for it in zi.infolist():
        if it.is_dir(): continue
        d=zi.read(it.filename)
        if it.filename.startswith('docProps/'): d=d.replace(b'PptxGenJS',T)
        zo.writestr(it,d)
    zo.close(); return o.getvalue()
zin=zipfile.ZipFile(src); zout=zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    if it.is_dir(): continue
    d=zin.read(it.filename)
    if it.filename.endswith('.xlsx'): d=fx(d)
    elif it.filename.startswith('docProps/'):
        d=re.sub(rb'<Company>[^<]*</Company>','<Company>XCELERATE 2026</Company>'.encode(),d.replace(b'PptxGenJS',T))
    zout.writestr(it,d)
zout.close(); shutil.move(dst,src)
