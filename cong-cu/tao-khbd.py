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
    if k.get('ma'):
        m = k['ma']; m = m.get('vi', m.get('en', '')) if isinstance(m, dict) else m
        for dong in m.split('\n'):
            p = doc.add_paragraph(); p.paragraph_format.left_indent = Cm(1); p.paragraph_format.space_after = Pt(0)
            r = p.add_run(dong.replace(' ', '\u00a0') or '\u00a0'); r.font.name = 'Consolas'; r.font.size = Pt(11)
        doc.add_paragraph()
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

LOAI = {'chon': 'Multiple choice – Trắc nghiệm', 'dungSai': 'True or false – Đúng/Sai', 'ghep': 'Matching – Nối cột', 'dien': 'Fill in the blanks – Điền khuyết', 'giaiThich': 'Explain – Giải thích', 'tinh': 'Calculate – Tính toán'}

def tieu_de(doc, en, vi, level):
    p = doc.add_heading(level=level); chu(p, en); 
    if vi: chu(p, ' – ' + vi)
    return p

def buoc_tc(cell, v):
    """Một bước tổ chức: chuỗi (cũ) hoặc {vi, en, noi:[[en, vi]]}."""
    if isinstance(v, str):
        chu(cell.add_paragraph(), v, co=11); return
    v = v or {}
    if v.get('en'): chu(cell.add_paragraph(), v['en'], XANH, co=11)
    if v.get('vi'): chu(cell.add_paragraph(), v['vi'], co=11, nghieng=True)
    for e, t in v.get('noi', []) or []:
        p = cell.add_paragraph(); p.paragraph_format.left_indent = Cm(0.4); chu(p, '» ' + e, XANH, co=11, dam=True)
        if t: p.add_run('\n'); chu(p, t, co=10, nghieng=True)

def phieu_tu(doc, C, hs=False):
    hang = [[str(i + 1) + '.', t['tu'], t.get('am', ''), t.get('nghia', ''), t.get('cau', '')] for i, t in enumerate(C.get('tuVung', []))]
    bang(doc, ['No.', 'Key word(s)', 'IPA', 'Meaning', 'Word in context'], hang, mau_cot0=False)

def phieu_bt(doc, C, hs=False):
    P = C.get('phieu') or {}
    if P.get('tomTat'):
        t = doc.add_table(rows=1, cols=1); t.style = 'Table Grid'; c = t.rows[0].cells[0]; nen(c, 'FFF8E1')
        chu(c.paragraphs[0], 'Summary', dam=True)
        for x in P['tomTat']: chu(c.add_paragraph(style='List Bullet'), x, co=11)
        doc.add_paragraph()
    if P.get('viDu'):
        p = doc.add_paragraph(); chu(p, 'Worked example: ', dam=True); chu(p, P['viDu']['de'])
        for b in P['viDu'].get('buoc', []):
            q = doc.add_paragraph(); q.paragraph_format.left_indent = Cm(0.8); chu(q, b, co=12)
    chu(doc.add_paragraph(), 'Questions', dam=True)
    for n, c in enumerate(P.get('cau', []), 1):
        p = doc.add_paragraph(); chu(p, '%d. ' % n, dam=True)
        if not hs: chu(p, '[' + LOAI.get(c['loai'], c['loai']) + '] ', nghieng=True, co=10)
        chu(p, c['de'])
        for i, x in enumerate(c.get('chon') or []):
            q = doc.add_paragraph(); q.paragraph_format.left_indent = Cm(1); chu(q, 'ABCDEFGH'[i] + '. ' + x)
            if not hs and i == c.get('dung'): chu(q, '  ✔', dam=True)
        if c.get('y'):
            rows = [['abcdefgh'[i], y['en'], '' if hs else ('✔' if y['dung'] else ''), '' if hs else ('' if y['dung'] else '✔')] for i, y in enumerate(c['y'])]
            bang(doc, ['', 'Statement', 'True', 'False'], rows, mau_cot0=False)
        if c.get('cap'):
            phai = sorted(x[1] for x in c['cap']) if hs else [x[1] for x in c['cap']]
            bang(doc, ['', ''], [['%d. %s' % (i + 1, x[0]), '%s. %s' % ('abcdefghij'[i], phai[i])] for i, x in enumerate(c['cap'])], mau_cot0=False)
        if hs and c['loai'] in ('giaiThich', 'tinh'):
            for _ in range(4): chu(doc.add_paragraph(), '.' * 110, co=10)
    if not hs:
        chu(doc.add_paragraph(), 'Answer key – Đáp án', dam=True)
        for n, c in enumerate(P.get('cau', []), 1): chu(doc.add_paragraph(), '%d. %s' % (n, c.get('dap', '')), co=12)
        if P.get('nguon'): chu(doc.add_paragraph(), P['nguon'], nghieng=True, co=10)

