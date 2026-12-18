"""Tạo trang HTML cho mô phỏng tự viết từ bản mô tả gọn (mo-phong/*.html).
Chạy: python3 cong-cu/tao-mo-phong.py  — ghi lại mọi trang có trong DS bên dưới.
Phần chữ hai thứ tiếng viết dạng (vi, en). Phần vẽ và tính ở mo-phong/<tep>.js và mo-phong/loi/."""
import html, os
GOC = os.path.join(os.path.dirname(__file__), "..", "mo-phong")
V_CHUNG = "6"   # đổi khi sửa chung.css / chung.js
V_JS_CHUNG = "4"

def hai(vi, en, dong=False):
    return f'<span class="vi">{vi}</span><span class="en{" dong" if dong else ""}">{en}</span>'

def trang(d):
    dk = d["dieu_khien"]
    hinh = ""
    for c in d["hinh"]:
        tieu = f'\n        <h2>{hai(*c["tieu"])}</h2>' if c.get("tieu") else ""
        kq = f'\n        <div class="ket-qua" id="{c["kq"]}"></div>' if c.get("kq") else ""
        chu = f'\n        <p class="ghi-chu chu-hinh">{hai(*c["chu"], True)}</p>' if c.get("chu") else ""
        hinh += f'''      <div class="hop">{tieu}
        <canvas id="{c["id"]}" width="{c["w"]}" height="{c["h"]}" aria-label="{html.escape(c["aria"])}"></canvas>{chu}{kq}
      </div>
'''
    bang = ""
    if d.get("bang"):
        th = "".join(f"<th>{x}</th>" for x in d["bang"])
        bang = f'''      <div class="hop">
        <h2>{hai("Bảng số liệu", "Data table")}</h2>
        <div class="bang-cuon">
          <table>
            <thead><tr>{th}</tr></thead>
            <tbody id="bang"></tbody>
          </table>
        </div>
        <div class="ket-qua" id="kq"></div>
      </div>
'''
    p = d["phieu"]
    li = lambda ds: "\n".join(f"          <li>{hai(a, b, True)}</li>" for a, b in ds)
    phieu = f'''      <div class="hop phieu">
        <h2>{hai(*p.get("ten", ("Phiếu học tập", "Worksheet")))}</h2>
        <h3>{hai("Mục tiêu", "Aim")}</h3>
        <p>{hai(*p["muc_tieu"], True)}</p>
        <h3>{hai("Các bước", "Method")}</h3>
        <ol>
{li(p["buoc"])}
        </ol>
        <h3>{hai("Câu hỏi", "Questions")}</h3>
        <ol>
{li(p["cau_hoi"])}
        </ol>
      </div>
'''
    js = "\n".join(f'<script src="{s}"></script>' for s in ["chung.js?v=" + V_JS_CHUNG] + d["js"])
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'">
<title>{d["ten"][0]} | Mô phỏng Vật lí {d["lop"]} – Góc Lý - Tin</title>
<meta name="description" content="{html.escape(d["mo_ta"])}">
<link rel="stylesheet" href="chung.css?v={V_CHUNG}">
</head>
<body class="ng-song">
<header class="dau">
  <a class="ve" href="../#/vat-ly/{d["lop"]}">← Góc Lý - Tin</a>
  <h1>{hai(*d["ten"])}</h1>
  <div class="ngu" role="group" aria-label="Ngôn ngữ / Language">
    <button type="button" data-ngu="vi">Tiếng Việt</button><button type="button" data-ngu="song">Song ngữ</button><button type="button" data-ngu="en">English</button>
  </div>
</header>
<main class="khung">
  <p class="bai-sgk">{hai(*d["bai"], True)}</p>
  <div class="luoi">
    <section>
{hinh}    </section>
    <section>
      <div class="hop dieu-khien">
{dk}
      </div>
{bang}{d.get("them", "")}{phieu}    </section>
  </div>
</main>
<footer class="chan">{hai(*d["chan"], True)}</footer>
{js}
</body>
</html>
'''

def nut(id, vi, en, kieu="ly"):
    return f'<button type="button" class="nut nut--{kieu}" id="{id}">{hai(vi, en)}</button>'
def truot(id, vi, en, ki, mn, mx, buoc, gt, ra):
    return f'''        <div class="dk-dong">
          <label for="{id}"><span>{hai(vi, en)}, {ki}</span><output id="{id}-ra">{ra}</output></label>
          <input type="range" id="{id}" min="{mn}" max="{mx}" step="{buoc}" value="{gt}">
        </div>'''
def chon(id, vi, en):
    return f'        <label class="dk-chon"><input type="checkbox" id="{id}"> <span>{hai(vi, en)}</span></label>'
def dongHo(id="dongho", chu=None):
    s = f'        <div class="dong-ho" id="{id}" aria-live="polite">0.000 s</div>'
    if chu: s += f'\n        <p class="ghi-chu">{hai(*chu, True)}</p>'
    return s
def hangNut(*ds):
    return '        <div class="hang-nut">\n          ' + "\n          ".join(ds) + "\n        </div>"
def soLieu(id="so-lieu"):
    return f'        <div class="so-lieu" id="{id}"></div>'

DS = []
exec(open(os.path.join(os.path.dirname(__file__), "mo-phong-ds.py"), encoding="utf-8").read())
if __name__ == "__main__":
    for d in DS:
        open(os.path.join(GOC, d["tep"] + ".html"), "w", encoding="utf-8").write(trang(d))
        print("ghi", d["tep"] + ".html")
