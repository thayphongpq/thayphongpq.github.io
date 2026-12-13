#!/usr/bin/env python3
"""Tạo kế hoạch bài dạy song ngữ dạng Word từ bài giảng.
Dùng:  python3 cong-cu/tao-khbd.py bai-giang/vl10-bai05.js [...]   -> bai-giang/khbd/vl10-bai05.docx
Cùng nội dung với trang bai-giang/ke-hoach.html?b=<ma>."""
import json, os, re, subprocess, sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

XANH = RGBColor(0x1D, 0x3C, 0x9E)
GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def chu(par, s, mau=None, dam=False, nghieng=False, co=None):
    """Thêm chữ có **đậm** và `mã` vào đoạn."""
    for m in re.split(r'(`[^`]+`|\*\*[^*]+\*\*)', str(s)):
        if not m:
            continue
        b = dam
        if m.startswith('**'):
            m, b = m[2:-2], True
        elif m.startswith('`'):
            m = m[1:-1]
        r = par.add_run(m)
        r.bold = b; r.italic = nghieng
        if mau: r.font.color.rgb = mau
        if co: r.font.size = Pt(co)
    return par

def hai(t):
    return {'en': t, 'vi': t} if isinstance(t, str) else t

def sn(par, t):
    t = hai(t)
    if t['en'] == t['vi']:
        return chu(par, t['vi'])
    chu(par, t['en'], XANH); par.add_run(' — '); chu(par, t['vi'])
    return par

