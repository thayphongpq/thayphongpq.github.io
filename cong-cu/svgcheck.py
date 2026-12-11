import sys,re,xml.etree.ElementTree as ET
def walk(e,inh,out,W):
    a=dict(inh)
    for k in ('text-anchor','font-size','font-weight'):
        if e.get(k): a[k]=e.get(k)
    st=e.get('style') or ''
    for k in ('text-anchor','font-size','font-weight'):
        m=re.search(k+r'\s*:\s*([^;]+)',st)
        if m:a[k]=m.group(1).strip()
    if e.tag.endswith('}text') or e.tag=='text':
        txt=''.join(e.itertext()).strip()
        try:
            x=float((e.get('x') or '0').split()[0]);fs=float(re.sub('[^0-9.]','',a.get('font-size','16')) or 16)
        except: return
        f=0.58 if str(a.get('font-weight','400')) in ('700','800','bold','600') else 0.52
        w=len(txt)*fs*f;an=a.get('text-anchor','start')
        lo,hi={'middle':(x-w/2,x+w/2),'end':(x-w,x)}.get(an,(x,x+w))
        if lo<-2 or hi>W+2: out.append(f'{txt[:40]!r} {lo:.0f}..{hi:.0f}/{W:.0f}')
    for c in e: walk(c,a,out,W)
for f in sys.argv[1:]:
    r=ET.parse(f).getroot();W=float(r.get('viewBox').split()[2]);out=[]
    walk(r,{},out,W);print('/'.join(f.split('/')[-2:]),'OK' if not out else out)
