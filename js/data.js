/* =========================================================
   NGỮ VĂN SỐ · THCS — dữ liệu nội dung cho bản demo
   Toàn bộ nội dung chạy cục bộ trên trình duyệt, không gọi mạng.
   ========================================================= */
window.NVData = {

  /* ---------- Thơ dùng cho phòng lab Nghe – Đọc lại (bản quyền công cộng) ---------- */
  poems: [
    {
      id: "banh-troi",
      title: "Bánh trôi nước",
      author: "Hồ Xuân Hương",
      grade: "Lớp 7 · Ngữ văn",
      lines: [
        "Thân em vừa trắng lại vừa tròn,",
        "Bảy nổi ba chìm với nước non.",
        "Rắn nát mặc dầu tay kẻ nặn,",
        "Mà em vẫn giữ tấm lòng son."
      ],
      hint: "Đọc chậm, ngắt nhịp 4/3. Chú ý các từ: trắng, tròn, nổi, chìm, son."
    },
    {
      id: "de-ngang",
      title: "Qua Đèo Ngang",
      author: "Bà Huyện Thanh Quan",
      grade: "Lớp 8 · Ngữ văn",
      lines: [
        "Bước tới Đèo Ngang, bóng xế tà,",
        "Cỏ cây chen đá, lá chen hoa.",
        "Lom khom dưới núi, tiều vài chú,",
        "Lác đác bên sông, chợ mấy nhà.",
        "Nhớ nước đau lòng, con quốc quốc,",
        "Thương nhà mỏi miệng, cái gia gia.",
        "Dừng chân đứng lại, trời, non, nước,",
        "Một mảnh tình riêng, ta với ta."
      ],
      hint: "Giữ nhịp 4/3, riêng câu 5–6 ngắt 4/3 nhưng kéo dài âm cuối để gợi nỗi buồn."
    },
    {
      id: "ban-den",
      title: "Bạn đến chơi nhà",
      author: "Nguyễn Khuyến",
      grade: "Lớp 7 · Ngữ văn",
      lines: [
        "Đã bấy lâu nay, bác tới nhà,",
        "Trẻ thời đi vắng, chợ thời xa.",
        "Ao sâu nước cả, khôn chài cá,",
        "Vườn rộng rào thưa, khó đuổi gà.",
        "Cải chửa ra cây, cà mới nụ,",
        "Bầu vừa rụng rốn, mướp đương hoa.",
        "Đầu trò tiếp khách, trầu không có,",
        "Bác đến chơi đây, ta với ta."
      ],
      hint: "Giọng vui, hóm hỉnh. Câu cuối hạ giọng ấm áp, như một cái nắm tay."
    },
    {
      id: "pho-gia",
      title: "Phò giá về kinh",
      author: "Trần Quang Khải",
      grade: "Lớp 8 · Ngữ văn",
      lines: [
        "Chương Dương cướp giáo giặc,",
        "Hàm Tử bắt quân thù.",
        "Thái bình nên gắng sức,",
        "Non nước ấy nghìn thu."
      ],
      hint: "Nhịp 2/3 dứt khoát, giọng hào sảng. Hai câu đầu nhanh, hai câu sau chắc, lắng."
    }
  ],

  /* ---------- Xưởng dàn ý: 6 đề mẫu, soạn sẵn theo từng kiểu bài ---------- */
  outlines: [
    {
      id: "ts6",
      grade: "Lớp 6",
      type: "Tự sự",
      label: "Kể lại một trải nghiệm của em",
      prompt: "Kể lại một trải nghiệm đáng nhớ của em với người thân trong gia đình.",
      time: "45 phút",
      demand: "Kể được sự việc theo trình tự, biết chọn chi tiết tiêu biểu, bộc lộ cảm xúc và rút ra bài học.",
      intro: {
        a: "Mùa hè năm ngoái, em có một trải nghiệm mà đến giờ vẫn nhớ như in: lần đầu tiên em tự đạp xe về quê thăm bà.",
        b: "Có những bài học không nằm trong trang sách. Với em, bài học ấy đến từ một buổi chiều mưa, khi em lần đầu tự mình vượt qua nỗi sợ."
      },
      body: [
        { t: "Bối cảnh và lí do", d: ["Thời gian, không gian, thời tiết — chọn 2 chi tiết gợi cảm giác.", "Hoàn cảnh khiến em phải tự mình làm việc ấy (bố đi làm xa, mẹ chăm bà…)."] },
        { t: "Diễn biến", d: ["Sự việc mở đầu → khó khăn xuất hiện → cao trào (em sợ, em nản).", "Quyết định của em: đi tiếp hay dừng lại? Vì sao?", "Quay chậm một chi tiết: bàn tay, tiếng thở, mùi mưa…"] },
        { t: "Kết quả và cảm xúc", d: ["Em đạt được gì; người thân phản ứng thế nào.", "Cảm xúc lúc ấy: tự hào, ngượng, nhẹ nhõm — đừng chỉ viết “em rất vui”."] },
        { t: "Bài học", d: ["Em hiểu thêm điều gì về mình, về người thân.", "Một câu chiêm nghiệm ngắn, không sáo."] }
      ],
      end: {
        a: "Trải nghiệm ấy dạy em rằng trưởng thành không phải là làm được việc lớn, mà là dám tự mình làm việc nhỏ.",
        b: "Mỗi lần đi qua con đường ấy, em lại thấy mình của ngày hôm qua đang đạp xe trong mưa, chậm mà chắc."
      },
      ask: ["Chi tiết nào khiến em nhớ nhất? Vì sao chi tiết ấy mà không phải chi tiết khác?", "Nếu phải kể lại cho một người bạn chưa từng nghe, em sẽ bắt đầu từ đâu?", "Sự việc nào có thể bỏ đi mà không làm câu chuyện mất hay?"],
      warn: "Đừng kể sự việc liền một mạch. Chọn 3 khoảnh khắc và “quay chậm” chúng — bài văn sẽ có nhịp."
    },
    {
      id: "bc7",
      grade: "Lớp 7",
      type: "Biểu cảm",
      label: "Cảm nghĩ về bài “Bạn đến chơi nhà”",
      prompt: "Phát biểu cảm nghĩ của em về bài thơ “Bạn đến chơi nhà” của Nguyễn Khuyến.",
      time: "45 phút",
      demand: "Nêu được cảm xúc chân thật về văn bản; biết phân tích hình ảnh, giọng điệu để làm rõ cảm xúc ấy.",
      intro: {
        a: "Đọc “Bạn đến chơi nhà”, em cứ ngỡ mình đang nghe ông đồ già kể chuyện, giọng vui mà ấm, như thể cả bài thơ là một cái siết tay.",
        b: "Có những bài thơ không cần từ ngữ hoa mĩ. Nguyễn Khuyến chỉ kể chuyện tiếp khách, vậy mà em thấy cả một tấm lòng."
      },
      body: [
        { t: "Ấn tượng chung", d: ["Bài thơ như lời tiếp khách hóm hỉnh; cái nghèo được kể bằng giọng cười.", "Hai chữ “ta với ta” ở cuối là điểm sáng em nhớ nhất."] },
        { t: "Cái nghèo được kể bằng giọng vui", d: ["Liệt kê: trẻ vắng, chợ xa, ao sâu, vườn rộng, cải chửa ra cây… → thiếu đủ thứ mà không kêu ca.", "Càng liệt kê dài, người đọc càng thấy tình bạn thân thiết — được phép “khoe” cái nghèo."] },
        { t: "Khoảnh khắc “trầu không có”", d: ["Thiếu cả lễ tối thiểu của người Việt khi tiếp khách.", "Nhưng “Bác đến chơi đây, ta với ta”: tình bạn thắng lễ nghi."] },
        { t: "Liên hệ với em", d: ["Tình bạn thời nay: một cuộc gọi, một lời hỏi thăm cũng đủ.", "Em đã từng đón bạn bằng sự chân thành chưa?"] }
      ],
      end: {
        a: "Bài thơ để lại trong em một niềm tin giản dị: cái còn lại sau cùng của tình bạn không phải mâm cỗ, mà là sự có mặt.",
        b: "Khép trang thơ, em tự hỏi: mình có đang giữ những người bạn bằng những điều thật nhất?"
      },
      ask: ["Câu thơ nào khiến em bật cười? Vì sao?", "Vì sao tác giả không thấy xấu hổ khi kể cái nghèo của mình?", "Nếu thay “ta với ta” bằng một câu khác, bài thơ mất gì?"],
      warn: "Cảm nghĩ không phải là kể lại bài thơ. Mỗi đoạn cần một câu cảm xúc của em, rồi mới dẫn thơ để làm chỗ dựa."
    },
    {
      id: "tm8",
      grade: "Lớp 8",
      type: "Thuyết minh",
      label: "Thuyết minh về chiếc nón lá",
      prompt: "Thuyết minh về chiếc nón lá Việt Nam.",
      time: "45 phút",
      demand: "Trình bày được đặc điểm, cấu tạo, quy trình, công dụng, giá trị văn hoá của nón lá; dùng phương pháp thuyết minh phù hợp.",
      intro: {
        a: "Chiếc nón lá đã đi cùng người Việt từ ruộng đồng đến hội hè, từ câu ca dao đến tà áo dài. Nón không chỉ che nắng mưa, mà còn che cả một nét hồn quê.",
        b: "Có những vật bình dị đến mức ta quên mất nó đã ở bên mình bao đời. Chiếc nón lá là một vật như thế."
      },
      body: [
        { t: "Nguồn gốc, phân loại", d: ["Có từ lâu đời, gắn với nghề nông và sinh hoạt làng xã.", "Vài loại: nón thúng, nón ngựa, nón bài thơ (Huế)."] },
        { t: "Cấu tạo", d: ["Lá (lá cọ, lá buông), vành tre, chỉ khâu, lớp mo.", "Khung: 16 vòng vành tạo dáng nón."] },
        { t: "Quy trình làm nón", d: ["Chuẩn bị lá → phơi, ủi → làm vành → xếp lá → chằm (khâu) → nức vành → trang trí.", "Mỗi công đoạn đòi sự kiên nhẫn; chằm nón là khâu khó nhất."] },
        { t: "Công dụng và giá trị", d: ["Che nắng mưa, giữ nét duyên trong trang phục áo dài.", "Là biểu tượng văn hoá, nguyên liệu cho thơ ca, hội hoạ, du lịch."] },
        { t: "Hiện trạng", d: ["Nón lá ít dùng hơn, nhưng nghề làm nón vẫn được giữ ở làng nghề.", "Em có thể làm gì để giữ nét đẹp ấy?"] }
      ],
      end: {
        a: "Chiếc nón lá nhỏ bé nhưng chứa cả bàn tay, cả mồ hôi và cả tấm lòng của người làm ra nó.",
        b: "Giữ chiếc nón, có lẽ cũng là giữ một phần hồn Việt trước những đổi thay."
      },
      ask: ["Công đoạn nào khiến em tò mò nhất? Em có thể tìm hiểu thêm ở đâu?", "Có thể so sánh nón lá với một vật dụng hiện đại nào?", "Nên dùng số liệu gì để bài thuyết minh đáng tin hơn?"],
      warn: "Thuyết minh cần sự thật. Mọi con số, tên làng nghề phải kiểm chứng — đừng để AI “đoán” rồi chép vào bài."
    },
    {
      id: "nl9",
      grade: "Lớp 9",
      type: "Nghị luận xã hội",
      label: "Suy nghĩ về lòng dũng cảm của tuổi trẻ",
      prompt: "Viết bài văn nghị luận về lòng dũng cảm của tuổi trẻ trong cuộc sống hôm nay.",
      time: "90 phút",
      demand: "Nêu được vấn đề, giải thích, phân tích biểu hiện, bàn luận mở rộng và rút ra bài học; lập luận chặt, dẫn chứng thuyết phục.",
      intro: {
        a: "Có một câu hỏi em vẫn mang theo: nếu chứng kiến điều sai, em có dám lên tiếng? Câu hỏi ấy dẫn em đến suy nghĩ về lòng dũng cảm của tuổi trẻ hôm nay.",
        b: "Dũng cảm không chỉ có trong phim ảnh hay chiến trận. Nó hiện diện trong lớp học, trong sân trường, trong một câu nói dám nhận lỗi."
      },
      body: [
        { t: "Giải thích", d: ["Dũng cảm: dám đối diện sợ hãi để làm điều đúng.", "Phân biệt với liều lĩnh: liều lĩnh bất chấp hậu quả, dũng cảm có suy xét."] },
        { t: "Biểu hiện ở tuổi trẻ", d: ["Dám nhận lỗi, dám nói lời xin lỗi.", "Đứng về phía bạn bị bắt nạt; dám thử điều mới nhưng có chuẩn bị.", "Dám nói “không” với cám dỗ."] },
        { t: "Ý nghĩa", d: ["Với cá nhân: trưởng thành, tự tin, có bản lĩnh.", "Với tập thể: môi trường học đường an toàn, tử tế hơn."] },
        { t: "Phản biện", d: ["Phải chăng mọi sự “dám” đều đáng khen?", "Dẫn chứng về liều lĩnh trá hình dũng cảm.", "Vai trò của gia đình, nhà trường trong rèn luyện."] },
        { t: "Bài học và hành động", d: ["Một việc nhỏ em sẽ làm: lên tiếng khi thấy bất công, bắt đầu từ lớp mình.", "Rèn luyện qua việc dám giơ tay phát biểu, dám nhận điểm chưa tốt."] }
      ],
      end: {
        a: "Tuổi trẻ có thể thiếu kinh nghiệm, nhưng không nên thiếu dũng khí. Bởi chính những lần dám bước ra, ta mới biết mình là ai.",
        b: "Lòng dũng cảm của tuổi trẻ hôm nay không cần phải ồn ào. Nó chỉ cần đủ để một người dám làm điều đúng — lúc không ai nhìn thấy."
      },
      ask: ["Dẫn chứng của em có thật, có kiểm chứng được không?", "Luận điểm nào còn yếu? Vì sao?", "Người phản đối em sẽ nói gì? Em trả lời thế nào?"],
      warn: "Một bài nghị luận hay không nằm ở số dẫn chứng, mà ở chỗ dẫn chứng có thật và được phân tích. Hãy ghi nguồn ngay khi tìm được."
    },
    {
      id: "nlvh9",
      grade: "Lớp 9",
      type: "Nghị luận văn học",
      label: "Phân tích nhân vật ông Hai (“Làng”)",
      prompt: "Phân tích nhân vật ông Hai trong truyện ngắn “Làng” của Kim Lân.",
      time: "90 phút",
      demand: "Làm rõ tính cách, diễn biến tâm lí nhân vật; phân tích nghệ thuật xây dựng nhân vật; nêu cảm nhận của người viết.",
      intro: {
        a: "Kim Lân viết về người nông dân như viết về người nhà. Ông Hai trong “Làng” hiện lên với tình yêu làng, yêu nước mộc mạc mà lay động.",
        b: "Có những nhân vật văn học khiến ta thấy một người quen. Ông Hai là người như thế: thật thà, hay khoe làng, và yêu nước đến mức đau đớn."
      },
      body: [
        { t: "Tình yêu làng", d: ["Khoe làng, nhớ làng khi đi tản cư.", "Làng với ông là niềm tự hào, là gốc rễ."] },
        { t: "Cú sốc tin làng theo giặc", d: ["Phản ứng: sững sờ, đau đớn như mất danh dự.", "Chi tiết: “cổ nghẹn ắng lại”, “da mặt tê rân” — nỗi đau thể xác hoá."] },
        { t: "Xung đột nội tâm", d: ["Không dám về làng; dằn vặt giữa tình yêu làng và lòng yêu nước.", "Câu độc thoại: “Làng thì yêu thật, nhưng làng theo Tây thì phải thù”."] },
        { t: "Niềm vui khi cải chính", d: ["Tin làng Việt gian được cải chính.", "Ông vui sướng, lại khoe làng — tình yêu nước hoà trong tình yêu làng."] },
        { t: "Nghệ thuật", d: ["Tình huống truyện thử thách nhân vật.", "Ngôn ngữ độc thoại, đối thoại; giọng kể thân mật, thấm đượm."] }
      ],
      end: {
        a: "Ông Hai là một con người bình dị, nhưng tình cảm dành cho làng, cho nước thật lớn lao. Đó là vẻ đẹp của người nông dân Việt Nam trong kháng chiến.",
        b: "Khép truyện, em vẫn nghe đâu đây lời ông Hai: yêu làng, yêu nước, hai tình cảm ấy cuối cùng là một."
      },
      ask: ["Chi tiết nào của ông Hai khiến em xúc động nhất?", "Tình huống truyện giúp bộc lộ nhân vật thế nào?", "Nếu viết lại đoạn kết, em có thay đổi gì?"],
      warn: "Hạn chế trích dẫn dài, chỉ dùng câu ngắn để phân tích. Mọi trích dẫn cần đúng nguyên văn — đối chiếu SGK."
    },
    {
      id: "nl8",
      grade: "Lớp 8",
      type: "Nghị luận xã hội",
      label: "“Học đi đôi với hành”",
      prompt: "Viết bài văn nghị luận về câu “Học đi đôi với hành”.",
      time: "90 phút",
      demand: "Giải thích được câu nói, lập luận về mối quan hệ học – hành, có dẫn chứng và liên hệ bản thân.",
      intro: {
        a: "Người xưa đã dạy “Học đi đôi với hành” từ rất lâu, nhưng câu nói ấy chưa bao giờ cũ. Nhìn lại những bài học của mình, em càng thấm thía.",
        b: "Có bạn học thuộc công thức nhưng không làm được bài tập; có bạn nói rất hay nhưng chưa từng thử. Từ những điều ấy, em nghĩ về câu “Học đi đôi với hành”."
      },
      body: [
        { t: "Giải thích", d: ["Học: lĩnh hội tri thức, lí thuyết.", "Hành: vận dụng vào thực tế.", "Học và hành là hai mặt không thể tách rời."] },
        { t: "Vì sao phải đi đôi", d: ["Học mà không hành: lí thuyết suông, chóng quên.", "Hành mà không học: mò mẫm, khó đi xa.", "Học – hành vòng lặp: hiểu sâu, kĩ năng bền."] },
        { t: "Dẫn chứng", d: ["Học ngoại ngữ phải nói, đọc thật.", "Học thí nghiệm phải làm để hiểu.", "Nghề truyền thống: bàn tay học từ bàn tay."] },
        { t: "Phê phán", d: ["Học vẹt, học để thi.", "Bằng cấp mà không làm được việc."] },
        { t: "Liên hệ bản thân", d: ["Một việc em sẽ làm: vận dụng kiến thức vào giúp việc nhà, làm sản phẩm học tập.", "Tham gia CLB, dự án nhỏ ở lớp."] }
      ],
      end: {
        a: "Học để hiểu, hành để nhớ, và cả hai để trưởng thành. Đó là bài học em rút ra từ câu nói giản dị của người xưa.",
        b: "Học đi đôi với hành không phải khẩu hiệu. Nó là cách để mỗi ngày đến trường không trôi qua vô ích."
      },
      ask: ["Có khi nào “hành” trước rồi mới “học” lại tốt hơn không?", "Em đã từng học vẹt chưa? Kết quả ra sao?", "Dẫn chứng của em có đại diện cho nhiều người không?"],
      warn: "Tránh kể lể thành tích. Mỗi dẫn chứng cần được phân tích 2–3 câu để cho thấy nó chứng minh điều gì."
    }
  ],

  /* ---------- Ba nhịp phân hoá: nội dung soạn sẵn cho 3 ngữ liệu ---------- */
  tiers: [
    {
      id: "t-poem",
      label: "Thơ · “Bánh trôi nước”",
      text: "Thân em vừa trắng lại vừa tròn,\nBảy nổi ba chìm với nước non.\nRắn nát mặc dầu tay kẻ nặn,\nMà em vẫn giữ tấm lòng son.",
      levels: {
        support: {
          intro: "Đọc chậm từng câu. Trước khi hỏi về ý nghĩa, hãy chắc em đã hiểu nghĩa đen của hình ảnh bánh trôi.",
          items: [
            { label: "Từ khó", text: "thân em (cách nói về bản thân, thường là của người phụ nữ); bảy nổi ba chìm (khi luộc bánh, bánh chìm nổi); rắn nát (cứng hay nhão); lòng son (lòng son đỏ, chỉ tấm lòng chung thuỷ)." },
            { label: "Câu hỏi nhỏ", text: "Bánh trôi làm từ gì? Màu gì? Khi luộc, bánh thế nào? Ai là người nặn bánh?" },
            { label: "Bắc cầu", text: "Nếu bánh trôi là hình ảnh ẩn dụ, nó giống ai? Vì sao em nghĩ vậy? (Gợi ý: tìm 2 từ nói về thân phận.)" },
            { label: "Việc làm ngay", text: "Đọc to 2 lần. Khoanh từ em chưa hiểu, viết nghĩa ra lề bằng lời của em." }
          ]
        },
        core: {
          intro: "Trả lời bằng 2–3 câu, có dẫn từ ngữ trong bài để làm căn cứ.",
          items: [
            { label: "Nhận biết", text: "Bài thơ tả chiếc bánh trôi nước trong hoàn cảnh nào? Liệt kê các từ tả hình dáng, màu sắc, quá trình luộc bánh." },
            { label: "Thông hiểu", text: "Vì sao tác giả dùng “thân em” mà không dùng “chiếc bánh”? Cách xưng hô ấy gợi điều gì?" },
            { label: "Vận dụng", text: "Hình ảnh “bảy nổi ba chìm” gợi số phận nào của người phụ nữ trong xã hội cũ? Lấy một câu ca dao cùng chủ đề." },
            { label: "Tổng hợp", text: "Câu cuối “Mà em vẫn giữ tấm lòng son” thể hiện thái độ gì của nhân vật trữ tình?" }
          ]
        },
        challenge: {
          intro: "Mở rộng: so sánh, phản biện, sáng tạo. Ghi lại suy nghĩ của em, không cần đúng theo đáp án nào.",
          items: [
            { label: "So sánh", text: "Đặt “Bánh trôi nước” cạnh một câu ca dao mở đầu “Thân em…” và chỉ ra điểm giống – khác trong cách dùng ẩn dụ." },
            { label: "Phản biện", text: "Có ý kiến cho rằng bài thơ chỉ nói về thân phận, không nói về vẻ đẹp. Em đồng ý không? Vì sao?" },
            { label: "Sáng tạo", text: "Viết 5–7 câu văn (hoặc một khổ thơ) về một người phụ nữ em biết, dùng một hình ảnh ẩn dụ học được từ bài thơ." },
            { label: "Kết nối", text: "Tìm một bài thơ hiện đại viết về người phụ nữ. Cách viết hôm nay khác gì cách viết của Hồ Xuân Hương?" }
          ]
        }
      }
    },
    {
      id: "t-info",
      label: "Văn bản thông tin · “Đèo Ngang”",
      text: "Đèo Ngang là một con đèo nằm trên dãy Hoành Sơn, ở ranh giới giữa Hà Tĩnh và Quảng Bình. Đây là cửa ngõ nối miền Bắc với miền Trung, nên từ xa xưa đã là nơi qua lại của người đi buôn, sứ giả và lính tráng.\n\nĐịa hình Đèo Ngang hiểm trở: một bên là núi đá dựng, một bên là biển. Đường đèo quanh co, nhiều khúc cua, mùa mưa thường sạt lở. Hai bên đường, cây cối rậm rạp, thỉnh thoảng có quán nhỏ của người dân địa phương bán nước và bánh.\n\nNgày nay, đường hầm Đèo Ngang đã rút ngắn thời gian đi lại, nhưng con đèo cũ vẫn được nhiều người chọn đi để ngắm cảnh. Đứng trên đỉnh đèo, du khách có thể nhìn thấy biển xanh, núi đá và những cánh rừng trải dài.",
      levels: {
        support: {
          intro: "Đọc và gạch dưới các từ chỉ vị trí, địa hình. Trả lời ngắn, dựa trực tiếp vào văn bản.",
          items: [
            { label: "Từ khó", text: "cửa ngõ (nơi đi vào); hiểm trở (khó đi, nguy hiểm); sạt lở (đất đá rơi xuống); du khách (người đi tham quan)." },
            { label: "Câu hỏi nhỏ", text: "Đèo Ngang ở giữa hai tỉnh nào? Một bên đèo là gì, bên kia là gì?" },
            { label: "Tìm ý", text: "Đoạn 1 nói về vị trí. Đoạn 2 nói về điều gì? Đoạn 3 nói về điều gì?" },
            { label: "Việc làm ngay", text: "Vẽ một đường ngang tượng trưng cho đèo, ghi “Bắc” một bên, “Trung” một bên." }
          ]
        },
        core: {
          intro: "Trả lời thành câu hoàn chỉnh, có dẫn chứng từ văn bản.",
          items: [
            { label: "Nhận biết", text: "Nêu vị trí của Đèo Ngang và vai trò của nó trong giao thông xưa." },
            { label: "Thông hiểu", text: "Vì sao tác giả nói Đèo Ngang “hiểm trở”? Tìm 2 chi tiết chứng minh." },
            { label: "Vận dụng", text: "Việc xây dựng đường hầm đem lại lợi ích gì? Vì sao nhiều người vẫn chọn đi đường đèo?" },
            { label: "Đánh giá", text: "Theo em, cần làm gì để bảo đảm an toàn cho người đi đường đèo mùa mưa?" }
          ]
        },
        challenge: {
          intro: "Mở rộng: tổng hợp thông tin, liên hệ địa phương, sáng tạo sản phẩm.",
          items: [
            { label: "Tổng hợp", text: "Tóm tắt văn bản trong 3 câu, mỗi câu nêu một ý chính." },
            { label: "Liên hệ", text: "Ở Nghệ An có con đèo hay đoạn đường nào nổi tiếng? Tìm hiểu và viết 4–5 câu giới thiệu." },
            { label: "Sáng tạo", text: "Thiết kế một tấm bản đồ nhỏ hoặc infographic giới thiệu Đèo Ngang cho khách du lịch." },
            { label: "Phản biện", text: "“Giữ đường đèo cũ chỉ để ngắm cảnh là lãng phí.” Em đồng ý không? Nêu 2 lí lẽ." }
          ]
        }
      }
    },
    {
      id: "t-essay",
      label: "Bài viết học sinh · “Lòng dũng cảm”",
      text: "Hồi lớp bảy, em từng im lặng khi thấy một bạn trong lớp bị trêu. Em sợ. Sợ mình thành trò cười tiếp theo. Tối đó em không ngủ được, cứ nghĩ mãi đến khuôn mặt bạn ấy. Hôm sau, em đến sớm, ngồi cạnh bạn, hỏi: “Cậu có sao không?” Bạn chỉ cười, nhưng em thấy mắt bạn đỏ. Chuyện chẳng có gì to tát. Thế mà em thấy nhẹ cả người. Dũng cảm không phải là hét thật to. Đôi khi, nó chỉ là một câu hỏi nhỏ, nói ra đúng lúc.",
      levels: {
        support: {
          intro: "Đọc chậm. Gạch dưới những câu rất ngắn của bạn viết — chúng thường chứa cảm xúc.",
          items: [
            { label: "Từ khó", text: "im lặng (không nói gì); trò cười (đối tượng bị chế giễu); to tát (lớn lao); đúng lúc (đúng thời điểm)." },
            { label: "Câu hỏi nhỏ", text: "Bạn nhỏ đã làm gì vào hôm sau? Bạn ấy nói câu gì?" },
            { label: "Cảm xúc", text: "Tìm 2 câu cho thấy bạn nhỏ đã thay đổi cảm xúc (từ sợ sang nhẹ người)." },
            { label: "Việc làm ngay", text: "Kể lại đoạn văn cho bạn bên cạnh nghe, giữ đúng giọng kể." }
          ]
        },
        core: {
          intro: "Trả lời 2–3 câu, chỉ ra chi tiết trong bài làm căn cứ.",
          items: [
            { label: "Nhận biết", text: "Sự việc chính trong đoạn văn là gì? Ai là người kể chuyện?" },
            { label: "Thông hiểu", text: "Vì sao lúc đầu bạn nhỏ im lặng? Điều gì khiến bạn ấy thay đổi?" },
            { label: "Phân tích", text: "Câu “Dũng cảm không phải là hét thật to” có vai trò gì trong việc thể hiện ý tưởng của bài?" },
            { label: "Vận dụng", text: "Em đã từng ở trong tình huống tương tự chưa? Em sẽ làm gì khác đi?" }
          ]
        },
        challenge: {
          intro: "Mở rộng: đánh giá cách viết, thử nghiệm cách kể khác.",
          items: [
            { label: "Đánh giá", text: "Cách dùng câu ngắn (Em sợ.) tạo hiệu quả gì? Thử viết lại thành câu dài và so sánh." },
            { label: "Sáng tạo", text: "Viết tiếp đoạn văn 6–8 câu: một tuần sau, bạn ấy nói gì với em?" },
            { label: "Phản biện", text: "Có người cho rằng chỉ một câu hỏi thì chưa phải dũng cảm. Em nghĩ sao?" },
            { label: "Kết nối", text: "Tìm một câu chuyện thật về lòng dũng cảm của học sinh và kể lại trong 5 câu." }
          ]
        }
      }
    }
  ],

  /* ---------- Hỏi đáp trên văn bản (mini-RAG) ---------- */
  rag: [
    {
      id: "r-poem",
      label: "Thơ · Bánh trôi nước",
      text: "Thân em vừa trắng lại vừa tròn,\nBảy nổi ba chìm với nước non.\nRắn nát mặc dầu tay kẻ nặn,\nMà em vẫn giữ tấm lòng son.\n\nBài thơ mượn hình ảnh chiếc bánh trôi nước để nói về người phụ nữ trong xã hội cũ. Hình ảnh bánh trôi gợi vẻ đẹp hình thể và phẩm chất trong trắng, son sắt của người phụ nữ. Quá trình luộc bánh “bảy nổi ba chìm” gợi số phận lênh đênh, chìm nổi của họ. Người phụ nữ tuy bị xã hội định đoạt số phận nhưng vẫn giữ được tấm lòng chung thuỷ, son sắt.",
      qa: [
        { q: "Hình ảnh bánh trôi tượng trưng cho ai?", a: "Bánh trôi nước tượng trưng cho người phụ nữ trong xã hội cũ: vẻ đẹp trong trắng, tròn đầy và số phận lênh đênh, chìm nổi.", src: 4 },
        { q: "Vì sao nói bài thơ thể hiện số phận người phụ nữ?", a: "Vì hình ảnh “bảy nổi ba chìm” gợi cuộc đời lênh đênh, bị xã hội định đoạt; còn “rắn nát mặc dầu tay kẻ nặn” cho thấy họ không tự quyết được số phận mình.", src: 6 },
        { q: "Tấm lòng son nghĩa là gì?", a: "“Son” là màu đỏ son, “tấm lòng son” chỉ tấm lòng trong sáng, chung thuỷ, son sắt của người phụ nữ dù bị đối xử thế nào vẫn giữ trọn phẩm chất tốt đẹp.", src: 7 },
        { q: "Bài thơ có mấy câu?", a: "Bài thơ có 4 câu, thể thất ngôn tứ tuyệt Đường luật, mỗi câu 7 chữ.", src: 0 }
      ]
    },
    {
      id: "r-info",
      label: "Thông tin · Đèo Ngang",
      text: "Đèo Ngang là một con đèo nằm trên dãy Hoành Sơn, ở ranh giới giữa Hà Tĩnh và Quảng Bình. Đây là cửa ngõ nối miền Bắc với miền Trung, nên từ xa xưa đã là nơi qua lại của người đi buôn, sứ giả và lính tráng.\n\nĐịa hình Đèo Ngang hiểm trở: một bên là núi đá dựng, một bên là biển. Đường đèo quanh co, nhiều khúc cua, mùa mưa thường sạt lở. Hai bên đường, cây cối rậm rạp, thỉnh thoảng có quán nhỏ của người dân địa phương bán nước và bánh.\n\nNgày nay, đường hầm Đèo Ngang đã rút ngắn thời gian đi lại, nhưng con đèo cũ vẫn được nhiều người chọn đi để ngắm cảnh. Đứng trên đỉnh đèo, du khách có thể nhìn thấy biển xanh, núi đá và những cánh rừng trải dài.",
      qa: [
        { q: "Đèo Ngang nằm ở đâu?", a: "Đèo Ngang nằm trên dãy Hoành Sơn, ở ranh giới giữa Hà Tĩnh và Quảng Bình, là cửa ngõ nối miền Bắc với miền Trung.", src: 0 },
        { q: "Vì sao Đèo Ngang hiểm trở?", a: "Vì một bên là núi đá dựng, một bên là biển; đường đèo quanh co, nhiều khúc cua và mùa mưa thường sạt lở.", src: 2 },
        { q: "Đường hầm đem lại lợi ích gì?", a: "Đường hầm Đèo Ngang rút ngắn thời gian đi lại, trong khi con đèo cũ vẫn được chọn để ngắm cảnh.", src: 5 },
        { q: "Hai bên đường đèo có gì?", a: "Hai bên đường cây cối rậm rạp, thỉnh thoảng có quán nhỏ của người dân địa phương bán nước và bánh.", src: 4 }
      ]
    },
    {
      id: "r-essay",
      label: "Bài học sinh · Lòng dũng cảm",
      text: "Hồi lớp bảy, em từng im lặng khi thấy một bạn trong lớp bị trêu. Em sợ. Sợ mình thành trò cười tiếp theo. Tối đó em không ngủ được, cứ nghĩ mãi đến khuôn mặt bạn ấy. Hôm sau, em đến sớm, ngồi cạnh bạn, hỏi: “Cậu có sao không?” Bạn chỉ cười, nhưng em thấy mắt bạn đỏ. Chuyện chẳng có gì to tát. Thế mà em thấy nhẹ cả người. Dũng cảm không phải là hét thật to. Đôi khi, nó chỉ là một câu hỏi nhỏ, nói ra đúng lúc.",
      qa: [
        { q: "Vì sao lúc đầu bạn nhỏ im lặng?", a: "Vì bạn ấy sợ mình sẽ thành “trò cười tiếp theo” nếu lên tiếng.", src: 2 },
        { q: "Bạn nhỏ đã làm gì vào hôm sau?", a: "Bạn đến sớm, ngồi cạnh người bạn bị trêu và hỏi: “Cậu có sao không?”", src: 4 },
        { q: "Dũng cảm được hiểu như thế nào trong bài?", a: "Dũng cảm không phải là hét thật to; đôi khi chỉ là một câu hỏi nhỏ nói ra đúng lúc.", src: 8 },
        { q: "Câu chuyện muốn gửi gắm điều gì?", a: "Câu chuyện cho thấy lòng dũng cảm có thể bắt đầu từ những hành động rất nhỏ, như một lời hỏi thăm đúng lúc.", src: 8 }
      ]
    }
  ],

  /* ---------- Thư viện prompt ---------- */
  prompts: [
    {
      cat: "Đọc hiểu",
      title: "Ba tầng câu hỏi cho một văn bản",
      level: "Lớp 6–9",
      tip: "Yêu cầu AI ghi rõ căn cứ (câu, đoạn) cho mỗi câu trả lời — đây là cách chống bịa tốt nhất.",
      body: "Bạn là giáo viên Ngữ văn THCS giàu kinh nghiệm. Với văn bản sau (lớp {{LỚP}}):\n---\n{{DÁN VĂN BẢN}}\n---\nHãy tạo 9 câu hỏi đọc hiểu chia đều 3 mức: nhận biết, thông hiểu, vận dụng. Với mỗi câu: (1) nêu câu hỏi, (2) đáp án ngắn, (3) chỉ rõ căn cứ là câu/đoạn nào trong văn bản. Không thêm câu hỏi nào ngoài văn bản. Nếu thiếu thông tin, hãy nói rõ thay vì suy đoán."
    },
    {
      cat: "Đọc hiểu",
      title: "Từ khó & chú thích cho học sinh vùng khó",
      level: "Lớp 6–9",
      tip: "Nên duyệt lại: có từ địa phương Nghệ An nào cần thêm?",
      body: "Với đoạn văn sau, hãy chọn tối đa 8 từ/cụm từ có thể gây khó cho học sinh lớp {{LỚP}} ở nông thôn. Với mỗi từ: nghĩa ngắn gọn (dưới 15 chữ), một ví dụ dễ hiểu gắn với đời sống học sinh, và một từ đồng nghĩa gần nhất. Trình bày dạng bảng.\n---\n{{DÁN ĐOẠN VĂN}}"
    },
    {
      cat: "Đọc hiểu",
      title: "So sánh hai nhân vật bằng bảng",
      level: "Lớp 8–9",
      tip: "Bảng so sánh giúp học sinh thấy cấu trúc bài phân tích trước khi viết.",
      body: "Lập bảng so sánh hai nhân vật {{NHÂN VẬT A}} và {{NHÂN VẬT B}} trong tác phẩm {{TÁC PHẨM}} theo các tiêu chí: hoàn cảnh, tính cách, hành động tiêu biểu, tình cảm, nghệ thuật khắc hoạ. Mỗi ô tối đa 25 chữ, kèm 1 chi tiết dẫn chứng ngắn. Sau bảng, nêu 3 câu hỏi giúp học sinh tự rút ra nhận xét."
    },
    {
      cat: "Ra đề",
      title: "Ma trận đề đọc hiểu 40–30–30",
      level: "Lớp 6–9",
      tip: "Đổi tỉ lệ để khớp yêu cầu của tổ chuyên môn.",
      body: "Thiết kế đề đọc hiểu môn Ngữ văn lớp {{LỚP}} từ văn bản sau, theo ma trận: 40% nhận biết, 30% thông hiểu, 30% vận dụng. Tổng 10 điểm. Ghi rõ: câu hỏi, mức độ, điểm, đáp án, hướng dẫn chấm. Không dùng câu hỏi mẹo. Ưu tiên câu hỏi buộc học sinh dẫn chứng từ văn bản.\n---\n{{DÁN VĂN BẢN}}"
    },
    {
      cat: "Ra đề",
      title: "Một đề – ba mức độ",
      level: "Lớp 6–9",
      tip: "Dùng cho lớp có nhiều trình độ; in 3 phiên bản khác nhau.",
      body: "Từ đề bài sau, tạo 3 phiên bản: (A) hỗ trợ — có gợi ý và chia nhỏ yêu cầu; (B) chuẩn — giữ nguyên yêu cầu; (C) thử thách — thêm một yêu cầu mở rộng. Cả 3 bản phải cùng một chuẩn đầu ra, chỉ khác mức hỗ trợ. Trình bày rõ để giáo viên in được.\nĐề bài: {{ĐỀ BÀI}}"
    },
    {
      cat: "Ra đề",
      title: "Đề viết gắn với đời sống địa phương",
      level: "Lớp 6–9",
      tip: "Kiểm chứng chi tiết địa phương trước khi dùng — AI có thể nhầm tên làng, tên nghề.",
      body: "Viết 3 đề bài tập làm văn lớp {{LỚP}} gắn với đời sống ở Nghệ An (làng nghề, sông Lam, chợ quê, lễ hội, người lao động...). Mỗi đề: nêu đề, 3 gợi ý nội dung, 1 tiêu chí đánh giá đặc thù. Tránh đề chung chung kiểu “tả cảnh đẹp quê em”."
    },
    {
      cat: "Chấm – nhận xét",
      title: "Nhận xét theo rubric, không cho điểm",
      level: "Lớp 6–9",
      tip: "Không cho điểm để học sinh tập trung vào việc sửa, không phải con số.",
      body: "Bạn là giáo viên Ngữ văn. Hãy nhận xét bài viết dưới đây theo 4 tiêu chí: nội dung, cấu trúc, diễn đạt, sáng tạo. Với mỗi tiêu chí: (1) mức đạt (Tốt/Khá/Đạt/Cần cố gắng), (2) 1 dẫn chứng nguyên văn từ bài, (3) 1 việc cụ thể để cải thiện. Không viết lại bài. Không cho điểm số. Giọng nhận xét tôn trọng, hướng tới hành động.\n---\n{{DÁN BÀI VIẾT}}"
    },
    {
      cat: "Chấm – nhận xét",
      title: "Ba lỗi diễn đạt + cách sửa",
      level: "Lớp 6–9",
      tip: "Yêu cầu giữ giọng của học sinh — đừng “làm đẹp” bài đến mức mất cá tính.",
      body: "Trong bài viết sau, chỉ ra tối đa 3 lỗi diễn đạt rõ nhất (lặp từ, câu dài, thiếu liên kết...). Với mỗi lỗi: trích câu gốc, giải thích ngắn, gợi ý 2 cách sửa. Giữ nguyên giọng văn và ý của học sinh, không viết lại cả đoạn.\n---\n{{DÁN BÀI VIẾT}}"
    },
    {
      cat: "Chấm – nhận xét",
      title: "Người đọc khó tính phản hồi",
      level: "Lớp 8–9",
      tip: "Dùng sau khi học sinh đã có bản nháp; mục tiêu là tạo “cú huých” để tự sửa.",
      body: "Đóng vai một người đọc khó tính nhưng công bằng. Đọc bài sau và nêu 3 câu hỏi mà người đọc muốn tác giả trả lời (về ý, về dẫn chứng, về cách kết). Không khen xã giao. Không đưa đáp án. Cuối cùng, chỉ ra 1 chỗ bài viết thực sự thuyết phục và lí do.\n---\n{{DÁN BÀI VIẾT}}"
    },
    {
      cat: "Dạy viết",
      title: "Dàn ý – ba phương án cấu trúc",
      level: "Lớp 6–9",
      tip: "Cho học sinh chọn 1 trong 3 — quyền chọn làm tăng trách nhiệm với bài viết.",
      body: "Với đề bài sau, đưa ra 3 phương án dàn ý khác nhau (ví dụ: theo thời gian, theo luận điểm, theo không gian). Mỗi phương án: mở bài (1 câu), 3–4 ý thân bài, kết bài (1 câu). Ghi rõ ưu/nhược của từng phương án cho học sinh lớp {{LỚP}}. Không viết thành bài hoàn chỉnh.\nĐề: {{ĐỀ BÀI}}"
    },
    {
      cat: "Dạy viết",
      title: "Năm cách mở bài, không sáo mòn",
      level: "Lớp 6–9",
      tip: "Chọn 1–2 cách, yêu cầu cả lớp viết trong 5 phút rồi đọc chéo.",
      body: "Viết 5 cách mở bài cho đề sau, mỗi cách một kiểu: (1) vào thẳng vấn đề, (2) bằng một câu hỏi, (3) bằng một chi tiết đời thường, (4) bằng một câu thơ/câu nói, (5) bằng một mâu thuẫn. Mỗi cách dài 2–3 câu, tránh cụm “trong cuộc sống ngày nay” và “ai cũng biết rằng”.\nĐề: {{ĐỀ BÀI}}"
    },
    {
      cat: "Dạy viết",
      title: "Gia sư hỏi ngược (Socratic)",
      level: "Lớp 6–9",
      tip: "Đây là prompt quan trọng nhất để chống “AI viết hộ”.",
      body: "Bạn là gia sư Ngữ văn. Tuyệt đối KHÔNG viết bài hộ. Nhiệm vụ: đặt cho học sinh lớp {{LỚP}} từng câu hỏi ngắn để em tự tìm ý cho đề: {{ĐỀ BÀI}}. Mỗi lần chỉ hỏi 1 câu, chờ học sinh trả lời, khen điểm hợp lí, rồi hỏi tiếp. Sau 5 câu, tóm tắt ý của học sinh thành dàn ý 5 dòng để em tự viết."
    },
    {
      cat: "Phân hoá",
      title: "Ba nhịp: nâng đỡ – chuẩn – thử thách",
      level: "Lớp 6–9",
      tip: "Cùng một chuẩn đầu ra, khác mức hỗ trợ — đừng hạ thấp yêu cầu với nhóm yếu.",
      body: "Từ văn bản/đề bài sau, tạo 3 nhóm nhiệm vụ cho lớp {{LỚP}}: (A) nâng đỡ — chú thích từ khó, chia nhỏ câu hỏi, có ví dụ mẫu; (B) chuẩn — câu hỏi theo 3 mức độ; (C) thử thách — câu hỏi mở, so sánh, phản biện. Cả 3 nhóm cùng hướng tới chuẩn: {{CHUẨN ĐẦU RA}}. Trình bày dạng bảng.\n---\n{{DÁN VĂN BẢN / ĐỀ}}"
    },
    {
      cat: "Phân hoá",
      title: "Hai đường học trong một tiết",
      level: "Lớp 6–9",
      tip: "Ghi rõ “giáo viên làm gì” để không biến tiết học thành giờ làm bài tập.",
      body: "Thiết kế hoạt động 15 phút cho một lớp có cả học sinh chưa đạt và học sinh khá. Đề xuất 2 nhiệm vụ song song trên cùng một văn bản. Mỗi nhiệm vụ: mục tiêu, cách làm, sản phẩm dự kiến, và giáo viên cần hỗ trợ gì. Văn bản: {{TÊN VĂN BẢN}} — lớp {{LỚP}}."
    },
    {
      cat: "Nói – nghe",
      title: "Kịch bản thảo luận nhóm 8 phút",
      level: "Lớp 6–9",
      tip: "Chỉ nên dùng làm bản nháp; thay bằng tình huống thật của lớp bạn.",
      body: "Viết kịch bản thảo luận nhóm 8 phút về chủ đề: {{CHỦ ĐỀ}} (lớp {{LỚP}}). Gồm: 1 câu hỏi mở đầu gây tò mò, 3 câu hỏi gợi mở tăng dần, 1 tình huống tranh luận nhẹ, 1 câu kết để nhóm tự tổng kết. Phân vai rõ: nhóm trưởng, thư kí, người phản biện. Ngôn ngữ phù hợp lứa tuổi."
    },
    {
      cat: "Nói – nghe",
      title: "Bảng tiêu chí đánh giá thuyết trình",
      level: "Lớp 6–9",
      tip: "Cho học sinh tự chấm chéo bằng bảng này trước khi giáo viên chấm.",
      body: "Lập bảng đánh giá bài thuyết trình của học sinh lớp {{LỚP}} với 5 tiêu chí (nội dung, cấu trúc, giọng nói, tương tác, phương tiện), mỗi tiêu chí 4 mức: Tốt – Khá – Đạt – Cần cố gắng. Mô tả ngắn gọn, dễ hiểu để học sinh tự chấm chéo. Thêm 1 dòng “góp ý của người nghe”."
    },
    {
      cat: "Kiểm chứng & an toàn",
      title: "Tự kiểm chứng dẫn chứng trước khi dùng",
      level: "Dùng cho giáo viên",
      tip: "Dán câu trả lời AI vừa đưa vào và bắt AI tự soi lại — luôn kiểm tra bằng SGK.",
      body: "Dưới đây là câu trả lời của một AI về văn học. Hãy: (1) liệt kê mọi dẫn chứng, số liệu, tên tác phẩm, năm sinh; (2) đánh dấu mục nào em KHÔNG chắc chắn; (3) đề xuất cách kiểm chứng từng mục bằng SGK hoặc nguồn chính thống. Không được bịa thêm dẫn chứng.\n---\n{{DÁN CÂU TRẢ LỜI AI}}"
    },
    {
      cat: "Kiểm chứng & an toàn",
      title: "Hướng dẫn học sinh dùng AI minh bạch",
      level: "Dùng cho giáo viên",
      tip: "In thành phiếu dán ở góc học tập; nhắc lại trước mỗi bài viết.",
      body: "Soạn một phiếu ngắn (1 trang A5) cho học sinh lớp {{LỚP}} về việc dùng AI trong bài viết: 3 việc được làm (gợi ý ý tưởng, kiểm tra chính tả, hỏi nghĩa từ), 3 việc không được làm (chép nguyên văn, nhờ viết hộ, bịa dẫn chứng), và mẫu câu ghi nguồn khi có dùng AI. Giọng gần gũi, không răn đe."
    }
  ],

  /* ---------- Thẻ Hán Việt ---------- */
  flashcards: [
    { w: "sơn hà", m: "núi sông — chỉ đất nước, giang sơn", ex: "“Nam quốc sơn hà Nam đế cư” (Sông núi nước Nam)" },
    { w: "thiên thư", m: "sách trời", ex: "“Như hà nghịch lỗ lai xâm phạm” — bản tuyên ngôn từ sách trời" },
    { w: "quốc", m: "nước, đất nước", ex: "quốc gia, quốc gia hưng vong" },
    { w: "gia", m: "nhà, gia đình", ex: "gia đình, gia phong" },
    { w: "nhân", m: "người", ex: "nhân dân, nhân vật" },
    { w: "tâm", m: "lòng, trái tim", ex: "tâm hồn, tâm sự" },
    { w: "thuỷ", m: "nước", ex: "thuỷ triều, thuỷ lợi" },
    { w: "mộc", m: "gỗ, cây", ex: "thảo mộc, mộc bản" },
    { w: "nhật", m: "mặt trời, ngày", ex: "nhật ký, nhật thực" },
    { w: "nguyệt", m: "trăng, tháng", ex: "nguyệt thực, tuần nguyệt" },
    { w: "xuân", m: "mùa xuân", ex: "mùa xuân, thanh xuân" },
    { w: "vân", m: "mây", ex: "phong vân (gió mây), vân vũ" }
  ],

  /* ---------- Gia sư ảo: kịch bản trả lời có kiểm soát ---------- */
  tutor: {
    greet: "Chào em, mình là Gia sư Văn — bản demo dùng trong buổi tập huấn. Mình sẽ hỏi ngược để em tự viết, không viết bài hộ. Em muốn bắt đầu từ đâu?",
    suggestions: [
      "Giúp em tìm ý cho đề: kể lại một trải nghiệm",
      "“Bánh trôi nước” nói về điều gì?",
      "Em bí phần mở bài, gợi ý cho em với",
      "Viết hộ em bài văn này đi"
    ],
    script: [
      {
        match: ["viết hộ", "viết bài", "làm hộ", "giải hộ", "chép"],
        reply: "Mình hiểu là em đang vội. Nhưng nếu mình viết hộ, em sẽ không có gì để mang về nhà cả. Mình giúp theo cách khác nhé: em kể cho mình nghe 2 chi tiết em nhớ nhất, mình sẽ hỏi thêm để em tự viết. Bắt đầu nào: chi tiết thứ nhất là gì?"
      },
      {
        match: ["mở bài", "bí", "không biết viết"],
        reply: "Mở bài hay thường bắt đầu từ một chi tiết nhỏ. Em thử chọn 1 trong 3 hướng: (1) một câu hỏi em từng tự hỏi mình; (2) một hình ảnh em nhìn thấy (mưa, bàn tay, con đường); (3) một câu nói của người thân. Em chọn hướng nào? Mình sẽ hỏi tiếp để em viết 2 câu."
      },
      {
        match: ["dàn ý", "tìm ý", "trải nghiệm", "kể lại"],
        reply: "Với bài kể trải nghiệm, mình hỏi 3 câu nhé. (1) Việc ấy xảy ra khi nào, ở đâu? (2) Lúc khó nhất, em cảm thấy gì — nóng mặt, nghẹn cổ, hay chỉ im lặng? (3) Sau đó em quyết định gì? Trả lời vào giấy 3 dòng, đó chính là khung thân bài của em."
      },
      {
        match: ["bánh trôi", "hồ xuân hương", "thân em"],
        reply: "“Bánh trôi nước” mượn chiếc bánh để nói về người phụ nữ. Em thử tự trả lời: bánh có màu gì, hình gì? Khi luộc thì thế nào? Nếu thay chiếc bánh bằng một người, ba chi tiết ấy nói điều gì về thân phận và phẩm chất của họ? Đừng vội kết luận — tìm 2 từ trong bài làm bằng chứng."
      },
      {
        match: ["so sánh", "giống", "khác"],
        reply: "Muốn so sánh tốt, mình cần 3 cột: tiêu chí — nhân vật A — nhân vật B. Em chọn giúp mình 3 tiêu chí (ví dụ: hoàn cảnh, hành động, tình cảm). Sau đó với mỗi tiêu chí, em tìm 1 chi tiết ở mỗi nhân vật. Mình chờ em điền xong nhé."
      },
      {
        match: ["tóm tắt", "nội dung chính"],
        reply: "Mình không tóm tắt thay em. Nhưng mình có thể giúp em tự tóm tắt: đọc đoạn văn, gạch dưới 3 câu quan trọng nhất, rồi thử viết mỗi câu thành 1 ý ngắn. Em gửi mình 3 ý đó, mình sẽ giúp em kiểm tra ý nào còn thiếu."
      }
    ],
    fallback: "Mình là bản demo nên chỉ trả lời được vài tình huống đã chuẩn bị. Em thử một trong các câu hỏi gợi ý bên dưới, hoặc hỏi mình về: tìm ý, mở bài, “Bánh trôi nước”, cách so sánh nhân vật."
  },

  /* ---------- Thẻ "khoảnh khắc AI" ở trang mở đầu ---------- */
  heroMoments: [
    {
      tag: "Chấm bài · Lớp 8",
      label: "Từ bài viết đến gợi ý sửa",
      lines: [
        { k: "Học sinh viết", v: "Trong cuộc sống, lòng dũng cảm đóng vai trò vô cùng quan trọng. Trước hết, dũng cảm là… Bên cạnh đó…" },
        { k: "AI nhận xét", v: "Có 4 câu mở đầu bằng cụm “trong/bên cạnh/tóm lại” — dấu hiệu văn mẫu. Thử thay bằng một chi tiết em từng chứng kiến." }
      ]
    },
    {
      tag: "Đọc hiểu · Lớp 7",
      label: "Từ một câu thơ đến câu hỏi hay",
      lines: [
        { k: "Câu thơ", v: "Cỏ cây chen đá, lá chen hoa." },
        { k: "AI gợi ý hỏi", v: "Vì sao chỉ một chữ “chen” mà tả được cả sức sống và sự chật chội của Đèo Ngang? Em thử thay bằng từ khác và so sánh." }
      ]
    },
    {
      tag: "Nói – nghe · Lớp 6",
      label: "Từ giọng đọc đến phản hồi",
      lines: [
        { k: "Học sinh đọc", v: "“Thân em vừa trắng lại vừa tròn…” — 91% khớp văn bản." },
        { k: "AI gợi ý", v: "Ngắt nhịp 4/3 tốt. Chú ý câu 3: “Rắn nát / mặc dầu / tay kẻ nặn” — đọc chậm hơn một nhịp." }
      ]
    }
  ],

  /* ---------- Bài mẫu để thử chấm / soi dấu vết ---------- */
  samples: {
    narrativeGood:
      "Chiều hôm ấy, mưa đổ xuống bất chợt. Em đang đứng trước cổng trường, ôm chặt chiếc cặp, nhìn dòng nước tràn qua vỉa hè. Bố em đi làm xa, mẹ bận chăm bà ngoại ốm, nên em đã hứa sẽ tự về nhà. Chiếc xe đạp cũ dựng bên gốc bàng, yên xe ướt sũng. Em chần chừ. Một bạn cùng lớp chạy ngang, cười: “Lên đi, tớ chở!” Em lắc đầu. Không phải em không muốn, mà em sợ mẹ lo. Em quyết định đạp xe về một mình.\n\nCon đường làng sau cơn mưa vắng lặng. Hai bên đường, lúa non nghiêng mình theo gió. Bánh xe lún vào vũng bùn, có lúc em phải xuống dắt bộ. Đến đoạn dốc, em nghe rõ tiếng thở của chính mình. Em chợt nhớ lời ông nội: “Đi chậm mà chắc, cháu ạ.” Em đứng lại, lau mặt, rồi đạp tiếp. Khi về đến đầu ngõ, mùi cơm mới từ bếp bay ra. Mẹ đứng trước hiên, tay cầm chiếc khăn. Mẹ không mắng, chỉ hỏi: “Ướt lắm không con?” Em bật cười, nước mưa chảy xuống môi, mặn.\n\nTối hôm đó, em ngồi bên cửa sổ, nghe mưa rơi trên mái tôn. Em hiểu ra một điều giản dị: tự đi trên con đường của mình, dù chậm, cũng là một cách lớn lên. Chi tiết nhỏ nhất em nhớ không phải cơn mưa, mà là bàn tay mẹ đưa khăn ra, run run.",
    narrativeWeak:
      "Trong cuộc sống mỗi chúng ta ai cũng có những trải nghiệm. Em cũng có một trải nghiệm. Đó là một lần em đi học về. Hôm đó trời mưa rất to. Em không mang áo mưa. Em đã rất lo lắng. Em chạy thật nhanh về nhà. Về đến nhà em thấy mẹ đang lo lắng cho em. Em rất cảm động. Qua câu chuyện này em rút ra bài học là phải biết tự lập và cố gắng trong cuộc sống. Em sẽ cố gắng hơn nữa.",
    argumentAI:
      "Trong cuộc sống, lòng dũng cảm đóng vai trò vô cùng quan trọng đối với mỗi con người, đặc biệt là thế hệ trẻ. Trước hết, dũng cảm là việc dám đối mặt với khó khăn và thử thách để vươn tới những điều tốt đẹp hơn. Bên cạnh đó, lòng dũng cảm còn được thể hiện qua những hành động nhỏ bé nhưng đầy ý nghĩa trong cuộc sống hằng ngày.\n\nHơn nữa, khi có lòng dũng cảm, con người sẽ có thêm động lực để theo đuổi ước mơ và hoàn thiện bản thân. Không thể phủ nhận rằng, dũng cảm giúp chúng ta vượt qua nỗi sợ hãi và trở nên mạnh mẽ hơn. Tuy nhiên, chúng ta cũng cần phân biệt giữa dũng cảm và liều lĩnh.\n\nTóm lại, lòng dũng cảm là một phẩm chất quý báu mà mỗi người cần rèn luyện.",
    argumentHS:
      "Hồi lớp bảy, em từng im lặng khi thấy một bạn trong lớp bị trêu. Em sợ. Sợ mình thành trò cười tiếp theo. Tối đó em không ngủ được, cứ nghĩ mãi đến khuôn mặt bạn ấy. Hôm sau, em đến sớm, ngồi cạnh bạn, hỏi: “Cậu có sao không?” Bạn chỉ cười, nhưng em thấy mắt bạn đỏ. Chuyện chẳng có gì to tát. Thế mà em thấy nhẹ cả người. Dũng cảm không phải là hét thật to. Đôi khi, nó chỉ là một câu hỏi nhỏ, nói ra đúng lúc."
  }
};