def nen(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr(); s = OxmlElement('w:shd')
    s.set(qn('w:val'), 'clear'); s.set(qn('w:color'), 'auto'); s.set(qn('w:fill'), hex_); tcPr.append(s)

def bang(doc, dau, hang, mau_cot0=True):
    t = doc.add_table(rows=1, cols=len(dau)); t.style = 'Table Grid'
    for i, d in enumerate(dau):
        c = t.rows[0].cells[i]; c.text = ''; chu(c.paragraphs[0], d, dam=True, co=11); nen(c, 'EEF4F3')
    for h in hang:
        r = t.add_row().cells
        for i, x in enumerate(h):
            r[i].text = ''; chu(r[i].paragraphs[0], x or '', XANH if (i == 0 and mau_cot0) else None, co=11)
    doc.add_paragraph()
    return t

def ds(doc, items, so=False):
    for x in items:
        p = doc.add_paragraph(style='List Number' if so else 'List Bullet'); sn(p, x)

def noi_dung(doc, k):
    if k.get('p'): sn(doc.add_paragraph(), k['p'])
    if k.get('ds'): ds(doc, k['ds'], k.get('so'))
    if k.get('ghiNho'):
        chu(doc.add_paragraph(), 'Ghi nhớ / Remember:', dam=True); ds(doc, k['ghiNho'])
    if k.get('bang'):
        b = k['bang']
        t = doc.add_table(rows=1, cols=len(b['dau'])); t.style = 'Table Grid'
        for i, d in enumerate(b['dau']):
            c = t.rows[0].cells[i]; c.text = ''; sn(c.paragraphs[0], d if d != '' else {'en': '', 'vi': ''}); nen(c, 'EEF4F3')
        for h in b['hang']:
            r = t.add_row().cells
            for i, x in enumerate(h): r[i].text = ''; sn(r[i].paragraphs[0], x)
        doc.add_paragraph()
    if k.get('hinh'):
        p = doc.add_paragraph(); chu(p, '[Hình] ' + (k.get('alt') or ''), nghieng=True, co=11)
        if k.get('chu'): sn(doc.add_paragraph(), k['chu'])
    if k.get('hoi'):
        h = k['hoi']; p = doc.add_paragraph(); chu(p, 'Câu hỏi nhanh / Quick question: ', dam=True); sn(p, h['cau'])
        for i, c in enumerate(h['chon']):
            p = doc.add_paragraph(); p.paragraph_format.left_indent = Cm(1)
            chu(p, 'ABCDEFGH'[i] + '. '); sn(p, c)
            if i == h['dung']: chu(p, '  ✔ đáp án', dam=True)
        if h.get('giai'): sn(doc.add_paragraph(), h['giai'])
    if k.get('troChoi'):
        t = k['troChoi']
        ten = {'oChu': 'Ô chữ (crossword)', 'hopQua': 'Hộp quà bí ẩn (mystery boxes)', 'ghepThe': 'Ghép thẻ Anh – Việt (match the cards)', 'dungSai': 'Đúng hay sai (true or false)'}.get(t['loai'], t['loai'])
        chu(doc.add_paragraph(), 'Trò chơi: ' + ten, dam=True)
        if t['loai'] == 'oChu':
            chu(doc.add_paragraph(), 'Từ khoá: ' + t.get('tuKhoa', ''))
            for r in t.get('hang', []):
                p = doc.add_paragraph(style='List Number'); sn(p, r['goiY']); chu(p, ' → ' + r['dap'], dam=True)
        elif t['loai'] == 'hopQua':
            for o in t.get('o', []):
                p = doc.add_paragraph(style='List Number')
                if o.get('qua'): sn(p, o['qua']); continue
                sn(p, o['cau']); q = doc.add_paragraph(); q.paragraph_format.left_indent = Cm(1); chu(q, 'Đáp án: ', nghieng=True); sn(q, o['dap'])
        elif t['loai'] == 'ghepThe':
            chu(doc.add_paragraph(), '; '.join(c[0] + ' = ' + c[1] for c in t.get('cap', [])))
        elif t['loai'] == 'dungSai':
            for c in t.get('cau', []):
                p = doc.add_paragraph(style='List Number'); sn(p, c); chu(p, '  (True / Đúng)' if c['dung'] else '  (False / Sai)', dam=True)
    if k.get('thiNghiem'):
        tn = k['thiNghiem']; p = doc.add_paragraph()
        chu(p, 'Video thí nghiệm / Real experiment: ' if tn.get('yt') else 'Mô phỏng / Simulation: ', dam=True); sn(p, tn['ten'])
        url = ('https://www.youtube.com/watch?v=' + tn['yt'] + ('&t=%ds' % tn['bd'] if tn.get('bd') else '')) if tn.get('yt') else tn['url']
        p = doc.add_paragraph(); chu(p, url, XANH, co=11); chu(p, ' · ' + tn.get('nguon', '') + (' · ' + tn['dai'] if tn.get('dai') else ''), co=10)
        if tn.get('ds'): ds(doc, tn['ds'], True)
    for cot in k.get('cot', []) or []:
        for x in cot: noi_dung(doc, x)

def tao(f):
    B = json.loads(subprocess.check_output(['node', os.path.join(GOC, 'cong-cu', 'xuat-bai-giang.js'), f]))
    K = B.get('khbd') or {}; S = B['slides']; ma = B['ma']; lop = ma[2:4]
    if not K.get('hoatDong'):
        print('bỏ qua (chưa có khbd):', ma); return
    doc = Document()
    st = doc.styles['Normal']; st.font.name = 'Times New Roman'; st.font.size = Pt(13)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
    for s in doc.sections:
        s.page_width, s.page_height = Cm(21), Cm(29.7)
        s.left_margin, s.right_margin, s.top_margin, s.bottom_margin = Cm(2.5), Cm(1.5), Cm(1.8), Cm(1.8)
    t = doc.add_table(rows=2, cols=2)
    for i, x in enumerate(['Trường: ........................................', 'Họ và tên giáo viên: ........................................', 'Tổ: ........................................', 'Ngày soạn: ..... /..... /..........']):
        t.cell(i // 2, i % 2).text = x
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, 'KẾ HOẠCH BÀI DẠY SONG NGỮ', dam=True, co=15)
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, 'Bilingual lesson plan · Vật lí %s (Kết nối tri thức với cuộc sống)' % lop, nghieng=True)
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, B['tieuDe']['vi'].upper(), dam=True); p.add_run('\n'); chu(p, B['tieuDe']['en'], XANH, dam=True)
    if K.get('thoiLuong'):
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, 'Thời lượng: ' + K['thoiLuong'])
    doc.add_heading('I. MỤC TIÊU (OBJECTIVES)', level=2)
    for s in S:
        if re.match(r'^(Mục tiêu|Năng lực số và AI)', (s.get('hd') or {}).get('vi', ''), re.I):
            for k in s.get('khoi', []): noi_dung(doc, k)
    if K.get('phamChat'):
        chu(doc.add_paragraph(), 'Phẩm chất', dam=True); ds(doc, K['phamChat'])
    doc.add_heading('II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU (TEACHING AIDS)', level=2)
    for key, ten in (('gv', '1. Giáo viên (Teacher)'), ('hs', '2. Học sinh (Students)')):
        chu(doc.add_paragraph(), ten, dam=True); ds(doc, (K.get('thietBi') or {}).get(key, []))
    tns = []
    def tim(ks):
        for k in ks:
            if not k: continue
            if k.get('thiNghiem'): tns.append(k['thiNghiem'])
            for c in k.get('cot', []) or []: tim(c)
    for s in S: tim(s.get('khoi', []))
    if tns:
        chu(doc.add_paragraph(), '3. Mô phỏng và video thí nghiệm miễn phí (cần mạng)', dam=True)
        for tn in tns: noi_dung(doc, {'thiNghiem': {k: v for k, v in tn.items() if k != 'ds'}})
    doc.add_heading('III. TIẾN TRÌNH DẠY HỌC (LESSON PROCEDURE)', level=2)
    for n, h in enumerate(K['hoatDong'], 1):
        a, b = h['slide'][0] - 1, h['slide'][1] - 1
        phut = sum((S[i].get('phut') or 0) for i in range(a, b + 1))
        p = doc.add_heading(level=3); chu(p, 'Hoạt động %d. %s ' % (n, h['ten']['vi'])); chu(p, '(' + h['ten']['en'] + ')', XANH)
        chu(doc.add_paragraph(), ('Tiết %d · ' % h['tiet'] if h.get('tiet') else '') + 'Slide %d–%d' % (a + 1, b + 1) + (' · khoảng %d phút' % phut if phut else ''), nghieng=True, co=11)
        for nhan, x in (('a) Mục tiêu: ', h['mucTieu']), ('b) Nội dung: ', h['noiDung']), ('c) Sản phẩm: ', h['sanPham'])):
            p = doc.add_paragraph(); chu(p, nhan, dam=True); sn(p, x)
        chu(doc.add_paragraph(), 'd) Tổ chức thực hiện:', dam=True)
        tc = h.get('toChuc') or {}
        for nhan, k in (('Bước 1. Giao nhiệm vụ học tập: ', 'chuyenGiao'), ('Bước 2. Thực hiện nhiệm vụ: ', 'thucHien'), ('Bước 3. Báo cáo, thảo luận: ', 'baoCao'), ('Bước 4. Kết luận, nhận định: ', 'ketLuan')):
            p = doc.add_paragraph(style='List Bullet'); chu(p, nhan, dam=True); chu(p, tc.get(k, ''))
        chu(doc.add_paragraph(), 'Kịch bản dạy song ngữ từng slide (Bilingual script):', nghieng=True)
        for i in range(a, b + 1):
            s = S[i]
            p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(8)
            chu(p, 'Slide %d%s: ' % (i + 1, (' (%d phút)' % s['phut']) if s.get('phut') else ''), dam=True)
            if s.get('them'): chu(p, '[phần thêm, có thể bỏ qua] ', nghieng=True)
            if s.get('tieu'): chu(p, s['tieu']['en'], XANH, dam=True); p.add_run(' — '); chu(p, s['tieu']['vi'], dam=True)
            for k in s.get('khoi', []): noi_dung(doc, k)
            if s.get('giang'):
                chu(doc.add_paragraph(), 'Lời giảng (Teacher talk)', dam=True, nghieng=True); bang(doc, ['Giáo viên nói (English)', 'Nghĩa tiếng Việt'], s['giang'])
            if s.get('hoiGV'):
                chu(doc.add_paragraph(), 'Câu hỏi cho học sinh và gợi ý trả lời', dam=True, nghieng=True)
                bang(doc, ['Câu hỏi (English)', 'Nghĩa', 'Gợi ý trả lời'], [[q[0], q[1], q[2] if len(q) > 2 else ''] for q in s['hoiGV']])
            if s.get('lenh'):
                chu(doc.add_paragraph(), 'Câu lệnh lớp học (Classroom language)', dam=True, nghieng=True); bang(doc, ['English', 'Tiếng Việt'], s['lenh'])
            if s.get('tu'):
                chu(doc.add_paragraph(), 'Từ vựng (Vocabulary)', dam=True, nghieng=True); bang(doc, ['Từ (word)', 'Phiên âm (IPA)', 'Nghĩa'], s['tu'])
            if s.get('meo'):
                p = doc.add_paragraph(); chu(p, 'Lưu ý cho giáo viên: ', dam=True, co=11); chu(p, s['meo'], co=11, nghieng=True)
    doc.add_heading('IV. PHỤ LỤC: TỪ VỰNG VÀ CÂU LỆNH LỚP HỌC CỦA CẢ BÀI', level=2)
    tu, lenh = {}, {}
    for s in S:
        for x in s.get('tu', []): tu.setdefault(x[0].lower(), x)
        for x in s.get('lenh', []): lenh.setdefault(x[0], x)
    chu(doc.add_paragraph(), '1. Bảng từ vựng (Glossary)', dam=True); bang(doc, ['Từ (word)', 'Phiên âm (IPA)', 'Nghĩa'], [tu[k] for k in sorted(tu)])
    chu(doc.add_paragraph(), '2. Câu lệnh lớp học (Classroom language)', dam=True); bang(doc, ['English', 'Tiếng Việt'], list(lenh.values()))
    if K.get('ghiChu'):
        chu(doc.add_paragraph(), '3. Ghi chú', dam=True); sn(doc.add_paragraph(), K['ghiChu'])
    ra = os.path.join(os.path.dirname(os.path.abspath(f)), 'khbd', ma + '.docx')
    os.makedirs(os.path.dirname(ra), exist_ok=True); doc.save(ra)
    print('đã tạo', os.path.relpath(ra, GOC), '%.0f KB' % (os.path.getsize(ra) / 1024))

for f in sys.argv[1:]:
    tao(f)