def trang(doc):
    st = doc.styles['Normal']; st.font.name = 'Times New Roman'; st.font.size = Pt(13)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
    for s in doc.sections:
        s.page_width, s.page_height = Cm(21), Cm(29.7)
        s.left_margin, s.right_margin, s.top_margin, s.bottom_margin = Cm(2.5), Cm(1.5), Cm(1.8), Cm(1.8)

def phut_hd(S, h):
    return h.get('phut') or sum((S[i].get('phut') or 0) for i in range(h['slide'][0] - 1, h['slide'][1]) if not S[i].get('them'))

def ban_hoc_sinh(B, C, thu):
    doc = Document(); trang(doc)
    t = doc.add_table(rows=1, cols=3)
    for i, x in enumerate(['Name: ....................................', 'Class: ..........', 'Date: ..... /..... /..........']): t.cell(0, i).text = x
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, B['tieuDe']['en'], dam=True, co=15); p.add_run('\n'); chu(p, B['tieuDe']['vi'], nghieng=True)
    tieu_de(doc, 'Vocabulary', 'Từ vựng', 2); phieu_tu(doc, C, True)
    F = (C.get('ngonNgu') or {}).get('for') or []
    if F:
        tieu_de(doc, 'Useful language', 'Mẫu câu', 2)
        for x in F:
            for m in x.get('mau', []): chu(doc.add_paragraph(style='List Bullet'), m)
    tieu_de(doc, 'Worksheet', 'Phiếu bài tập', 2); phieu_bt(doc, C, True)
    ra = os.path.join(thu, B['ma'] + '-phieu-hoc-sinh.docx'); doc.save(ra)
    print('đã tạo', os.path.relpath(ra, GOC), '%.0f KB' % (os.path.getsize(ra) / 1024))

