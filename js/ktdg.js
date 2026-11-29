/* =========================================================================
   NGỮ VĂN SỐ · THCS — Chuyên đề Kiểm tra & Đánh giá năng lực (js/ktdg.js)
   Minh họa trực quan 6 giai đoạn theo thời gian & nhiệm vụ + Đề đọc hiểu
   Ngữ văn 6 (40-30-30) có tô sáng dẫn chứng + Soi 3 bài làm thật + Báo cáo
   đánh giá chất lượng bài giảng (Lớp 6A – 40 học sinh).
   ========================================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => (window.NVUI && window.NVUI.esc ? window.NVUI.esc(s) : String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"));
  const toast = (m) => window.NVUI && window.NVUI.toast && window.NVUI.toast(m);
  const copy = (t) => window.NVUI && window.NVUI.copy && window.NVUI.copy(t);

  /* --------------------- 1. NGỮ LIỆU CÓ ĐÁNH DẤU CĂN CỨ --------------------- */
  // Các câu trong đoạn trích được gắn id để tô sáng trực quan khi bấm vào từng câu hỏi
  const PASSAGE_PARAS = [
    [
      { id: "s1", q: [1], text: "Bởi tôi ăn uống điều độ và làm việc có chừng mực nên tôi chóng lớn lắm." },
      { id: "s2", q: [1], text: "Chẳng bao lâu, tôi đã trở thành một chàng dế thanh niên cường tráng." },
      { id: "s3", q: [2], text: "Đôi càng tôi mẫm bóng." },
      { id: "s4", q: [2], text: "Những cái vuốt ở chân, ở khoeo cứ cứng dần và nhọn hoắt." },
      { id: "s5", q: [], text: "Thỉnh thoảng, muốn thử sự lợi hại của những chiếc vuốt, tôi co cẳng lên, đạp phanh phách vào các ngọn cỏ." },
      { id: "s6", q: [], text: "Những ngọn cỏ gãy rạp, y như có nhát dao vừa lia qua." },
      { id: "s7", q: [2], text: "Đôi cánh tôi, trước kia ngắn hủn hoẳn, bây giờ thành cái áo dài kín xuống tận chấm đuôi." },
      { id: "s8", q: [], text: "Mỗi khi tôi vũ lên, đã nghe tiếng phành phạch giòn giã." },
      { id: "s9", q: [2], text: "Lúc tôi đi bách bộ thì cả người tôi rung rinh một màu nâu bóng mỡ soi gương được và rất ưa nhìn." },
      { id: "s10", q: [2], text: "Đầu tôi to ra và nổi từng tảng, rất bướng." },
      { id: "s11", q: [2, 4], text: "Hai cái răng đen nhánh lúc nào cũng nhai ngoàm ngoạp như hai lưỡi liềm máy làm việc." },
      { id: "s12", q: [2], text: "Sợi râu tôi dài và uốn cong một vẻ rất đỗi hùng dũng." },
      { id: "s13", q: [], text: "Tôi lấy làm hãnh diện với bà con về cặp râu ấy lắm." },
      { id: "s14", q: [], text: "Cứ chốc chốc tôi lại trịnh trọng và khoan thai đưa cả hai chân lên vuốt râu." }
    ],
    [
      { id: "s15", q: [], text: "Tôi đi đứng oai vệ." },
      { id: "s16", q: [], text: "Mỗi bước đi, tôi làm điệu dún dẩy các khoeo chân, rung lên rung xuống hai chiếc râu." },
      { id: "s17", q: [], text: "Cho ra kiểu cách con nhà võ." },
      { id: "s18", q: [5], text: "Tôi tợn lắm. Dám cà khịa với tất cả mọi bà con trong xóm." },
      { id: "s19", q: [], text: "Khi tôi to tiếng thì ai cũng nhịn, không ai đáp lại." },
      { id: "s20", q: [], text: "Bởi vì quanh quẩn ai cũng quen thuộc mình cả." },
      { id: "s21", q: [5], text: "Không nói, có lẽ họ nể hơn là sợ." },
      { id: "s22", q: [5, 6], text: "Nhưng tôi lại tưởng thế là không ai dám ho he. Ấy vậy, tôi cho là tôi giỏi." },
      { id: "s23", q: [5, 6], text: "Những gã xốc nổi thường lầm cử chỉ ngông cuồng là tài ba." },
      { id: "s24", q: [3, 7], text: "Tôi đã quát mấy chị Cào Cào ngụ ngoài đầu bờ khiến mỗi lần thấy tôi đi qua, các chị phải núp khuôn mặt trái xoan dưới nhánh cỏ, chỉ dám đưa mắt lên nhìn trộm." },
      { id: "s25", q: [3, 7], text: "Thỉnh thoảng, tôi ngứa chân đá một cái, ghẹo anh Gọng Vó lấm láp vừa ngơ ngác dưới đầm lên." },
      { id: "s26", q: [5, 6], text: "Tôi càng tưởng tôi là tay ghê gớm, có thể sắp đứng đầu thiên hạ rồi." }
    ]
  ];

  /* --------------------- 2. SÁU GIAI ĐOẠN THEO THỜI GIAN --------------------- */
  const STAGES = [
    {
      num: "01",
      key: "before",
      title: "Trước khi bắt đầu",
      sub: "5 phút đầu tiết · Chẩn đoán đầu vào",
      reg: "TT 22/2021 · ĐGTX bằng nhận xét (không lấy điểm)",
      taskTitle: "Phiếu đọc nhanh A5 & Thẻ màu 30 giây",
      tasks: [
        "Đọc lướt đoạn 1, gạch chân 3 cụm từ tả ngoại hình Dế Mèn mà em thấy ấn tượng nhất.",
        "Giơ thẻ màu trả lời nhanh: Ai đang xưng “tôi” kể câu chuyện này? (Xanh: chắc chắn / Vàng: phân vân / Đỏ: chưa rõ).",
        "Viết 1 dòng: Em từng thấy ai tự tin quá mức rồi trở nên kiêu ngạo chưa?"
      ],
      tools: "Phiếu A5 in sẵn (nửa tờ A4) + Bộ 3 thẻ màu (hoặc giơ 1–2–3 ngón tay nếu lớp không in thẻ).",
      action: "Không chấm điểm. Phát hiện ngay 9/40 HS lớp 6A giơ thẻ Vàng/Đỏ (nhầm tác giả Tô Hoài là nhân vật “tôi”) → GV giải thích 60 giây và xếp 9 em này ngồi cặp với bạn thẻ Xanh ở hoạt động tiếp theo.",
      artifactTag: "Hiện vật thực tế · Đầu giờ Lớp 6A",
      artifactTitle: "Phiếu chẩn đoán đầu giờ — Em Nguyễn Minh Khang (6A)",
      artifactHtml:
        '<div class="art-slip">' +
          '<div class="art-row"><span class="art-k">Học sinh:</span><b>Nguyễn Minh Khang · Bàn 3 dãy giữa</b><span class="badge gold">Thẻ Vàng</span></div>' +
          '<div class="art-box">' +
            '<p><b>1. Ba cụm từ em gạch chân:</b> <mark>đôi càng mẫm bóng</mark>, <mark>vuốt nhọn hoắt</mark>, <span class="err-strike" title="Đây là hành động, chưa phải ngoại hình">đạp phanh phách</span>.</p>' +
            '<p><b>2. Người xưng “tôi”:</b> <i>Em phân vân giữa chú Dế Mèn với nhà văn Tô Hoài.</i></p>' +
            '<p><b>3. Trải nghiệm:</b> <i>Bạn đá bóng giỏi trong xóm hay chê các bạn sút trượt.</i></p>' +
          '</div>' +
          '<div class="art-teacher"><b>Xử lý ngay của GV (phút thứ 5):</b> Xếp Khang bắt cặp với Lê Thảo Nhi (thẻ Xanh); lưu ý lát nữa sang Hoạt động 2 phải chốt kỹ lỗi nhầm “đạp phanh phách” là hành động.</div>' +
        '</div>'
    },
    {
      num: "02",
      key: "during",
      title: "Trong khi dạy",
      sub: "25–30 phút · Đánh giá quá trình",
      reg: "CV 5512/BGDĐT-GDTrH · Gắn chặt chuỗi hoạt động hình thành kiến thức",
      taskTitle: "Nhiệm vụ cặp đôi (6′) & Nhóm 4 (8′) có Bảng kiểm",
      tasks: [
        "Nhiệm vụ A (Cặp đôi – 6′): Kẻ bảng 2 cột Ngoại hình cường tráng vs Hành động bắt nạt hàng xóm — bắt buộc chép nguyên văn từ ngữ trong SGK.",
        "Nhiệm vụ B (Nhóm 4 – 8′): Mổ xẻ câu “Hai cái răng đen nhánh… như hai lưỡi liềm máy làm việc” theo 2 vế: (1) Gợi hình ảnh gì? (2) Khắc họa đặc điểm nào của Dế Mèn?",
        "Hoạt động bổ trợ trực quan: Cho đại diện lớp trải nghiệm nhanh cảnh bờ cỏ trong Game đọc hiểu Dế Mèn trên màn chiếu."
      ],
      tools: "Bảng kiểm (Checklist) 3 tiêu chí cho HS chấm chéo cặp bên cạnh: [1] Trích đúng chữ trong văn bản; [2] Không nhầm hành động sang ngoại hình; [3] Chỉ đủ 2 vế phép so sánh.",
      action: "Phát hiện nóng tại lớp: 14/40 HS ghi “đạp phanh phách vào ngọn cỏ” và “vuốt râu” sang cột Ngoại hình → GV dừng đúng 2 phút chiếu 1 phiếu (che tên) để cả lớp tự gạch chuyển cột trước khi đi tiếp.",
      artifactTag: "Hiện vật thực tế · Phút 18 trên lớp",
      artifactTitle: "Phiếu cặp đôi sau khi chấm chéo & sửa nóng tại bảng",
      artifactHtml:
        '<div class="art-slip">' +
          '<table class="mini-board">' +
            '<thead><tr><th>Cột A · Ngoại hình cường tráng</th><th>Cột B · Hành động trêu chọc, ra oai</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>• “Đôi càng tôi mẫm bóng” ✓<br>• “Sợi râu dài và uốn cong” ✓<br>• <span class="err-strike">“đạp phanh phách vào ngọn cỏ”</span> → <i>chuyển sang Cột B</i></td>' +
              '<td>• “quát mấy chị Cào Cào… phải núp dưới nhánh cỏ” ✓<br>• “ngứa chân đá một cái, ghẹo anh Gọng Vó” ✓<br>• <ins>“co cẳng lên, đạp phanh phách”</ins></td></tr>' +
            '</tbody>' +
          '</table>' +
          '<div class="art-teacher"><b>Minh chứng quan sát của GV:</b> 14/40 em mắc cùng một lỗi nhầm động từ chỉ cử chỉ sang tính từ tả ngoại hình. Sửa ngay tại phút 18 giúp 25/34 em không lặp lại lỗi này khi kiểm tra viết. <a href="game-de-men.html" target="_blank" rel="noopener" class="inline-cta" style="margin-left:6px">Mở Game Dế Mèn minh họa →</a></div>' +
        '</div>'
    },
    {
      num: "03",
      key: "end",
      title: "Kết thúc tiết học",
      sub: "5 phút cuối · Vé ra cửa (Exit Ticket)",
      reg: "TT 22/2021 · ĐGTX củng cố & điều chỉnh kế hoạch tiết sau",
      taskTitle: "Phiếu “Vé ra cửa” 3 dòng trước khi rời lớp",
      tasks: [
        "Dòng 1: Viết 1 từ khái quát tính cách Dế Mèn ở đoạn 2 kèm đúng 1 cụm từ dẫn chứng.",
        "Dòng 2: Viết 1 câu em muốn khuyên Dế Mèn khi thấy chú đá ghẹo anh Gọng Vó.",
        "Dòng 3: Khoanh vào kỹ năng em còn lúng túng nhất: [Ngôi kể] · [Tìm chi tiết] · [Nêu tác dụng so sánh] · [Viết đoạn liên hệ]."
      ],
      tools: "Mảnh giấy nhỏ 1/4 trang A4 thu 100% ở cửa lớp; GV lướt phân loại thành 3 xấp trong đúng 5 phút cuối buổi.",
      action: "Kết quả đếm thực tế 40 phiếu Lớp 6A: 24 phiếu Đạt chắc; 11 phiếu khoanh lúng túng “Nêu tác dụng so sánh”; 5 phiếu trích dẫn còn thiếu ngoặc kép → GV dành 5 phút đầu tiết sau dạy bổ sung công thức 2 bước nêu tác dụng phép so sánh.",
      artifactTag: "Hiện vật thực tế · Cuối tiết Lớp 6A",
      artifactTitle: "Thống kê nhanh 40 “Vé ra cửa” trong 5 phút",
      artifactHtml:
        '<div class="art-slip">' +
          '<div class="exit-bars">' +
            '<div class="eb-row"><span>Nắm vững bài (24/40)</span><div class="eb-track"><i style="width:60%;background:#1d6b5a"></i></div><b>60%</b></div>' +
            '<div class="eb-row"><span>Lúng túng phép so sánh (11/40)</span><div class="eb-track"><i style="width:27.5%;background:#b0732b"></i></div><b>27,5%</b></div>' +
            '<div class="eb-row"><span>Trích dẫn lan man (5/40)</span><div class="eb-track"><i style="width:12.5%;background:#a94a35"></i></div><b>12,5%</b></div>' +
          '</div>' +
          '<blockquote class="exit-quote">“Dòng 3 của em Phạm Thu Hà (6A): <i>Em nhận ra phép so sánh có chữ ‘như’ nhưng không biết viết câu tác dụng thế nào cho đủ ý ạ.</i>”</blockquote>' +
          '<div class="art-teacher"><b>Điều chỉnh thực tế tiết kế tiếp:</b> Không vào bài mới ngay — dành 5 phút đầu giờ đóng khung công thức: <i>Tác dụng = (1) Làm hình ảnh sinh động, gợi hình + (2) Nhấn mạnh đặc điểm gì của nhân vật</i>.</div>' +
        '</div>'
    },
    {
      num: "04",
      key: "test",
      title: "Kiểm tra",
      sub: "45 phút · ĐGTX lấy điểm độc lập",
      reg: "TT 22/2021 & CV 3175 · Ma trận 40% – 30% – 30% · Không câu hỏi mẹo",
      taskTitle: "Đề đọc hiểu 7 câu – Thang điểm 10,0 (100% câu hỏi buộc dẫn chứng)",
      tasks: [
        "Nhận biết (40% = 4,0đ · Câu 1, 2, 3): Xác định ngôi kể + từ ngữ dấu hiệu; chép ≥3 chi tiết ngoại hình đoạn 1; chỉ đúng 2 đối tượng bị bắt nạt kèm chi tiết hành động đoạn 2.",
        "Thông hiểu (30% = 3,0đ · Câu 4, 5): Phân tích 2 tầng tác dụng phép so sánh cặp răng; nhận xét tính cách lúc đó & thái độ khi kể lại kèm ≥2 dẫn chứng.",
        "Vận dụng (30% = 3,0đ · Câu 6, 7): Phân biệt tự tin vs kiêu căng (3–5 câu, gắn ≥1 chi tiết Dế Mèn); đóng vai bạn xóm cỏ khuyên Dế Mèn (đoạn 5–7 câu, nhắc hành động cụ thể)."
      ],
      tools: "Đề in giấy A4 chuẩn thể thức (đã ẩn nhãn mức độ trên tờ đề phát cho HS) + Biểu điểm Rubric chia nhỏ từng 0,25 điểm.",
      action: "Chấm tách bạch điểm dẫn chứng và điểm diễn đạt. Trên ô Lời phê của mỗi bài bắt buộc ghi 2 ý theo TT 22: (1) Khen 1 câu/ý làm chắc + (2) Chỉ đích danh 1 chỗ mất điểm cần sửa.",
      artifactTag: "Cấu trúc chuẩn · Đề kiểm tra 45 phút",
      artifactTitle: "Tỉ trọng ma trận 10,0 điểm & Quy tắc chống chấm cảm tính",
      artifactHtml:
        '<div class="art-slip">' +
          '<div class="matrix-pills">' +
            '<div class="mp-box nb"><span>Nhận biết · 40%</span><b>4,0 điểm</b><small>Câu 1 (1,0đ) · Câu 2 (1,5đ) · Câu 3 (1,5đ)</small></div>' +
            '<div class="mp-box th"><span>Thông hiểu · 30%</span><b>3,0 điểm</b><small>Câu 4 (1,5đ) · Câu 5 (1,5đ)</small></div>' +
            '<div class="mp-box vd"><span>Vận dụng · 30%</span><b>3,0 điểm</b><small>Câu 6 (1,5đ) · Câu 7 (1,5đ)</small></div>' +
          '</div>' +
          '<p style="font-size:13px;color:var(--ink-2);margin:10px 0 6px"><b>Điểm khác biệt cốt lõi:</b> Học sinh viết lời khuyên hay ở Câu 6–7 nhưng không gắn chi tiết cụ thể trong văn bản bị trừ ngay <b>0,5đ/câu</b> — triệt tiêu hoàn toàn lối chép văn mẫu chung chung.</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
            '<a class="btn primary" href="tai-lieu/de-doc-hieu-ngu-van-6-de-men.docx" download>Tải Đề in cho HS (.docx)</a>' +
            '<a class="btn ghost" href="#ktdgExamBlock" data-scroll="ktdgExamBlock">Xem 7 câu &amp; 3 bài chấm thật ↓</a>' +
          '</div>' +
        '</div>'
    },
    {
      num: "05",
      key: "exam",
      title: "Thi định kì",
      sub: "90 phút · Giữa kì / Cuối kì toàn khối",
      reg: "TT 22/2021 & CV 3175/BGDĐT-GDTrH · Bắt buộc ngữ liệu MỚI ngoài SGK",
      taskTitle: "Chuyển giao năng lực sang truyện đồng thoại mới (Đọc hiểu 6,0đ + Viết 4,0đ)",
      tasks: [
        "Tuyệt đối KHÔNG dùng lại đoạn Dế Mèn đã học để ra đề thi định kì (đúng chỉ đạo chống học thuộc lòng văn mẫu tại Công văn 3175).",
        "Chọn ngữ liệu mới cùng thể loại truyện đồng thoại, tương đương độ dài 250–350 chữ (VD: đoạn trích “Giọt sương đêm” – Trần Đức Tiến hoặc “Vụ án cái tổ chim” ngoài SGK).",
        "Giữ nguyên ma trận câu hỏi 40% – 30% – 30%, nhân hệ số 0,6 cho phần Đọc hiểu (6,0 điểm) và kết hợp phần Viết đoạn/bài văn kể chuyện trải nghiệm (4,0 điểm)."
      ],
      tools: "Ma trận + Bản đặc tả đề kiểm tra định kì cấp trường; đề chính thức & đề dự bị; rọc phách, chấm chéo tổ KHXH.",
      action: "So sánh điểm ĐGTX (trên văn bản quen) với điểm Thi định kì (trên văn bản mới): nếu chênh lệch ≤ 0,75đ chứng tỏ HS thực sự có năng lực đọc hiểu độc lập, không học vẹt.",
      artifactTag: "Đối chiếu thực tế · Ra đề định kì CV 3175",
      artifactTitle: "Chuyển đổi từ Đề kiểm tra 10đ sang Đề thi Học kì (6đ Đọc + 4đ Viết)",
      artifactHtml:
        '<div class="art-slip">' +
          '<table class="mini-board">' +
            '<thead><tr><th>Tiêu chí đối chiếu</th><th>Kiểm tra thường xuyên (45′)</th><th>Thi Giữa kì / Cuối kì (90′)</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><b>Ngữ liệu đọc hiểu</b></td><td>Đoạn trích <i>Bài học đường đời đầu tiên</i> (SGK)</td><td>Đoạn truyện đồng thoại <b>MỚI ngoài SGK</b> (cùng đặc trưng ngôi kể, nhân hóa)</td></tr>' +
              '<tr><td><b>Thang điểm Đọc hiểu</b></td><td>10,0 điểm (4,0 – 3,0 – 3,0)</td><td><b>6,0 điểm</b> (nhân hệ số 0,6 → 2,4đ NB – 1,8đ TH – 1,8đ VD)</td></tr>' +
              '<tr><td><b>Phần Viết tích hợp</b></td><td>2 đoạn ngắn nằm trong câu Vận dụng</td><td><b>4,0 điểm</b> (Bài văn kể lại một trải nghiệm đáng nhớ của bản thân)</td></tr>' +
            '</tbody>' +
          '</table>' +
          '<div class="art-teacher"><b>Ý nghĩa quản lý chuyên môn:</b> Tổ trưởng dùng bảng đối chiếu này để duyệt đề — chặn ngay từ đầu các đề thi lấy lại ngữ liệu cũ trong SGK.</div>' +
        '</div>'
    },
    {
      num: "06",
      key: "eval",
      title: "Đánh giá tổng hợp",
      sub: "15 phút trả bài · Phản hồi & Phân hóa",
      reg: "TT 22/2021 · Đánh giá vì sự tiến bộ của học sinh & điều chỉnh KHBD",
      taskTitle: "Học sinh tự soi lỗi bằng bút màu khác & Phân nhóm hành động sau chấm",
      tasks: [
        "10 phút đầu tiết trả bài: GV chiếu Rubric từng 0,25đ; HS cầm bút mực xanh/đỏ tự khoanh vào chỗ bài mình thiếu dẫn chứng hoặc thiếu vế tác dụng.",
        "5 phút tiếp: Mỗi em viết đúng 1 câu “Cam kết cải thiện” ở cuối bài kiểm tra (chỉ rõ hành động làm khác đi ở đề sau).",
        "GV tổng hợp số liệu cả lớp vào Báo cáo chất lượng bài giảng, tách danh sách phụ đạo – bồi dưỡng và sửa trực tiếp KHBD cho lớp dạy sau."
      ],
      tools: "Bài kiểm tra có bút tích tự sửa của HS + Bảng phân tích điểm nghẽn lớp học + Sổ theo dõi tiến bộ cá nhân.",
      action: "Tại Lớp 6A: Lập nhóm 6 HS dưới 5,0đ phụ đạo 25 phút chiều thứ Năm (chỉ luyện đúng kỹ năng gạch chân từ khóa & mở ngoặc kép chép dẫn chứng); giao nhiệm vụ thử thách cho 11 HS ≥ 8,0đ.",
      artifactTag: "Hiện vật thực tế · Tiết trả bài Lớp 6A",
      artifactTitle: "Cam kết tự sửa bằng mực xanh trên bài kiểm tra đã trả",
      artifactHtml:
        '<div class="art-slip">' +
          '<div class="art-box">' +
            '<p><b>Bài của:</b> Nguyễn Minh Khang (6,25/10đ) · <b>Lời phê GV:</b> <i>Câu 1, 3 em trích dẫn rất chuẩn. Câu 2 nhầm 1 hành động sang ngoại hình (-0,5đ); Câu 4 mới nêu được sinh động, thiếu ý khắc họa răng khỏe của Dế Mèn (-0,5đ).</i></p>' +
            '<p style="margin-top:8px;color:#1d4e89"><b>✎ Mực xanh HS tự ghi cuối bài:</b> <i>“Lần sau làm câu tìm ngoại hình em sẽ gạch bỏ các từ chỉ hoạt động tay chân trước. Câu so sánh em sẽ viết đủ 2 gạch đầu dòng Nghệ thuật và Nội dung.”</i></p>' +
          '</div>' +
          '<div class="art-teacher"><b>Khép kín vòng lặp đánh giá:</b> Đánh giá không kết thúc ở con điểm 6,25 trong sổ điểm điện tử, mà kết thúc bằng việc học sinh biết sửa lỗi và giáo viên sửa giáo án.</div>' +
        '</div>'
    }
  ];

  /* --------------------- 3. BỘ 7 CÂU HỎI & RUBRIC --------------------- */
  const QUESTIONS = [
    {
      no: 1,
      level: "nb",
      levelLabel: "Nhận biết",
      pts: "1,0 điểm",
      prompt: "Đoạn trích trên được kể theo ngôi thứ mấy? Hãy chỉ ra nhân vật người kể chuyện và nêu dẫn chứng từ ngữ trong văn bản giúp em nhận biết ngôi kể đó.",
      answer: [
        "Ngôi kể: Ngôi thứ nhất.",
        "Người kể chuyện: Nhân vật Dế Mèn (chàng dế thanh niên).",
        "Dẫn chứng từ ngữ: Nhân vật tự xưng là “tôi” (VD: “Bởi tôi ăn uống điều độ…”, “tôi đã trở thành một chàng dế thanh niên cường tráng”)."
      ],
      rubric: "Đúng ngôi thứ nhất: 0,5đ · Đúng nhân vật Dế Mèn: 0,25đ · Trích đúng đại từ “tôi” hoặc câu có từ “tôi”: 0,25đ.",
      pitfall: "3/40 HS lớp 6A ghi người kể chuyện là “tác giả Tô Hoài” thay vì nhân vật Dế Mèn."
    },
    {
      no: 2,
      level: "nb",
      levelLabel: "Nhận biết",
      pts: "1,5 điểm",
      prompt: "Tìm và chép lại ít nhất 03 chi tiết ở đoạn văn thứ nhất miêu tả vẻ đẹp ngoại hình cường tráng của nhân vật “tôi”.",
      answer: [
        "Chép đúng ít nhất 03 trong các chi tiết ngoại hình ở đoạn 1:",
        "• “Đôi càng tôi mẫm bóng.” / “Những cái vuốt ở chân, ở khoeo cứ cứng dần và nhọn hoắt.”",
        "• “Đôi cánh tôi… thành cái áo dài kín xuống tận chấm đuôi.” / “cả người tôi rung rinh một màu nâu bóng mỡ soi gương được…”",
        "• “Đầu tôi to ra và nổi từng tảng, rất bướng.” / “Hai cái răng đen nhánh…” / “Sợi râu tôi dài và uốn cong một vẻ rất đỗi hùng dũng.”"
      ],
      rubric: "Mỗi chi tiết ngoại hình trích chính xác từ đoạn 1: 0,5đ × 3 = 1,5đ. Không tính điểm nếu chép chi tiết hành động.",
      pitfall: "9/40 HS chép nhầm “đạp phanh phách vào các ngọn cỏ” hoặc “đưa cả hai chân lên vuốt râu” (cử chỉ/hành động)."
    },
    {
      no: 3,
      level: "nb",
      levelLabel: "Nhận biết",
      pts: "1,5 điểm",
      prompt: "Trong đoạn văn thứ hai, nhân vật “tôi” đã có hành động bắt nạt, trêu chọc những ai? Chép lại các chi tiết trong văn bản thể hiện hành động đó.",
      answer: [
        "Đối tượng 1: Mấy chị Cào Cào — Chi tiết: “quát mấy chị Cào Cào ngụ ngoài đầu bờ khiến mỗi lần thấy tôi đi qua, các chị phải núp khuôn mặt trái xoan dưới nhánh cỏ, chỉ dám đưa mắt lên nhìn trộm.”",
        "Đối tượng 2: Anh Gọng Vó — Chi tiết: “ngứa chân đá một cái, ghẹo anh Gọng Vó lấm láp vừa ngơ ngác dưới đầm lên.”"
      ],
      rubric: "Nêu đúng 2 đối tượng: 0,25đ × 2 = 0,5đ · Chép đúng chi tiết hành động với mỗi đối tượng: 0,5đ × 2 = 1,0đ.",
      pitfall: "Một số em chỉ kể tên “chị Cào Cào, anh Gọng Vó” bằng lời của mình mà quên chép nguyên văn chi tiết hành động trong bài."
    },
    {
      no: 4,
      level: "th",
      levelLabel: "Thông hiểu",
      pts: "1,5 điểm",
      prompt: "Chỉ ra biện pháp tu từ so sánh được sử dụng trong câu văn: “Hai cái răng đen nhánh lúc nào cũng nhai ngoàm ngoạp như hai lưỡi liềm máy làm việc.” Phân tích tác dụng của biện pháp tu từ đó trong việc khắc họa nhân vật.",
      answer: [
        "Chỉ ra phép so sánh: So sánh “hai cái răng đen nhánh… nhai ngoàm ngoạp” (vế A) với “hai lưỡi liềm máy làm việc” (vế B) qua từ so sánh “như”.",
        "Tác dụng nghệ thuật: Giúp câu văn sinh động, giàu hình ảnh, tăng sức gợi hình, gợi tả.",
        "Tác dụng nội dung: Làm nổi bật sự sắc bén, khỏe khoắn, làm việc liên tục đầy sức lực của cặp răng; góp phần khắc họa vẻ cường tráng của Dế Mèn."
      ],
      rubric: "Chỉ rõ 2 vế so sánh & từ “như”: 0,5đ · Tác dụng gợi hình/sinh động: 0,5đ · Tác dụng khắc họa sức khỏe nhân vật: 0,5đ.",
      pitfall: "Điểm nghẽn lớn nhất lớp 6A (13/40 HS mất điểm): Chỉ ghi chung chung “làm câu văn hay và sinh động hơn”, bỏ quên tác dụng khắc họa nhân vật."
    },
    {
      no: 5,
      level: "th",
      levelLabel: "Thông hiểu",
      pts: "1,5 điểm",
      prompt: "Đọc kỹ đoạn văn thứ hai, em hãy nhận xét về tính cách của nhân vật “tôi” lúc bấy giờ và thái độ của chính nhân vật khi kể lại câu chuyện này. Dùng ít nhất 02 dẫn chứng từ văn bản để làm rõ nhận xét của em.",
      answer: [
        "Tính cách lúc bấy giờ: Kiêu căng, tự phụ, xốc nổi, hung hăng thích bắt nạt kẻ yếu — Dẫn chứng: “dám cà khịa với tất cả mọi bà con”, “cho là tôi giỏi”, “sắp đứng đầu thiên hạ rồi”…",
        "Thái độ khi kể lại: Đã trưởng thành, tỉnh táo nhận ra sự lầm lẫn, tự phê phán thói ngông cuồng cũ — Dẫn chứng: “Không nói, có lẽ họ nể hơn là sợ”, “Những gã xốc nổi thường lầm cử chỉ ngông cuồng là tài ba”."
      ],
      rubric: "Nhận xét đúng tính cách lúc đó (0,5đ) + 1 dẫn chứng đúng (0,25đ) · Nhận xét đúng thái độ khi kể lại (0,5đ) + 1 dẫn chứng đúng (0,25đ).",
      pitfall: "HS thường nhận ra ngay nét kiêu căng nhưng dễ bỏ sót vế thứ hai (thái độ tự nhìn nhận lỗi lầm của Dế Mèn khi kể lại)."
    },
    {
      no: 6,
      level: "vd",
      levelLabel: "Vận dụng",
      pts: "1,5 điểm",
      prompt: "Từ suy nghĩ sai lầm của Dế Mèn (“tưởng thế là không ai dám ho he”, “lầm cử chỉ ngông cuồng là tài ba”), theo em, sự tự tin khác với sự kiêu căng, ngông cuồng ở điểm nào? Viết câu trả lời khoảng 3–5 câu, trong đó có nhắc tới ít nhất 01 chi tiết của Dế Mèn trong văn bản.",
      answer: [
        "Phân biệt hợp lý: Tự tin là biết rõ giá trị, sức mạnh của mình nhưng vẫn khiêm tốn, tôn trọng mọi người; còn kiêu căng, ngông cuồng là ảo tưởng mình hơn người, coi thường và ức hiếp kẻ yếu.",
        "Liên hệ văn bản: Dế Mèn có ngoại hình cường tráng đáng tự hào nhưng lại “cho là tôi giỏi”, đi cà khịa bà con và tưởng sắp “đứng đầu thiên hạ” nên đã trượt từ tự tin sang kiêu ngạo."
      ],
      rubric: "Phân biệt rõ tự tin vs kiêu căng: 0,75đ · Gắn đúng ≥01 chi tiết Dế Mèn trong văn bản: 0,5đ · Đúng dung lượng 3–5 câu, mạch lạc: 0,25đ.",
      pitfall: "Giải thích khái niệm đạo đức tách rời hoàn toàn khỏi văn bản (quên nhắc chi tiết Dế Mèn → mất 0,5đ)."
    },
    {
      no: 7,
      level: "vd",
      levelLabel: "Vận dụng",
      pts: "1,5 điểm",
      prompt: "Giả sử em là một người bạn trong xóm cỏ, chứng kiến Dế Mèn quát chị Cào Cào hoặc đá ghẹo anh Gọng Vó. Em sẽ nói gì để khuyên Dế Mèn nhận ra lỗi sai của mình? Viết đoạn văn ngắn (khoảng 5–7 câu), có nhắc cụ thể đến hành động của Dế Mèn trong văn bản.",
      answer: [
        "Đúng vai người bạn trong xóm cỏ, giọng chân thành, lịch sự, không mắng mỏ nặng lời.",
        "Nhắc trực tiếp hành động vừa chứng kiến trong bài (quát các chị Cào Cào phải núp dưới nhánh cỏ nhìn trộm, hoặc đá ghẹo anh Gọng Vó lấm láp mới dưới đầm lên).",
        "Phân tích để Dế Mèn hiểu bà con nhịn là vì nể chứ không phải sợ; khuyên Mèn dùng đôi càng khỏe mạnh để bảo vệ xóm cỏ và xin lỗi anh chị."
      ],
      rubric: "Nhắc cụ thể hành động trong văn bản: 0,5đ · Lời khuyên thuyết phục, đúng vai giao tiếp: 0,75đ · Đoạn văn 5–7 câu, diễn đạt trong sáng: 0,25đ.",
      pitfall: "Viết thành đoạn phân tích nhân vật ngôi thứ ba thay vì lời nói trực tiếp khuyên bạn, hoặc quên nêu sự việc cụ thể."
    }
  ];

  /* --------------------- 4. BA BÀI LÀM THỰC TẾ LỚP 6A --------------------- */
  const STUDENT_SCRIPTS = [
    {
      id: "s-good",
      name: "Lê Thảo Nhi · Lớp 6A",
      rank: "Mức Tốt",
      badgeClass: "green",
      total: "8,75 / 10",
      breakdown: "NB: 4,0/4,0 · TH: 2,5/3,0 · VD: 2,25/3,0",
      teacherComment: "Em đọc văn bản rất kỹ, cả 7 câu đều trích dẫn chính xác từ ngữ trong bài. Câu 4 đã tách rõ tác dụng gợi hình và khắc họa sức khỏe của Dế Mèn. Ở Câu 5 em chỉ cần nói rõ hơn thái độ tự hối hận của Dế Mèn khi kể lại, và rút gọn Câu 7 vừa khít 5–7 câu là đạt điểm tuyệt đối!",
      items: [
        { q: "Câu 1", score: "1,0 / 1,0", ans: "Đoạn trích kể theo ngôi thứ nhất. Người kể là nhân vật Dế Mèn. Dẫn chứng là nhân vật xưng “tôi” ở câu “Bởi tôi ăn uống điều độ…”.", note: "Đủ 3 ý chuẩn xác (+1,0đ)." },
        { q: "Câu 2", score: "1,5 / 1,5", ans: "Ba chi tiết ngoại hình cường tráng: “Đôi càng tôi mẫm bóng”, “Những cái vuốt ở chân, ở khoeo cứ cứng dần và nhọn hoắt”, “Sợi râu tôi dài và uốn cong một vẻ rất đỗi hùng dũng”.", note: "Chọn đúng cả 3 chi tiết tả ngoại hình (+1,5đ)." },
        { q: "Câu 3", score: "1,5 / 1,5", ans: "Dế Mèn bắt nạt mấy chị Cào Cào (“quát mấy chị Cào Cào ngụ ngoài đầu bờ khiến… các chị phải núp khuôn mặt trái xoan dưới nhánh cỏ”) và anh Gọng Vó (“ngứa chân đá một cái, ghẹo anh Gọng Vó lấm láp vừa ngơ ngác dưới đầm lên”).", note: "Đủ 2 đối tượng và chép nguyên văn hành động (+1,5đ)." },
        { q: "Câu 4", score: "1,5 / 1,5", ans: "So sánh “hai cái răng đen nhánh… nhai ngoàm ngoạp” với “hai lưỡi liềm máy làm việc” qua từ “như”. Phép so sánh giúp câu văn sinh động, dễ hình dung, đồng thời cho thấy bộ răng của Dế Mèn cực kỳ sắc khỏe, nhai nhanh và mạnh mẽ.", note: "Áp dụng đúng công thức 2 tầng tác dụng (+1,5đ)." },
        { q: "Câu 5", score: "1,0 / 1,5", ans: "Dế Mèn lúc đó rất kiêu căng, hung hăng (“dám cà khịa với tất cả mọi bà con trong xóm”, “tưởng tôi là tay ghê gớm”). Khi kể lại, Dế Mèn đã hiểu ra mọi người chỉ nể mình thôi (“có lẽ họ nể hơn là sợ”).", note: "Có đủ dẫn chứng (+0,5đ), đúng tính cách (+0,5đ), nhưng chưa gọi tên rõ thái độ tự phê phán sự xốc nổi (-0,5đ)." },
        { q: "Câu 6", score: "1,25 / 1,5", ans: "Tự tin là biết điểm mạnh của mình để cố gắng và vẫn tôn trọng người xung quanh. Còn kiêu căng là tự cho mình đứng đầu thiên hạ và coi thường người khác. Dế Mèn khỏe đẹp nhưng lại “lầm cử chỉ ngông cuồng là tài ba” nên biến thành kiêu căng.", note: "Phân biệt sắc sảo, cài đúng dẫn chứng; câu 2 hơi lặp từ nhẹ (-0,25đ)." },
        { q: "Câu 7", score: "1,0 / 1,5", ans: "Viết đoạn lời khuyên 9 câu, nhắc rõ chuyện quát chị Cào Cào và đá anh Gọng Vó, khuyên Dế Mèn xin lỗi.", note: "Đúng vai, có dẫn chứng (+0,5đ), lời khuyên chân thành (+0,5đ); vượt dung lượng 5–7 câu quy định (-0,25đ) và lặp ý cuối (-0,25đ)." }
      ]
    },
    {
      id: "s-mid",
      name: "Nguyễn Minh Khang · Lớp 6A",
      rank: "Mức Đạt",
      badgeClass: "gold",
      total: "6,25 / 10",
      breakdown: "NB: 3,0/4,0 · TH: 1,5/3,0 · VD: 1,75/3,0",
      teacherComment: "Câu 1 và Câu 3 em xác định ngôi kể, trích dẫn chi tiết rất tốt (tiến bộ rõ so với phiếu đầu giờ!). Tuy nhiên ở Câu 2 em vẫn nhầm 1 chi tiết hành động sang ngoại hình; Câu 4 thiếu ý khắc họa sức khỏe nhân vật và Câu 6 quên nhắc chi tiết Dế Mèn. Em xem kỹ phần bút xanh tự sửa nhé!",
      items: [
        { q: "Câu 1", score: "1,0 / 1,0", ans: "Ngôi kể thứ nhất vì người kể là Dế Mèn tự xưng “tôi” (“Đôi càng tôi mẫm bóng”).", note: "Đã khắc phục triệt để lỗi nhầm tác giả lúc đầu giờ (+1,0đ)." },
        { q: "Câu 2", score: "1,0 / 1,5", ans: "1) Đôi càng tôi mẫm bóng. 2) Đầu tôi to ra và nổi từng tảng. 3) Tôi co cẳng lên, đạp phanh phách vào các ngọn cỏ.", note: "Đúng 2 chi tiết (+1,0đ); chi tiết số 3 là hành động nên không được tính điểm (-0,5đ)." },
        { q: "Câu 3", score: "1,0 / 1,5", ans: "Dế Mèn quát mấy chị Cào Cào làm các chị sợ phải núp dưới cỏ, và ngứa chân đá ghẹo anh Gọng Vó mới dưới đầm lên.", note: "Đúng 2 đối tượng (+0,5đ), diễn đạt lại sát ý nhưng không chép nguyên văn câu chữ (+0,5/1,0đ)." },
        { q: "Câu 4", score: "0,75 / 1,5", ans: "So sánh cái răng với hai lưỡi liềm máy làm việc. Tác dụng: làm cho câu văn thêm sinh động, hấp dẫn người đọc hơn.", note: "Thiếu vế A đầy đủ (-0,25đ); mới nêu tác dụng nghệ thuật chung chung, bỏ sót hoàn toàn tác dụng khắc họa nhân vật (-0,5đ)." },
        { q: "Câu 5", score: "0,75 / 1,5", ans: "Dế Mèn rất kiêu ngạo, hay bắt nạt mọi người như “dám cà khịa với tất cả mọi bà con trong xóm”.", note: "Đúng tính cách + 1 dẫn chứng (+0,75đ); bỏ trống vế thái độ của nhân vật khi kể lại (-0,75đ)." },
        { q: "Câu 6", score: "0,75 / 1,5", ans: "Tự tin là tin vào khả năng của bản thân mình. Còn kiêu căng là khoe khoang, coi thường người yếu hơn mình. Chúng ta cần tự tin chứ không nên kiêu căng.", note: "Hiểu đúng khái niệm (+0,75đ) nhưng quên gắn ít nhất 01 chi tiết của Dế Mèn trong văn bản (-0,5đ) và diễn đạt đơn giản (-0,25đ)." },
        { q: "Câu 7", score: "1,0 / 1,5", ans: "“Mèn ơi, nãy mình thấy cậu đá anh Gọng Vó vừa dưới đầm lên đấy nhé. Anh ấy hiền lành có trêu gì cậu đâu. Mọi người im lặng là vì nể cậu chứ không phải sợ đâu. Cậu khỏe mạnh thì nên giúp đỡ hàng xóm mới đáng quý!” (5 câu).", note: "Đúng vai, có chi tiết đá anh Gọng Vó (+0,5đ), lời khuyên tự nhiên (+0,5đ); hơi ngắn và thiếu lời gợi ý xin lỗi (-0,5đ)." }
      ]
    },
    {
      id: "s-low",
      name: "Trần Quốc Bảo · Lớp 6A",
      rank: "Chưa đạt (Cần phụ đạo)",
      badgeClass: "warm",
      total: "4,25 / 10",
      breakdown: "NB: 2,25/4,0 · TH: 0,75/3,0 · VD: 1,25/3,0",
      teacherComment: "Em hiểu cốt truyện và biết Dế Mèn kiêu căng, biết viết lời khuyên bạn ở Câu 7. Điểm yếu lớn nhất khiến em mất gần nửa số điểm là thói quen trả lời theo trí nhớ mà KHÔNG nhìn lại văn bản để chép dẫn chứng (Câu 3, 5, 6, 7). Chiều thứ Năm cô sẽ hướng dẫn riêng cho nhóm mình mẹo gạch chân dẫn chứng nhé!",
      items: [
        { q: "Câu 1", score: "0,75 / 1,0", ans: "Kể theo ngôi thứ nhất, người kể là Dế Mèn.", note: "Đúng ngôi kể & nhân vật (+0,75đ), quên nêu từ ngữ dẫn chứng “tôi” (-0,25đ)." },
        { q: "Câu 2", score: "1,0 / 1,5", ans: "Đôi càng mẫm bóng, sợi râu dài uốn cong, đi đứng oai vệ.", note: "Đúng 2 chi tiết đầu (+1,0đ); “đi đứng oai vệ” ở đoạn 2 và là dáng điệu đi đứng (-0,5đ)." },
        { q: "Câu 3", score: "0,5 / 1,5", ans: "Nhân vật tôi đã bắt nạt chị Cào Cào và anh Gọng Vó.", note: "Chỉ nêu đúng tên 2 đối tượng (+0,5đ), bỏ qua yêu cầu chép lại chi tiết hành động (-1,0đ)." },
        { q: "Câu 4", score: "0,5 / 1,5", ans: "Từ so sánh là “như hai lưỡi liềm máy làm việc”. Giúp câu văn hay hơn.", note: "Chỉ chép vế B (+0,25đ) và nêu tác dụng sơ sài (+0,25đ)." },
        { q: "Câu 5", score: "0,25 / 1,5", ans: "Dế Mèn là chú dế kiêu căng, xấu tính, hay ăn hiếp bạn bè.", note: "Nhận diện sơ lược tính cách (+0,25đ); không có bất kỳ dẫn chứng nào từ văn bản và thiếu vế thái độ (-1,25đ)." },
        { q: "Câu 6", score: "0,5 / 1,5", ans: "Tự tin là tốt còn kiêu căng là tính xấu làm mọi người xa lánh. Em hứa sẽ không kiêu căng.", note: "Chưa chỉ rõ bản chất khác nhau (+0,25đ), không liên hệ chi tiết Dế Mèn (-0,5đ), mới viết 2 câu (+0,25đ)." },
        { q: "Câu 7", score: "0,75 / 1,5", ans: "“Dế Mèn ơi, bạn đừng kiêu ngạo và bắt nạt kẻ yếu nữa nhé. Sống trong xóm phải yêu thương đoàn kết với nhau thì ai cũng quý mến bạn. Nếu cứ hung hăng thì sau này sẽ gặp bài học đắt giá đấy.”", note: "Đúng giọng khuyên bạn (+0,75đ), nhưng hoàn toàn không nhắc hành động với chị Cào Cào / anh Gọng Vó trong văn bản (-0,5đ) và mới có 3 câu (-0,25đ)." }
      ]
    }
  ];

  /* --------------------- 5. TIÊU CHÍ TỰ ĐÁNH GIÁ BÀI GIẢNG --------------------- */
  const EVAL_CRITERIA = [
    {
      id: "c1",
      title: "1. Bám sát YCCĐ (TT 32) & phân bổ thời gian 4 hoạt động (CV 5512)",
      defaultVal: "dat",
      evidence: "Đủ 4 hoạt động rõ sản phẩm; tuy nhiên Hoạt động 2 kéo dài 19 phút (lố 4 phút ở phần đọc phân vai).",
      fix: "Đặt đồng hồ đếm ngược 6 phút trên màn chiếu cho thảo luận cặp đôi; rút phần đọc mẫu còn 4 phút."
    },
    {
      id: "c2",
      title: "2. Mức độ tham gia thực chất của nhóm HS trung bình – yếu",
      defaultVal: "tot",
      evidence: "9/9 HS giơ thẻ Vàng/Đỏ đầu giờ đều trả lời đúng ngôi kể ở Câu 1 trong bài kiểm tra độc lập.",
      fix: "Duy trì kỹ thuật thẻ màu đầu giờ và ghép cặp hỗ trợ cho các văn bản truyện tiếp theo."
    },
    {
      id: "c3",
      title: "3. Chất lượng câu hỏi kiểm tra (không mẹo, 100% buộc dẫn chứng)",
      defaultVal: "tot",
      evidence: "Không có HS nào hiểu nhầm lệnh hỏi; phân hóa cực rõ HS đọc kỹ văn bản (8,75đ) và HS đoán mò (4,25đ).",
      fix: "Đưa bộ 7 câu và Rubric 0,25đ vào ngân hàng đề chung của Tổ KHXH khối 6."
    },
    {
      id: "c4",
      title: "4. Hiệu quả phản hồi quá trình (Vé ra cửa & chốt lỗi nóng tại lớp)",
      defaultVal: "can-chinh",
      evidence: "Đã sửa lỗi nhầm ngoại hình/hành động cho 25/34 em; nhưng còn 9 em vẫn nhầm ở Câu 2 và 13 em hụt ý Câu 4.",
      fix: "Thay vì GV chốt bằng lời, bắt buộc HS tự gạch bỏ 1 từ chỉ hành động ngay trên phiếu cá nhân."
    },
    {
      id: "c5",
      title: "5. Chấm bài & viết lời phê theo đúng Thông tư 22/2021/TT-BGDĐT",
      defaultVal: "tot",
      evidence: "40/40 bài có điểm từng câu và lời phê đủ 2 vế (1 điểm khen cụ thể + 1 việc cần sửa ngay).",
      fix: "Lưu 3 bài mẫu (Tốt – Đạt – Chưa đạt, che tên) làm hồ sơ minh họa sinh hoạt chuyên môn cụm."
    }
  ];

  const DEFAULT_REPORT = {
    cls: "6A",
    teacher: "Nguyễn Thị Minh Hạnh",
    total: 40,
    nbPass: 35,
    thPass: 27,
    vdPass: 25,
    tot: 11,
    kha: 15,
    dat: 8,
    chuadat: 6,
    avg: "6,85"
  };

  /* --------------------- 6. CẤU TRÚC THƯ MỤC MẪU THEO LỚP --------------------- */
  const BASE_FOLDER_URL = "ho-so-mau-theo-lop/Lop_6A_NguVan6_BaiHocDuongDoiDauTien/";
  const FOLDER_MODULES = [
    {
      code: "00",
      name: "Thư mục gốc Lớp 6A",
      sub: "Bản đồ quy trình & Danh sách 40 HS",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/",
      title: "00 · Bản đồ sử dụng thư mục & Sổ theo dõi tiến trình Lớp 6A",
      desc: "Điểm xuất phát khi giáo viên mở thư mục của một lớp: giải thích quy ước đặt tên tệp theo 6 chặng thời gian, quy tắc bảo mật mã số học sinh (HS01..HS40) khi dùng AI và bảng tổng hợp theo dõi dọc cả bài học.",
      flow: [
        { k: "1. Chuẩn bị", v: "Nhân bản thư mục này cho từng lớp dạy (6A, 6B, 6C)." },
        { k: "2. Quy ước", v: "Mỗi chặng đều xếp: Hướng dẫn → Prompt → Input/Rubric → Kết quả." },
        { k: "3. Sổ theo dõi", v: "Cập nhật từ Thẻ màu đầu giờ đến Điểm kiểm tra & Nhóm phụ đạo." },
        { k: "4. Lưu trữ", v: "Đóng gói nộp hồ sơ chuyên môn tổ chỉ bằng 1 thao tác nén." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "00_DOC_TRUOC_Huong_Dan_Su_Dung_Thu_Muc.md", note: "Tóm tắt cấu trúc 6 thư mục con và 3 nguyên tắc an toàn khi dùng AI.", rel: "00_DOC_TRUOC_Huong_Dan_Su_Dung_Thu_Muc.md" },
        { tag: "BÌA HỒ SƠ", badge: "green", name: "00_HUONG_DAN_QUY_TRINH_VA_CACH_DUNG.docx", note: "Bản Word in kẹp đầu hồ sơ: bảng tra cứu mở tệp nào, nạp Input gì ở từng thời điểm.", rel: "00_HUONG_DAN_QUY_TRINH_VA_CACH_DUNG.docx" },
        { tag: "DANH SÁCH LỚP", badge: "gold", name: "00_Danh_Sach_40_HS_Lop_6A_Theo_Doi_Tien_Trinh.csv", note: "Bảng Excel/CSV 40 học sinh Lớp 6A xuyên suốt từ Giai đoạn 1 đến Giai đoạn 6.", rel: "00_Danh_Sach_40_HS_Lop_6A_Theo_Doi_Tien_Trinh.csv" }
      ],
      promptTitle: "",
      promptBody: ""
    },
    {
      code: "01",
      name: "01_Truoc_Khi_Day",
      sub: "Chuẩn bị, Input gốc & Chẩn đoán 5′",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/",
      title: "01 · Trước khi bắt đầu — Chuẩn bị nội dung gì & Chẩn đoán đầu giờ",
      desc: "Trả lời câu hỏi “Từ khâu chuẩn bị cần có nội dung gì?”: Cần có YCCĐ Thông tư 32, văn bản gốc đã soát từng chữ theo SGK làm Input chuẩn, dự kiến trước bẫy nhầm lẫn của HS lớp 6 và phiếu đọc nhanh A5 5 phút đầu tiết (không lấy điểm).",
      flow: [
        { k: "1. Input chuẩn bị", v: "Văn bản gốc SGK đã kiểm chứng + YCCĐ truyện đồng thoại TT 32." },
        { k: "2. Prompt đầu giờ", v: "Sinh phiếu đọc nhanh A5 kiểm tra ngôi kể & tách ngoại hình." },
        { k: "3. Công cụ phát HS", v: "Phiếu A5 (4 phút) + Thẻ màu Xanh / Vàng / Đỏ." },
        { k: "4. Kết quả lưu lại", v: "31 Xanh · 6 Vàng · 3 Đỏ → Sơ đồ ghép cặp hỗ trợ ngay trong tiết." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "01_Huong_Dan_Nhiem_Vu_Chuan_Bi.md", note: "4 nội dung giáo viên phải chuẩn bị trước giờ lên lớp & kịch bản 5 phút đầu tiết.", rel: "01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/01_Huong_Dan_Nhiem_Vu_Chuan_Bi.md" },
        { tag: "PROMPT MẪU", badge: "warm", name: "02_Prompt_Mau_Thiet_Ke_Phieu_Chan_Doan.txt", note: "Câu lệnh tạo phiếu chẩn đoán 5 phút đầu giờ không chấm điểm.", rel: "01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/02_Prompt_Mau_Thiet_Ke_Phieu_Chan_Doan.txt" },
        { tag: "INPUT GỐC", badge: "gold", name: "03_Input_Ngu_Lieu_Goc_SGK_De_Men.txt", note: "Đoạn trích chuẩn SGK Ngữ văn 6 Tập 1 — dùng làm Input duy nhất chống AI bịa.", rel: "01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/03_Input_Ngu_Lieu_Goc_SGK_De_Men.txt" },
        { tag: "PHIẾU IN HS", badge: "green", name: "04_Phieu_Doc_Nhanh_A5_In_Cho_HS.docx", note: "Phiếu khởi động 3 câu ngắn in khổ A5 phát đầu giờ.", rel: "01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/04_Phieu_Doc_Nhanh_A5_In_Cho_HS.docx" },
        { tag: "KẾT QUẢ", badge: "", name: "05_Ket_Qua_Chan_Doan_Xep_Cap_Lop_6A.docx", note: "Thống kê thẻ màu thực tế Lớp 6A và danh sách ghép cặp bạn thẻ Xanh kèm bạn thẻ Đỏ.", rel: "01_Truoc_Khi_Day_Chan_Doan_Dau_Vao/05_Ket_Qua_Chan_Doan_Xep_Cap_Lop_6A.docx" }
      ],
      promptTitle: "Prompt mẫu Giai đoạn 01 (Thiết kế phiếu chẩn đoán 5 phút đầu giờ)",
      promptBody: "Bạn là giáo viên Ngữ văn lớp 6 giàu kinh nghiệm. Dựa DUY NHẤT vào [NGỮ LIỆU GỐC] bên dưới, hãy thiết kế 01 Phiếu đọc nhanh đầu giờ (khổ A5, làm trong 4 phút, KHÔNG lấy điểm theo TT 22/2021) gồm:\n1) Yêu cầu gạch chân 3 từ ngữ để kiểm tra HS có nhầm HÀNH ĐỘNG sang NGOẠI HÌNH không.\n2) Câu hỏi giơ thẻ Xanh/Vàng/Đỏ kiểm tra HS có nhầm người kể xưng 'tôi' với tác giả Tô Hoài không.\n3) 1 câu kết nối trải nghiệm tự tin vs kiêu căng + Hướng dẫn xử lý ghép cặp 60 giây cho GV."
    },
    {
      code: "02",
      name: "02_Trong_Khi_Day",
      sub: "Phiếu cặp đôi, Checklist & Sửa nóng",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/",
      title: "02 · Trong khi dạy — Nhiệm vụ cặp đôi, Bảng kiểm chấm chéo & Sửa lỗi nóng",
      desc: "Tổ chức đánh giá quá trình ngay trong chuỗi hoạt động Công văn 5512 (25–30 phút): học sinh thảo luận cặp đôi điền bảng 2 cột có trích dẫn, dùng Bảng kiểm 3 tiêu chí chấm chéo và giáo viên chốt lỗi ngay tại phút 18.",
      flow: [
        { k: "1. Input", v: "Đoạn 1 & Đoạn 2 văn bản Dế Mèn + nhiệm vụ thảo luận 6 phút." },
        { k: "2. Prompt quá trình", v: "Tạo bảng phân loại 2 cột + Checklist 3 tiêu chí chấm chéo." },
        { k: "3. Rubric / Bảng kiểm", v: "HS đổi phiếu tích Đạt / Cần sửa trong 60 giây tại bàn." },
        { k: "4. Kết quả lưu lại", v: "Biên bản phát hiện 14/40 HS nhầm “đạp phanh phách” & sửa tại chỗ." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "01_Huong_Dan_Nhiem_Vu_Trong_Tiet.md", note: "Kịch bản giao Nhiệm vụ A (cặp đôi 6′) & Nhiệm vụ B (nhóm 4 8′).", rel: "02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/01_Huong_Dan_Nhiem_Vu_Trong_Tiet.md" },
        { tag: "PROMPT MẪU", badge: "warm", name: "02_Prompt_Mau_Tao_Phieu_Cap_Doi_Checklist.txt", note: "Câu lệnh sinh phiếu học tập 2 cột kèm bảng kiểm phát hiện lỗi nhầm.", rel: "02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/02_Prompt_Mau_Tao_Phieu_Cap_Doi_Checklist.txt" },
        { tag: "PHIẾU & CHECKLIST", badge: "green", name: "03_Phieu_Thao_Luan_Cap_Doi_va_Checklist.docx", note: "Phiếu in cho các cặp bàn kèm 3 tiêu chí kiểm tra chéo.", rel: "02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/03_Phieu_Thao_Luan_Cap_Doi_va_Checklist.docx" },
        { tag: "KẾT QUẢ", badge: "", name: "04_Ghi_Chep_Quan_Sat_Loi_Nong_Lop_6A.docx", note: "Ghi nhận 14/40 HS nhầm động từ hành động sang ngoại hình và hiệu quả sau sửa nóng.", rel: "02_Trong_Khi_Day_Danh_Gia_Qua_Trinh/04_Ghi_Chep_Quan_Sat_Loi_Nong_Lop_6A.docx" }
      ],
      promptTitle: "Prompt mẫu Giai đoạn 02 (Tạo phiếu cặp đôi & Bảng kiểm chấm chéo)",
      promptBody: "Từ văn bản 'Bài học đường đời đầu tiên' đính kèm, hãy thiết kế 01 Phiếu học tập cặp đôi (6 phút) cho lớp 6:\n1) Bảng 2 cột tách rõ [Ngoại hình cường tráng] và [Hành động bắt nạt hàng xóm], yêu cầu trích nguyên văn.\n2) 'Bảng kiểm chấm chéo 3 tiêu chí' ngay chân phiếu để 2 bàn đổi bài kiểm tra trong 1 phút, tập trung bắt lỗi chép nhầm cử chỉ ('đạp phanh phách', 'vuốt râu') sang ngoại hình."
    },
    {
      code: "03",
      name: "03_Ket_Thuc_Tiet",
      sub: "Vé ra cửa 5′ cuối & Điều chỉnh",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/03_Ket_Thuc_Tiet_Ve_Ra_Cua/",
      title: "03 · Kết thúc tiết học — Vé ra cửa (Exit Ticket) & Chuẩn bị tiết kế tiếp",
      desc: "Thu phản hồi của 100% học sinh trong 5 phút cuối tiết bằng mẫu phiếu cắt tư tiết kiệm giấy; phân thành 3 xấp để biết chính xác cần bù đắp gì trong 5 phút đầu tiết sau.",
      flow: [
        { k: "1. Input", v: "40 mảnh phiếu Vé ra cửa thu tại cửa lớp khi hết giờ." },
        { k: "2. Prompt tổng hợp", v: "Thiết kế hoạt động 5 phút đầu tiết sau giải quyết đúng chỗ HS vướng." },
        { k: "3. Công cụ", v: "Mẫu 4 phiếu trên 1 trang A4 (10 tờ A4 cắt đủ cho cả lớp 40 em)." },
        { k: "4. Kết quả lưu lại", v: "24 nắm vững · 11 lúng túng phép so sánh · 5 trích dẫn lan man." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "01_Huong_Dan_Nhiem_Vu_Cuoi_Tiet.md", note: "Cách thu phiếu trong 30 giây và phân 3 xấp trong 5 phút cuối ngày.", rel: "03_Ket_Thuc_Tiet_Ve_Ra_Cua/01_Huong_Dan_Nhiem_Vu_Cuoi_Tiet.md" },
        { tag: "PROMPT MẪU", badge: "warm", name: "02_Prompt_Mau_Tong_Hop_Ve_Ra_Cua.txt", note: "Câu lệnh biến thống kê Vé ra cửa thành bài tập mở đầu 5 phút tiết sau.", rel: "03_Ket_Thuc_Tiet_Ve_Ra_Cua/02_Prompt_Mau_Tong_Hop_Ve_Ra_Cua.txt" },
        { tag: "MẪU IN A4", badge: "green", name: "03_Mau_In_Ve_Ra_Cua_4_Phieu_Tren_1_A4.docx", note: "Bản dàn sẵn 4 phiếu/trang A4 để giáo viên in cắt nhanh.", rel: "03_Ket_Thuc_Tiet_Ve_Ra_Cua/03_Mau_In_Ve_Ra_Cua_4_Phieu_Tren_1_A4.docx" },
        { tag: "KẾT QUẢ", badge: "", name: "04_Ket_Qua_Tong_Hop_40_Phieu_Lop_6A.docx", note: "Tổng hợp thực tế 40 phiếu Lớp 6A và khung công thức 2 bước dạy bù.", rel: "03_Ket_Thuc_Tiet_Ve_Ra_Cua/04_Ket_Qua_Tong_Hop_40_Phieu_Lop_6A.docx" }
      ],
      promptTitle: "Prompt mẫu Giai đoạn 03 (Từ Vé ra cửa thiết kế 5 phút bù lấp đầu tiết sau)",
      promptBody: "Tôi vừa thu 40 phiếu Vé ra cửa lớp 6A: 24 em nắm vững, 11 em lúng túng không biết viết tác dụng phép so sánh sao cho đủ ý, 5 em chép dẫn chứng quá dài. Hãy thiết kế hoạt động 5 phút đầu tiết kế tiếp gồm: (1) Công thức 2 dòng nêu tác dụng phép so sánh kèm ví dụ câu 'ngọn cỏ gãy rạp y như có nhát dao vừa lia qua'; (2) Mẹo nhặt từ khóa dẫn chứng đặt vào ngoặc kép trong 60 giây."
    },
    {
      code: "04",
      name: "04_Kiem_Tra_45_Phut ★",
      sub: "4 ngăn: Prompt · Đề/Rubric · Bài HS · Điểm",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/",
      title: "04 · Kiểm tra 45 phút — Tách biệt rạch ròi 4 ngăn: Prompt · Đề & Rubric · Bài HS · Kết quả",
      desc: "Giải đáp trực tiếp câu hỏi “Đề, Rubric chấm, bài kiểm tra của học sinh và kết quả chấm nằm ở đâu?”: Toàn bộ được chia thành 4 thư mục con đánh số 02 → 05 để không bao giờ lẫn đề in cho trò với đáp án của thầy, hay lẫn bài thô chưa chấm với bảng điểm đã duyệt.",
      flow: [
        { k: "Ngăn 02 · Prompts", v: "Prompt_01 (Ra đề 40-30-30) & Prompt_02 (Chấm nháp + lời phê TT22)." },
        { k: "Ngăn 03 · Đề & Rubric", v: "Tách riêng: Đề có dòng kẻ cho HS vs Ma trận & Rubric 0,25đ cho GV." },
        { k: "Ngăn 04 · Bài HS (Input)", v: "Lưu bài làm học sinh đặt mã HS01, HS02, HS03 (ẩn danh an toàn)." },
        { k: "Ngăn 05 · Kết quả chấm", v: "Phiếu chấm chi tiết 3 bài mẫu + Bảng điểm CSV toàn bộ 40 HS." }
      ],
      files: [
        { tag: "SƠ ĐỒ 4 NGĂN", badge: "blue", name: "01_Huong_Dan_Quy_Trinh_Ra_De_Va_Cham.md", note: "Quy định rõ từng ngăn lưu tệp gì và quy trình chấm 4 bước.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/01_Huong_Dan_Quy_Trinh_Ra_De_Va_Cham.md" },
        { tag: "NGĂN 02 · PROMPT ĐỀ", badge: "warm", name: "02_Prompts.../Prompt_01_Thiet_Ke_De_40_30_30_Co_Dan_Chung.txt", note: "Prompt thiết kế đề 10đ (40-30-30) buộc dẫn chứng, không câu hỏi mẹo.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/02_Prompts_Kiem_Tra_Va_Cham_Bai/Prompt_01_Thiet_Ke_De_40_30_30_Co_Dan_Chung.txt" },
        { tag: "NGĂN 02 · PROMPT CHẤM", badge: "warm", name: "02_Prompts.../Prompt_02_Ho_Tro_Cham_Nhap_Viet_Loi_Phe_TT22.txt", note: "Prompt đối chiếu bài làm HS với Rubric 0,25đ & nháp lời phê 2 vế TT 22.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/02_Prompts_Kiem_Tra_Va_Cham_Bai/Prompt_02_Ho_Tro_Cham_Nhap_Viet_Loi_Phe_TT22.txt" },
        { tag: "NGĂN 03 · ĐỀ IN HS", badge: "green", name: "03_De_Bai.../De_Chinh_Thuc_In_Cho_Hoc_Sinh_Lop_6A.docx", note: "Đề phát cho học sinh: đã ẩn nhãn mức độ và kẻ sẵn dòng chấm làm bài.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/03_De_Bai_Va_Ma_Tran_Rubric/De_Chinh_Thuc_In_Cho_Hoc_Sinh_Lop_6A.docx" },
        { tag: "NGĂN 03 · RUBRIC GV", badge: "green", name: "03_De_Bai.../Ma_Tran_Dap_An_Rubric_Cham_Chi_Tiet_025d.docx", note: "Bản Ma trận, Đáp án & Hướng dẫn chấm chi tiết từng 0,25đ của giáo viên.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/03_De_Bai_Va_Ma_Tran_Rubric/Ma_Tran_Dap_An_Rubric_Cham_Chi_Tiet_025d.docx" },
        { tag: "NGĂN 04 · BÀI HS (TỐT)", badge: "gold", name: "04_Bai_Kiem_Tra.../HS01_Le_Thao_Nhi_Bai_Lam.txt", note: "Input bài làm thực tế đạt 8,75đ (dẫn chứng chuẩn, đủ 2 tầng so sánh).", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/04_Bai_Kiem_Tra_Cua_Hoc_Sinh_Input/HS01_Le_Thao_Nhi_Bai_Lam.txt" },
        { tag: "NGĂN 04 · BÀI HS (ĐẠT)", badge: "gold", name: "04_Bai_Kiem_Tra.../HS02_Nguyen_Minh_Khang_Bai_Lam.txt", note: "Input bài làm thực tế đạt 6,25đ (nhầm 1 hành động, thiếu vế nội dung câu 4).", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/04_Bai_Kiem_Tra_Cua_Hoc_Sinh_Input/HS02_Nguyen_Minh_Khang_Bai_Lam.txt" },
        { tag: "NGĂN 04 · BÀI HS (YẾU)", badge: "gold", name: "04_Bai_Kiem_Tra.../HS03_Tran_Quoc_Bao_Bai_Lam.txt", note: "Input bài làm thực tế đạt 4,25đ (trả lời theo trí nhớ, bỏ quên dẫn chứng).", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/04_Bai_Kiem_Tra_Cua_Hoc_Sinh_Input/HS03_Tran_Quoc_Bao_Bai_Lam.txt" },
        { tag: "NGĂN 05 · KẾT QUẢ CHẤM", badge: "", name: "05_Ket_Qua.../Ket_Qua_Cham_Chi_Tiet_3_Bai_Mau_TT22.docx", note: "Biên bản giải trình điểm từng câu & lời phê chuẩn Thông tư 22 cho 3 bài mẫu.", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/05_Ket_Qua_Cham_Va_Bang_Diem_Lop_6A/Ket_Qua_Cham_Chi_Tiet_3_Bai_Mau_TT22.docx" },
        { tag: "NGĂN 05 · BẢNG ĐIỂM 40 HS", badge: "", name: "05_Ket_Qua.../Bang_Diem_Tong_Hop_40_HS_Lop_6A.csv", note: "Bảng điểm Excel/CSV chi tiết Câu 1→7 của cả 40 HS Lớp 6A (làm Input cho GĐ 06).", rel: "04_Kiem_Tra_45_Phut_DGTX_Lay_Diem/05_Ket_Qua_Cham_Va_Bang_Diem_Lop_6A/Bang_Diem_Tong_Hop_40_HS_Lop_6A.csv" }
      ],
      promptTitle: "Prompt mẫu Ngăn 02 (Hỗ trợ đối chiếu Rubric 0,25đ & nháp lời phê TT 22/2021)",
      promptBody: "Bạn là trợ lý chấm bài cho giáo viên Ngữ văn 6. Dựa vào [NGỮ LIỆU GỐC], [RUBRIC 0,25 ĐIỂM] và [BÀI LÀM MÃ SỐ HSxx]:\n1) Lập bảng đối chiếu Câu 1→7: chỉ rõ ý đúng, ý thiếu (kiểm tra kỹ dẫn chứng và lỗi nhầm hành động sang ngoại hình), gợi ý điểm từng câu.\n2) Cộng điểm theo 3 mức NB / TH / VD.\n3) Nháp lời phê 3–4 câu theo TT 22/2021 gồm đủ: 1 lời khen cụ thể + 1–2 chỗ cần sửa ngay. GV sẽ duyệt điểm cuối cùng."
    },
    {
      code: "05",
      name: "05_Thi_Dinh_Ki",
      sub: "Ngữ liệu mới ngoài SGK (CV 3175)",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/",
      title: "05 · Thi định kì 90 phút — Chuyển giao ma trận sang Ngữ liệu mới ngoài SGK",
      desc: "Thực hiện nghiêm Công văn 3175/BGDĐT-GDTrH: đề thi cuối kì dùng truyện đồng thoại mới ngoài SGK (nhân vật Kiến Lửa – Rùa Già – Kiến Đen), quy đổi Đọc hiểu 6,0 điểm (nhân hệ số 0,6) + Viết bài văn trải nghiệm 4,0 điểm.",
      flow: [
        { k: "1. Input mới", v: "Truyện đồng thoại ngoài SGK (250–350 chữ, cùng ngôi kể thứ nhất)." },
        { k: "2. Prompt đề 90′", v: "Áp ma trận 40–30–30 hệ số 0,6 (6,0đ Đọc) + kết nối câu Viết (4,0đ)." },
        { k: "3. Đề & HDC", v: "Đề thi thử Học kì I hoàn chỉnh dùng làm nguồn tham khảo tổ KHXH." },
        { k: "4. Đối sánh", v: "Đo năng lực đọc hiểu thật sự khi HS không còn dựa vào bài học cũ." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "01_Huong_Dan_Chon_Ngu_Lieu_Moi_CV3175.md", note: "Tiêu chí chọn ngữ liệu ngoài SGK và công thức quy đổi điểm 6,0 + 4,0.", rel: "05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/01_Huong_Dan_Chon_Ngu_Lieu_Moi_CV3175.md" },
        { tag: "PROMPT MẪU", badge: "warm", name: "02_Prompt_Mau_Ra_De_Thi_Tu_Ngu_Lieu_Moi.txt", note: "Câu lệnh xây dựng đề thi định kì 90 phút từ văn bản mới.", rel: "05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/02_Prompt_Mau_Ra_De_Thi_Tu_Ngu_Lieu_Moi.txt" },
        { tag: "INPUT MỚI", badge: "gold", name: "03_Input_Ngu_Lieu_Moi_Ngoai_SGK_Mau.txt", note: "Ngữ liệu truyện đồng thoại mới (Kiến Lửa & em Kiến Đen) để demo.", rel: "05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/03_Input_Ngu_Lieu_Moi_Ngoai_SGK_Mau.txt" },
        { tag: "ĐỀ THI 90 PHÚT", badge: "green", name: "04_De_Thi_Thu_Cuoi_Ki_I_6dDoc_4dViet.docx", note: "Đề thi thử Học kì I hoàn chỉnh (6 câu Đọc hiểu 6đ + 1 câu Viết 4đ).", rel: "05_Thi_Dinh_Ki_Chuyen_Giao_Ngu_Lieu_Moi/04_De_Thi_Thu_Cuoi_Ki_I_6dDoc_4dViet.docx" }
      ],
      promptTitle: "Prompt mẫu Giai đoạn 05 (Thiết kế đề thi 90 phút từ ngữ liệu mới ngoài SGK)",
      promptBody: "Từ đoạn truyện đồng thoại MỚI ngoài SGK dưới đây, hãy thiết kế đề kiểm tra cuối Học kì I Ngữ văn 6 (90 phút, 10đ) theo TT 22 & CV 3175:\n1) Đọc hiểu (6,0đ): 6 câu tự luận giữ tỉ lệ 40% NB (2,4đ) – 30% TH (1,8đ) – 30% VD (1,8đ), 100% buộc dẫn chứng.\n2) Viết (4,0đ): Kể lại một trải nghiệm giúp em nhận ra bài học ứng xử với bạn bè.\n3) Đáp án & Rubric chi tiết từng 0,25đ."
    },
    {
      code: "06",
      name: "06_Bao_Cao_Tong_Hop",
      sub: "Tự sửa lỗi & Báo cáo chất lượng",
      path: "Lop_6A_NguVan6_BaiHocDuongDoiDauTien/06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/",
      title: "06 · Đánh giá tổng hợp — Phiếu tự sửa mực xanh & Báo cáo chất lượng bài giảng",
      desc: "Điểm kết thúc của cả vòng lặp: lấy chính Bảng điểm CSV 40 học sinh ở thư mục 04 làm Input để phân tích điểm nghẽn hai chiều, tổ chức 15 phút học sinh tự sửa lỗi và xuất Báo cáo đánh giá chất lượng bài giảng nộp Tổ chuyên môn.",
      flow: [
        { k: "1. Input tổng hợp", v: "Bảng điểm CSV 40 HS (từ ngăn 05 thư mục 04) + Ghi chú giờ dạy GV." },
        { k: "2. Prompt báo cáo", v: "Tìm 2 câu mất điểm nhiều nhất, soi nguyên nhân KHBD & tách nhóm HS." },
        { k: "3. Công cụ trả bài", v: "Phiếu học sinh tự đối chiếu Rubric và viết lại câu sai bằng mực xanh." },
        { k: "4. Báo cáo cuối", v: "Hồ sơ hoàn chỉnh có số liệu Lớp 6A + Kế hoạch phụ đạo 6 HS <5,0đ." }
      ],
      files: [
        { tag: "HƯỚNG DẪN", badge: "blue", name: "01_Huong_Dan_Tra_Bai_Va_Phan_Hoa_Sau_Cham.md", note: "Kịch bản 15 phút trả bài không đọc điểm suông & lịch phụ đạo chiều thứ Năm.", rel: "06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/01_Huong_Dan_Tra_Bai_Va_Phan_Hoa_Sau_Cham.md" },
        { tag: "PROMPT MẪU", badge: "warm", name: "02_Prompt_Mau_Phan_Tich_Diem_Nghen_Bao_Cao.txt", note: "Câu lệnh đọc bảng điểm CSV để xuất phân tích điểm nghẽn & cải tiến KHBD.", rel: "06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/02_Prompt_Mau_Phan_Tich_Diem_Nghen_Bao_Cao.txt" },
        { tag: "PHIẾU TRẢ BÀI", badge: "green", name: "03_Phieu_Tu_Sua_Loi_Muc_Xanh_Cho_HS.docx", note: "Phiếu dán kèm bài kiểm tra để HS tích lý do mất điểm và viết cam kết.", rel: "06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/03_Phieu_Tu_Sua_Loi_Muc_Xanh_Cho_HS.docx" },
        { tag: "BÁO CÁO CUỐI", badge: "", name: "04_Bao_Cao_Chat_Luong_Bai_Giang_Lop_6A_Hoan_Chinh.docx", note: "Báo cáo tổng kết chất lượng bài giảng Lớp 6A (kèm biểu mẫu trống cho lớp khác).", rel: "06_Danh_Gia_Tong_Hop_Bao_Cao_Chat_Luong/04_Bao_Cao_Chat_Luong_Bai_Giang_Lop_6A_Hoan_Chinh.docx" }
      ],
      promptTitle: "Prompt mẫu Giai đoạn 06 (Phân tích bảng điểm CSV & xuất Báo cáo chất lượng bài giảng)",
      promptBody: "Dưới đây là bảng điểm CSV từng câu (Câu 1→7) của 40 HS Lớp 6A và ghi chú giờ dạy của tôi. Hãy tổng hợp Báo cáo đánh giá chất lượng bài giảng thực chất (không khen sáo rỗng) gồm:\n1) Tỉ lệ % HS đạt >=70% ở NB, TH, VD và xếp loại TT 22/2021.\n2) 02 câu mất điểm nhiều nhất — phân tích nguyên nhân từ phía HS và từ cách phân bổ thời gian của GV.\n3) 03 chỉnh sửa cụ thể vào KHBD cho lớp 6B.\n4) Danh sách nhóm phụ đạo (<5,0đ) và nhóm bồi dưỡng (>=8,0đ)."
    }
  ];

  let activeFolder = 4; // Mở mặc định ngăn 04 (Kiểm tra 45 phút - 4 ngăn rõ ràng) để GV thấy ngay cấu trúc trọng tâm

  function renderFolderExplorer() {
    const tree = $("#ktdgFolderTree");
    const detail = $("#ktdgFolderDetail");
    if (!tree || !detail) return;

    tree.innerHTML = FOLDER_MODULES.map((m, i) =>
      '<button type="button" class="fe-node' + (i === activeFolder ? " on" : "") + '" data-fidx="' + i + '">' +
        '<span class="fn-code">' + esc(m.code) + '</span>' +
        '<span class="fn-body"><b>' + esc(m.name) + '</b><small>' + esc(m.sub) + '</small></span>' +
      '</button>'
    ).join("");

    const cur = FOLDER_MODULES[activeFolder];
    detail.innerHTML =
      '<span class="fd-path">📂 ' + esc(cur.path) + '</span>' +
      '<h3>' + esc(cur.title) + '</h3>' +
      '<p class="fd-desc">' + esc(cur.desc) + '</p>' +
      '<div class="fd-flow">' +
        cur.flow.map((st) => '<div class="fd-step"><span>' + esc(st.k) + '</span><p>' + esc(st.v) + '</p></div>').join("") +
      '</div>' +
      '<b style="font-size:11.5px;text-transform:uppercase;letter-spacing:.07em;color:var(--ink-2)">Các tệp có sẵn trong thư mục này (' + cur.files.length + ' tệp):</b>' +
      '<div class="fd-files">' +
        cur.files.map((f) =>
          '<div class="fd-file">' +
            '<div class="fd-file-left">' +
              '<span class="badge ' + f.badge + '">' + esc(f.tag) + '</span>' +
              '<div><span class="fd-fname">' + esc(f.name) + '</span><span class="fd-fnote">' + esc(f.note) + '</span></div>' +
            '</div>' +
            '<a class="btn ghost" style="padding:5px 10px;font-size:12px" href="' + esc(BASE_FOLDER_URL + f.rel) + '" download>Tải tệp</a>' +
          '</div>'
        ).join("") +
      '</div>' +
      (cur.promptBody
        ? '<div class="fd-prompt-box">' +
            '<div class="fd-prompt-head"><b>' + esc(cur.promptTitle) + '</b><button type="button" class="mini" id="copyFolderPromptBtn">Sao chép prompt này</button></div>' +
            '<pre class="fd-prompt-pre">' + esc(cur.promptBody) + '</pre>' +
          '</div>'
        : "");

    const cpBtn = $("#copyFolderPromptBtn");
    if (cpBtn) cpBtn.addEventListener("click", () => copy(cur.promptBody));
  }

  /* --------------------- RENDER & TƯƠNG TÁC --------------------- */
  let activeStage = 0;
  let activeQFilter = "all";
  let activeQHighlight = 0;
  let activeScript = 0;
  let evalState = {};

  function renderTimeline() {
    const nav = $("#ktdgStageTabs");
    const view = $("#ktdgStageView");
    if (!nav || !view) return;

    nav.innerHTML = STAGES.map((s, i) =>
      '<button type="button" class="ktdg-step-btn' + (i === activeStage ? " on" : "") + '" data-idx="' + i + '" aria-selected="' + (i === activeStage ? "true" : "false") + '">' +
        '<span class="ks-num">' + esc(s.num) + '</span>' +
        '<span class="ks-txt"><b>' + esc(s.title) + '</b><small>' + esc(s.sub) + '</small></span>' +
      '</button>'
    ).join("");

    const st = STAGES[activeStage];
    view.innerHTML =
      '<div class="ktdg-stage-grid">' +
        '<div class="ktdg-stage-meta">' +
          '<div class="ks-reg"><span class="badge blue">' + esc(st.num + " · " + st.title) + '</span><span class="ks-reg-txt">' + esc(st.reg) + '</span></div>' +
          '<h3>' + esc(st.taskTitle) + '</h3>' +
          '<div class="ks-section">' +
            '<span class="ks-label">Nhiệm vụ giao cho học sinh</span>' +
            '<ul class="list">' + st.tasks.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul>' +
          '</div>' +
          '<div class="ks-section">' +
            '<span class="ks-label">Công cụ &amp; minh chứng thu thập</span>' +
            '<p>' + esc(st.tools) + '</p>' +
          '</div>' +
          '<div class="ks-section ks-action">' +
            '<span class="ks-label">Quyết định sư phạm thực tế (không hình thức)</span>' +
            '<p>' + esc(st.action) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="ktdg-stage-artifact">' +
          '<div class="art-head"><span class="panel-k">' + esc(st.artifactTag) + '</span><h4>' + esc(st.artifactTitle) + '</h4></div>' +
          st.artifactHtml +
        '</div>' +
      '</div>';
  }

  function renderPassage() {
    const box = $("#ktdgPassage");
    if (!box) return;
    box.innerHTML = PASSAGE_PARAS.map((para, pIdx) =>
      '<p class="ktdg-para"><span class="para-tag">[Đoạn ' + (pIdx + 1) + ']</span> ' +
      para.map((seg) => {
        const hit = activeQHighlight > 0 && seg.q.indexOf(activeQHighlight) >= 0;
        return '<span class="p-seg' + (hit ? " hit" : "") + '" data-seg="' + seg.id + '">' + esc(seg.text) + '</span>';
      }).join(" ") +
      '</p>'
    ).join("") +
    '<p class="ktdg-cite">(Trích <b>Bài học đường đời đầu tiên</b> — Tô Hoài, SGK Ngữ văn 6, Tập 1, NXB Giáo dục Việt Nam)</p>';
  }

  function renderQuestions() {
    const box = $("#ktdgQList");
    if (!box) return;
    const filtered = QUESTIONS.filter((q) => activeQFilter === "all" || q.level === activeQFilter);
    $$("#ktdgQFilters .chip").forEach((b) => b.classList.toggle("on", b.dataset.lv === activeQFilter));

    box.innerHTML = filtered.map((q) => {
      const isHi = activeQHighlight === q.no;
      const badgeCls = q.level === "nb" ? "blue" : (q.level === "th" ? "green" : "gold");
      return (
        '<article class="ktdg-qcard' + (isHi ? " active-q" : "") + '" data-qno="' + q.no + '">' +
          '<div class="kq-top">' +
            '<div class="kq-badges">' +
              '<span class="kq-no">Câu ' + q.no + '</span>' +
              '<span class="badge ' + badgeCls + '">' + esc(q.levelLabel) + '</span>' +
              '<span class="badge">' + esc(q.pts) + '</span>' +
            '</div>' +
            '<button type="button" class="btn ghost kq-hl-btn' + (isHi ? " on" : "") + '" data-hl="' + q.no + '">' +
              (isHi ? "Đang tô sáng căn cứ trên văn bản ✓" : "Soi căn cứ trong văn bản") +
            '</button>' +
          '</div>' +
          '<p class="kq-prompt">' + esc(q.prompt) + '</p>' +
          '<details class="kq-details"' + (q.no <= 2 || isHi ? " open" : "") + '>' +
            '<summary>Xem Đáp án chuẩn, Rubric 0,25đ &amp; Lỗi thực tế học sinh lớp 6A</summary>' +
            '<div class="kq-ans-body">' +
              '<div class="kq-col"><b>Đáp án cần đạt:</b><ul>' + q.answer.map((a) => '<li>' + esc(a) + '</li>').join("") + '</ul></div>' +
              '<div class="kq-col"><b>Hướng dẫn chấm (Rubric):</b><p>' + esc(q.rubric) + '</p>' +
                '<p class="kq-pitfall"><b>Thực tế chấm Lớp 6A:</b> ' + esc(q.pitfall) + '</p>' +
              '</div>' +
            '</div>' +
          '</details>' +
        '</article>'
      );
    }).join("");
  }

  function renderStudentScripts() {
    const tabs = $("#ktdgScriptTabs");
    const body = $("#ktdgScriptBody");
    if (!tabs || !body) return;

    tabs.innerHTML = STUDENT_SCRIPTS.map((s, i) =>
      '<button type="button" class="chip' + (i === activeScript ? " on" : "") + '" data-sidx="' + i + '">' +
        esc(s.name) + ' · <b>' + esc(s.total) + '</b>' +
      '</button>'
    ).join("");

    const sc = STUDENT_SCRIPTS[activeScript];
    body.innerHTML =
      '<div class="script-card">' +
        '<div class="sc-header">' +
          '<div><span class="badge ' + sc.badgeClass + '">' + esc(sc.rank) + '</span><h4>' + esc(sc.name) + '</h4><p class="sc-sub">' + esc(sc.breakdown) + '</p></div>' +
          '<div class="sc-score-box"><span class="sc-big">' + esc(sc.total) + '</span><small>Tổng điểm</small></div>' +
        '</div>' +
        '<div class="sc-comment">' +
          '<div class="scc-head"><span>Lời phê chuẩn Thông tư 22/2021 (1 ưu điểm cụ thể + 1 hướng dẫn sửa ngay)</span>' +
            '<button type="button" class="mini" id="copyTeacherFeedback">Sao chép lời phê</button>' +
          '</div>' +
          '<p>“' + esc(sc.teacherComment) + '”</p>' +
        '</div>' +
        '<div class="table-wrap" style="margin-top:14px">' +
          '<table class="grid-table sc-table">' +
            '<thead><tr><th style="width:80px">Câu</th><th>Bài viết thực tế của học sinh</th><th style="width:95px">Điểm</th><th style="width:28%">Căn cứ cộng / trừ (Rubric)</th></tr></thead>' +
            '<tbody>' +
              sc.items.map((it) =>
                '<tr>' +
                  '<th>' + esc(it.q) + '</th>' +
                  '<td class="serif-cell">' + esc(it.ans) + '</td>' +
                  '<td><b class="pts-pill">' + esc(it.score) + '</b></td>' +
                  '<td>' + esc(it.note) + '</td>' +
                '</tr>'
              ).join("") +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    const cpBtn = $("#copyTeacherFeedback");
    if (cpBtn) cpBtn.addEventListener("click", () => copy(sc.teacherComment));
  }

  function calcPct(n, total) {
    if (!total || total <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((n / total) * 1000) / 10));
  }

  function updateReportStats() {
    const total = Math.max(1, parseInt($("#rpTotal").value, 10) || 40);
    const nb = Math.min(total, Math.max(0, parseInt($("#rpNB").value, 10) || 0));
    const th = Math.min(total, Math.max(0, parseInt($("#rpTH").value, 10) || 0));
    const vd = Math.min(total, Math.max(0, parseInt($("#rpVD").value, 10) || 0));

    const tot = Math.max(0, parseInt($("#rpTot").value, 10) || 0);
    const kha = Math.max(0, parseInt($("#rpKha").value, 10) || 0);
    const dat = Math.max(0, parseInt($("#rpDat").value, 10) || 0);
    const cd = Math.max(0, parseInt($("#rpCD").value, 10) || 0);

    const pNB = calcPct(nb, total);
    const pTH = calcPct(th, total);
    const pVD = calcPct(vd, total);
    const passCount = tot + kha + dat;
    const passSum = tot + kha + dat + cd || total;
    const pPass = calcPct(passCount, passSum);

    const rows = [
      { label: "Nhận biết (40% · Câu 1–3)", pct: pNB, target: 85, count: nb + "/" + total },
      { label: "Thông hiểu (30% · Câu 4–5)", pct: pTH, target: 70, count: th + "/" + total },
      { label: "Vận dụng (30% · Câu 6–7)", pct: pVD, target: 60, count: vd + "/" + total }
    ];

    const barsBox = $("#ktdgReportBars");
    if (barsBox) {
      barsBox.innerHTML = rows.map((r) => {
        const ok = r.pct >= r.target;
        return (
          '<div class="rp-bar-row">' +
            '<div class="rp-bar-top">' +
              '<b>' + esc(r.label) + '</b>' +
              '<span><b>' + r.pct.toFixed(1).replace(".", ",") + '%</b> (' + r.count + ' HS đạt ≥70%) · Đích ≥' + r.target + '% ' +
                '<em class="rp-flag ' + (ok ? "ok" : "warn") + '">' + (ok ? "Đạt mục tiêu" : "Cần điều chỉnh KHBD") + '</em>' +
              '</span>' +
            '</div>' +
            '<div class="rp-track">' +
              '<i style="width:' + r.pct + '%" class="' + (ok ? "ok" : "warn") + '"></i>' +
              '<span class="rp-marker" style="left:' + r.target + '%" title="Ngưỡng mục tiêu ' + r.target + '%"></span>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }

    const distBox = $("#ktdgDistSummary");
    if (distBox) {
      distBox.innerHTML =
        '<span>Từ mức Đạt trở lên: <b>' + pPass.toFixed(1).replace(".", ",") + '%</b> (' + passCount + '/' + passSum + ' HS)</span>' +
        '<span>Nhóm cần phụ đạo ngay (&lt;5,0đ): <b style="color:var(--red)">' + cd + ' HS (' + calcPct(cd, passSum).toFixed(1).replace(".", ",") + '%)</b></span>' +
        '<span>Nhóm bồi dưỡng nâng cao (≥8,0đ): <b style="color:var(--accent)">' + tot + ' HS (' + calcPct(tot, passSum).toFixed(1).replace(".", ",") + '%)</b></span>';
    }
  }

  function renderEvalTable() {
    const tbody = $("#ktdgEvalBody");
    if (!tbody) return;
    EVAL_CRITERIA.forEach((c) => {
      if (!evalState[c.id]) evalState[c.id] = c.defaultVal;
    });

    tbody.innerHTML = EVAL_CRITERIA.map((c) => {
      const v = evalState[c.id];
      return (
        '<tr>' +
          '<th>' + esc(c.title) + '</th>' +
          '<td>' +
            '<div class="eval-pills" data-cid="' + c.id + '">' +
              '<button type="button" class="ev-btn' + (v === "tot" ? " on tot" : "") + '" data-v="tot">Tốt</button>' +
              '<button type="button" class="ev-btn' + (v === "dat" ? " on dat" : "") + '" data-v="dat">Đạt</button>' +
              '<button type="button" class="ev-btn' + (v === "can-chinh" ? " on warn" : "") + '" data-v="can-chinh">Cần chỉnh</button>' +
            '</div>' +
          '</td>' +
          '<td>' + esc(c.evidence) + '</td>' +
          '<td>' + esc(c.fix) + '</td>' +
        '</tr>'
      );
    }).join("");

    updateEvalVerdict();
  }

  function updateEvalVerdict() {
    const el = $("#ktdgEvalVerdict");
    if (!el) return;
    const vals = Object.values(evalState);
    const totN = vals.filter((x) => x === "tot").length;
    const datN = vals.filter((x) => x === "dat").length;
    const fixN = vals.filter((x) => x === "can-chinh").length;
    el.innerHTML =
      '<b>Tổng hợp tự đánh giá bài giảng:</b> ' +
      totN + '/5 tiêu chí <b>Tốt</b> · ' +
      datN + '/5 tiêu chí <b>Đạt</b> · ' +
      '<span style="color:' + (fixN > 0 ? "var(--red)" : "var(--accent)") + ';font-weight:700">' + fixN + '/5 tiêu chí Cần chỉnh sửa trong KHBD</span>' +
      (fixN > 0
        ? " — Giáo viên bắt buộc cập nhật mục Điều chỉnh sau bài dạy trước khi dạy lớp kế tiếp."
        : " — Bài giảng vận hành vững chắc, đủ điều kiện chia sẻ làm tiết mẫu tổ chuyên môn.");
  }

  function buildPlainReportText() {
    const cls = ($("#rpClass") && $("#rpClass").value) || "6A";
    const gv = ($("#rpTeacher") && $("#rpTeacher").value) || "Nguyễn Thị Minh Hạnh";
    const total = parseInt($("#rpTotal").value, 10) || 40;
    const nb = parseInt($("#rpNB").value, 10) || 0;
    const th = parseInt($("#rpTH").value, 10) || 0;
    const vd = parseInt($("#rpVD").value, 10) || 0;
    const tot = parseInt($("#rpTot").value, 10) || 0;
    const kha = parseInt($("#rpKha").value, 10) || 0;
    const dat = parseInt($("#rpDat").value, 10) || 0;
    const cd = parseInt($("#rpCD").value, 10) || 0;
    const avg = ($("#rpAvg") && $("#rpAvg").value) || "6,85";

    return [
      "BÁO CÁO KẾT QUẢ KIỂM TRA & ĐÁNH GIÁ CHẤT LƯỢNG BÀI GIẢNG (NGỮ VĂN 6)",
      "Văn bản: Bài học đường đời đầu tiên (Tô Hoài)",
      "Giáo viên: " + gv + " | Lớp: " + cls + " | Sĩ số: " + total + " HS | Điểm TB: " + avg,
      "------------------------------------------------------------",
      "1. Mức độ đạt chuẩn theo ma trận (40% NB - 30% TH - 30% VD):",
      "- Nhận biết (4,0đ): " + nb + "/" + total + " HS đạt >=70% (" + calcPct(nb, total) + "%)",
      "- Thông hiểu (3,0đ): " + th + "/" + total + " HS đạt >=70% (" + calcPct(th, total) + "%)",
      "- Vận dụng (3,0đ): " + vd + "/" + total + " HS đạt >=70% (" + calcPct(vd, total) + "%)",
      "2. Phân bố xếp loại theo TT 22/2021/TT-BGDĐT:",
      "- Tốt (>=8,0): " + tot + " HS | Khá (6,5-<8,0): " + kha + " HS | Đạt (5,0-<6,5): " + dat + " HS | Chưa đạt (<5,0): " + cd + " HS.",
      "3. Điểm nghẽn & Điều chỉnh bài giảng:",
      "- Lỗi phổ biến: Nhầm chi tiết hành động sang ngoại hình (Câu 2); nêu thiếu tác dụng khắc họa nhân vật của phép so sánh (Câu 4); viết lời khuyên thiếu dẫn chứng gốc (Câu 6, 7).",
      "- Điều chỉnh KHBD: Giảm 4 phút đọc phân vai ở HĐ2 để luyện mẫu công thức 2 bước nêu tác dụng biện pháp tu từ; yêu cầu HS gạch chân dẫn chứng trước khi nộp bài.",
      "- Kế hoạch sau đánh giá: Phụ đạo " + cd + " HS nhóm <5,0đ chiều thứ Năm; giao bài tập đóng vai sáng tạo cho " + tot + " HS nhóm Tốt."
    ].join("\n");
  }

  function resetReportDefaults() {
    $("#rpClass").value = DEFAULT_REPORT.cls;
    $("#rpTeacher").value = DEFAULT_REPORT.teacher;
    $("#rpTotal").value = DEFAULT_REPORT.total;
    $("#rpNB").value = DEFAULT_REPORT.nbPass;
    $("#rpTH").value = DEFAULT_REPORT.thPass;
    $("#rpVD").value = DEFAULT_REPORT.vdPass;
    $("#rpTot").value = DEFAULT_REPORT.tot;
    $("#rpKha").value = DEFAULT_REPORT.kha;
    $("#rpDat").value = DEFAULT_REPORT.dat;
    $("#rpCD").value = DEFAULT_REPORT.chuadat;
    $("#rpAvg").value = DEFAULT_REPORT.avg;
    evalState = {};
    renderEvalTable();
    updateReportStats();
  }

  function initKTDG() {
    const page = $("#page-kiem-tra-danh-gia");
    if (!page) return;

    renderTimeline();
    renderFolderExplorer();
    renderPassage();
    renderQuestions();
    renderStudentScripts();
    resetReportDefaults();

    // Event delegation for timeline tabs & scroll links
    page.addEventListener("click", (e) => {
      const fNode = e.target.closest(".fe-node");
      if (fNode) {
        activeFolder = parseInt(fNode.dataset.fidx, 10) || 0;
        renderFolderExplorer();
        return;
      }

      const stBtn = e.target.closest(".ktdg-step-btn");
      if (stBtn) {
        activeStage = parseInt(stBtn.dataset.idx, 10) || 0;
        renderTimeline();
        return;
      }

      const scrollTrigger = e.target.closest("[data-scroll]");
      if (scrollTrigger) {
        e.preventDefault();
        const target = $("#" + scrollTrigger.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const lvChip = e.target.closest("#ktdgQFilters .chip");
      if (lvChip) {
        activeQFilter = lvChip.dataset.lv;
        renderQuestions();
        return;
      }

      const hlBtn = e.target.closest(".kq-hl-btn");
      if (hlBtn) {
        const qn = parseInt(hlBtn.dataset.hl, 10);
        activeQHighlight = activeQHighlight === qn ? 0 : qn;
        renderPassage();
        renderQuestions();
        if (activeQHighlight > 0) {
          const pBox = $("#ktdgPassageWrap");
          if (pBox) pBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          toast("Đã tô sáng dẫn chứng của Câu " + activeQHighlight + " ngay trên văn bản.");
        }
        return;
      }

      const scChip = e.target.closest("#ktdgScriptTabs .chip");
      if (scChip) {
        activeScript = parseInt(scChip.dataset.sidx, 10) || 0;
        renderStudentScripts();
        return;
      }

      const evBtn = e.target.closest(".ev-btn");
      if (evBtn) {
        const wrap = evBtn.closest(".eval-pills");
        if (wrap && wrap.dataset.cid) {
          evalState[wrap.dataset.cid] = evBtn.dataset.v;
          renderEvalTable();
        }
        return;
      }
    });

    const inputsBox = $("#ktdgReportInputs");
    if (inputsBox) {
      inputsBox.addEventListener("input", updateReportStats);
    }

    const resetBtn = $("#rpResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        resetReportDefaults();
        toast("Đã khôi phục số liệu thực tế mẫu của Lớp 6A (40 HS).");
      });
    }

    const copyRpBtn = $("#rpCopyBtn");
    if (copyRpBtn) {
      copyRpBtn.addEventListener("click", () => {
        copy(buildPlainReportText());
      });
    }

    const printRpBtn = $("#ktdgPrintBtn");
    if (printRpBtn) {
      printRpBtn.addEventListener("click", () => {
        toast("Chọn “Lưu thành PDF” để xuất hồ sơ chuyên đề A4.");
        setTimeout(() => window.print(), 220);
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initKTDG);
  else initKTDG();
})();
