import sys, os, re, html
from html.parser import HTMLParser
VOID = {'meta','link','img','br','hr','input','source','wbr','col','area','base','embed','param','track'}
mau = open(sys.argv[1], encoding='utf-8').read()
csp = re.search(r'<meta http-equiv="Content-Security-Policy"[^>]*>', mau).group(0)
for f in sys.argv[2:]:
    s = open(f, encoding='utf-8').read()
    loi = []
    class P(HTMLParser):
        def __init__(s2): super().__init__(); s2.st = []
        def handle_starttag(s2, t, a):
            if t in VOID:
                if t == 'img':
                    src = dict(a).get('src')
                    p = os.path.join(os.path.dirname(f), src)
                    if not os.path.exists(p): loi.append('thiếu hình ' + src)
                    if not dict(a).get('alt'): loi.append('img thiếu alt')
                return
            s2.st.append((t, s2.getpos()))
        def handle_endtag(s2, t):
            if t in VOID: return
            if not s2.st or s2.st[-1][0] != t:
                loi.append(f'thẻ đóng </{t}> lệch ở dòng {s2.getpos()[0]}, đang mở {s2.st[-1] if s2.st else None}')
                # cố gắng phục hồi
                for k in range(len(s2.st) - 1, -1, -1):
                    if s2.st[k][0] == t: del s2.st[k:]; break
            else: s2.st.pop()
    p = P(); p.feed(s); p.close()
    if p.st: loi.append('còn thẻ chưa đóng: ' + str(p.st))
    if csp not in s: loi.append('CSP khác mẫu')
    if 'undefined' in s or '�' in s: loi.append('có undefined / lỗi mã hoá')
    for m in re.finditer(r'href="([^"#:]+\.html)"', s):
        pass
    print(os.path.basename(f), 'OK' if not loi else loi)