def tao(f):
    B = json.loads(subprocess.check_output(['node', os.path.join(GOC, 'cong-cu', 'xuat-bai-giang.js'), f]))
    K = B.get('khbd') or {}; S = B['slides']; ma = B['ma']; TIN = ma.startswith('tin'); lop = ma[3:5] if TIN else ma[2:4]; MON = 'Tin học' if TIN else 'Vật lí'; MT = 'tin học' if TIN else 'vật lí'; C = K.get('clil') or {}
    if not K.get('hoatDong'):
        print('bỏ qua (chưa có khbd):', ma); return
    doc = Document(); trang(doc)
    t = doc.add_table(rows=2, cols=2)
    for i, x in enumerate(['Trường: ........................................', 'Họ và tên giáo viên: ........................................', 'Tổ: ........................................', 'Ngày soạn: ..... /..... /..........']):
        t.cell(i // 2, i % 2).text = x
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, 'KẾ HOẠCH BÀI DẠY SONG NGỮ · BILINGUAL LESSON PLAN (CLIL)', dam=True, co=15)
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, (MON + ' %s (chương trình GDPT 2018) · theo mẫu kế hoạch bài dạy minh hoạ trong tài liệu dạy học ' + ('các môn khoa học' if TIN else 'Vật lí') + ' bằng tiếng Anh của Bộ GD&ĐT') % lop, nghieng=True, co=11)
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, B['tieuDe']['en'].upper(), XANH, dam=True); p.add_run('\n'); chu(p, B['tieuDe']['vi'].upper(), dam=True)
    if K.get('thoiLuong'):
        p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; chu(p, 'Duration – Thời lượng: ' + K['thoiLuong'])
    chu(doc.add_paragraph(), 'T = Teacher (giáo viên) · S / Ss = Student / Students (học sinh) · » câu giáo viên nói trên lớp (classroom English), dòng dưới là nghĩa tiếng Việt.', nghieng=True, co=11)
    if C.get('mucDo'):
        p = doc.add_paragraph(); chu(p, 'Suggested level – Mức độ dạy bằng tiếng Anh gợi ý: ', dam=True); sn(p, C['mucDo'])

    tieu_de(doc, 'I. OBJECTIVES', 'MỤC TIÊU', 2)
    for s in S:
        if re.match(r'^(Mục tiêu|Năng lực số và AI)', (s.get('hd') or {}).get('vi', ''), re.I):
            for k in s.get('khoi', []): noi_dung(doc, k)
    if K.get('phamChat'):
        chu(doc.add_paragraph(), 'Phẩm chất (Personal qualities)', dam=True); ds(doc, K['phamChat'])
    NN = C.get('ngonNgu')
    if NN:
        chu(doc.add_paragraph(), 'Language objectives – Mục tiêu ngôn ngữ', dam=True)
        p = doc.add_paragraph(); chu(p, 'a) Language of learning (thuật ngữ bắt buộc): ', dam=True); chu(p, ', '.join(x['tu'] for x in C.get('tuVung', [])), XANH); chu(p, ' (Appendix 2)', co=11)
        chu(doc.add_paragraph(), 'b) Language for learning (chức năng ngôn ngữ và mẫu câu):', dam=True)
        bang(doc, ['Function – Chức năng', 'Sentence frames – Mẫu câu'], [[x['chucNang']['en'] + ' – ' + x['chucNang']['vi'], '\n'.join(x.get('mau', []))] for x in NN.get('for', [])], mau_cot0=False)
        if NN.get('through'):
            p = doc.add_paragraph(); chu(p, 'c) Language through learning (ngôn ngữ học sinh tạo ra): ', dam=True); sn(p, NN['through'])
    if C.get('c4'):
        chu(doc.add_paragraph(), 'The 4Cs of this lesson – 4C trong bài', dam=True)
        bang(doc, ['C', 'In this lesson – Trong bài'], [[n, (C['c4'].get(k) or {}).get('en', '') + '\n' + (C['c4'].get(k) or {}).get('vi', '')] for n, k in (('Content', 'content'), ('Communication', 'communication'), ('Cognition', 'cognition'), ('Culture / Community', 'culture'))])

    tieu_de(doc, 'II. TEACHING EQUIPMENT AND LEARNING MATERIALS', 'THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU', 2)
    for key, ten in (('gv', '1. Teacher – Giáo viên'), ('hs', '2. Students – Học sinh')):
        chu(doc.add_paragraph(), ten, dam=True); ds(doc, (K.get('thietBi') or {}).get(key, []))
        if key == 'gv' and C.get('phieu'):
            ds(doc, [{'en': 'Vocabulary handout and practice worksheet (Appendices 2 and 3; student copy: ' + ma + '-phieu-hoc-sinh.docx).', 'vi': 'Phiếu từ vựng và phiếu bài tập (Phụ lục 2, 3; bản in cho học sinh: ' + ma + '-phieu-hoc-sinh.docx).'}])
    tns = []
    def tim(ks):
        for k in ks:
            if not k: continue
            if k.get('thiNghiem'): tns.append(k['thiNghiem'])
            for c in k.get('cot', []) or []: tim(c)
    for s in S: tim(s.get('khoi', []))
    if tns:
        chu(doc.add_paragraph(), '3. Free simulations and real-experiment videos – Mô phỏng và video thí nghiệm (cần mạng)', dam=True)
        for tn in tns: noi_dung(doc, {'thiNghiem': {k: v for k, v in tn.items() if k != 'ds'}})

    tieu_de(doc, 'III. PROCEDURES', 'TIẾN TRÌNH DẠY HỌC', 2)
    chu(doc.add_paragraph(), 'Suggested time allocation – Phân bổ thời gian gợi ý', dam=True)
    bang(doc, ['Period – Tiết', 'Activity – Hoạt động', 'Slides', 'Time'], [[str(h.get('tiet') or ''), (('' if h['ten']['en'].startswith('Activity ') else 'Activity %d. ' % n) + '%s\n%s' % (h['ten']['en'], h['ten']['vi'])), '%d–%d' % tuple(h['slide']), '%d min' % phut_hd(S, h)] for n, h in enumerate(K['hoatDong'], 1)], mau_cot0=False)
    for n, h in enumerate(K['hoatDong'], 1):
        p = doc.add_heading(level=3); chu(p, ('' if h['ten']['en'].startswith('Activity ') else 'Activity %d. ' % n) + h['ten']['en'], XANH); chu(p, ' – ' + h['ten']['vi'])
        chu(doc.add_paragraph(), ('Period %d · ' % h['tiet'] if h.get('tiet') else '') + 'Slides %d–%d · about %d min (kịch bản từng slide: Appendix 1)' % (h['slide'][0], h['slide'][1], phut_hd(S, h)), nghieng=True, co=11)
        for nhan, x in (('a. Objectives – Mục tiêu: ', h['mucTieu']), ('b. Content – Nội dung: ', h['noiDung'])) + ((('Teaching methods – Phương pháp, kĩ thuật dạy học: ', h['phuongPhap']),) if h.get('phuongPhap') else ()):
            p = doc.add_paragraph(); chu(p, nhan, dam=True); sn(p, x)
        chu(doc.add_paragraph(), 'c. Implementation – Tổ chức thực hiện:', dam=True)
        t = doc.add_table(rows=2, cols=2); t.style = 'Table Grid'
        for i, d in enumerate(['Teacher and student activities – Hoạt động của GV và HS', 'Expected student outputs – Sản phẩm dự kiến']):
            c = t.rows[0].cells[i]; c.text = ''; chu(c.paragraphs[0], d, dam=True, co=11); nen(c, 'EEF4F3')
        c1, c2 = t.rows[1].cells; c1.text = ''; c2.text = ''
        tc = h.get('toChuc') or {}
        for nhan, k in (('Step 1: Task assignment – Giao nhiệm vụ', 'chuyenGiao'), ('Step 2: Task execution – Thực hiện nhiệm vụ', 'thucHien'), ('Step 3: Reporting and discussion – Báo cáo, thảo luận', 'baoCao'), ('Step 4: Evaluation and conclusion – Kết luận, nhận định', 'ketLuan')):
            chu(c1.add_paragraph(), nhan, dam=True, co=11); buoc_tc(c1, tc.get(k, ''))
        sp = hai(h['sanPham']); chu(c2.paragraphs[0], sp['en'], XANH, co=11)
        if sp['vi'] != sp['en']: chu(c2.add_paragraph(), sp['vi'], co=11, nghieng=True)
        t.columns[0].width = Cm(11.5)
        for r in t.rows: r.cells[0].width = Cm(11.5); r.cells[1].width = Cm(5.5)
        doc.add_paragraph()

    DG = C.get('danhGia')
    if DG:
        tieu_de(doc, 'IV. ASSESSMENT', 'ĐÁNH GIÁ', 2)
        chu(doc.add_paragraph(), 'Hai tiêu chí tách riêng: đúng về %s và rõ ràng về tiếng Anh – học sinh không bị trừ điểm %s vì lỗi ngữ pháp (%s and English are assessed separately).' % (MT, MT, 'Informatics' if TIN else 'Physics'), co=12)
        n = max(len(DG.get('vatLi', [])), len(DG.get('ngonNgu', [])))
        rows = []
        for i in range(n):
            a = DG['vatLi'][i] if i < len(DG.get('vatLi', [])) else {'en': '', 'vi': ''}
            b = DG['ngonNgu'][i] if i < len(DG.get('ngonNgu', [])) else {'en': '', 'vi': ''}
            rows.append([(a['en'] + '\n' + a['vi']).strip(), (b['en'] + '\n' + b['vi']).strip()])
        bang(doc, [('Informatics content' if TIN else 'Physics content') + ' – Nội dung ' + MT, 'Use of English – Ngôn ngữ (không trừ điểm ' + MT + ')'], rows, mau_cot0=False)
        if DG.get('exit'):
            chu(doc.add_paragraph(), 'Exit ticket (3 min) – Phiếu ra lớp', dam=True); ds(doc, DG['exit'], True)

    tieu_de(doc, 'APPENDICES', 'PHỤ LỤC', 2)
    tieu_de(doc, 'Appendix 1. Slide-by-slide bilingual script', 'Kịch bản dạy song ngữ từng slide', 3)
    for i, s in enumerate(S):
        p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(8)
        chu(p, 'Slide %d%s: ' % (i + 1, (' (%d phút)' % s['phut']) if s.get('phut') else ''), dam=True)
        if s.get('them'): chu(p, '[phần thêm, có thể bỏ qua] ', nghieng=True)
        if s.get('tieu'): chu(p, s['tieu']['en'], XANH, dam=True); p.add_run(' — '); chu(p, s['tieu']['vi'], dam=True)
        for k in s.get('khoi', []): noi_dung(doc, k)
        if s.get('giang'):
            chu(doc.add_paragraph(), 'Teacher talk – Lời giảng', dam=True, nghieng=True); bang(doc, ['English', 'Tiếng Việt'], s['giang'])
        if s.get('hoiGV'):
            chu(doc.add_paragraph(), 'Questions for students – Câu hỏi và gợi ý trả lời', dam=True, nghieng=True)
            bang(doc, ['Question', 'Nghĩa', 'Expected answer'], [[q[0], q[1], q[2] if len(q) > 2 else ''] for q in s['hoiGV']])
        if s.get('lenh'):
            chu(doc.add_paragraph(), 'Classroom language – Câu lệnh lớp học', dam=True, nghieng=True); bang(doc, ['English', 'Tiếng Việt'], s['lenh'])
        if s.get('tu'):
            chu(doc.add_paragraph(), 'Vocabulary – Từ vựng', dam=True, nghieng=True); bang(doc, ['Word', 'IPA', 'Nghĩa'], s['tu'])
        if s.get('meo'):
            p = doc.add_paragraph(); chu(p, 'Lưu ý cho giáo viên: ', dam=True, co=11); chu(p, s['meo'], co=11, nghieng=True)
    if C.get('tuVung'):
        tieu_de(doc, 'Appendix 2. Vocabulary handout', 'Phiếu từ vựng', 3)
        chu(doc.add_paragraph(), 'Phát đầu bài (5–7 phút), học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó; chiếu suốt tiết; cuối bài kiểm tra nhanh 3–5 từ. Lớp đã quen: che cột Meaning cho học sinh đoán nghĩa. ' + C.get('nguonTu', ''), nghieng=True, co=11)
        phieu_tu(doc, C)
    if C.get('phieu'):
        tieu_de(doc, 'Appendix 3. Practice worksheet', 'Phiếu bài tập', 3); phieu_bt(doc, C)
    if C.get('docCongThuc'):
        tieu_de(doc, 'Appendix 4. Reading the formulas aloud', 'Cách đọc công thức', 3)
        bang(doc, ['Formula', 'How to read it', 'Meaning in words'], [(r + ['', ''])[:3] for r in C['docCongThuc']])
    tieu_de(doc, 'Appendix %d. Classroom language and glossary' % (5 if C else 2), 'Câu lệnh lớp học và từ vựng của cả bài', 3)
    tu, lenh = {}, {}
    for s in S:
        for x in s.get('tu', []): tu.setdefault(x[0].lower(), x)
        for x in s.get('lenh', []): lenh.setdefault(x[0], x)
    bang(doc, ['Word', 'IPA', 'Nghĩa'], [tu[k] for k in sorted(tu)])
    bang(doc, ['English', 'Tiếng Việt'], list(lenh.values()))
    if K.get('ghiChu'):
        chu(doc.add_paragraph(), 'Ghi chú', dam=True); sn(doc.add_paragraph(), K['ghiChu'])
    thu = os.path.join(os.path.dirname(os.path.abspath(f)), 'khbd'); os.makedirs(thu, exist_ok=True)
    ra = os.path.join(thu, ma + '.docx'); doc.save(ra)
    print('đã tạo', os.path.relpath(ra, GOC), '%.0f KB' % (os.path.getsize(ra) / 1024))
    if C.get('phieu'): ban_hoc_sinh(B, C, thu)

for f in sys.argv[1:]:
    tao(f)
