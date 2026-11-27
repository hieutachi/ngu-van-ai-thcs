/* =========================================================================
   NGỮ VĂN SỐ · THCS — sáu phòng lab
   01 dàn ý · 02 chấm nháp · 03 nghe–đọc · 04 ba nhịp · 05 hỏi đáp · 06 soi AI
   ========================================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const D = window.NVData || {};
  const A = window.NVAlgo || {};
  const UI = window.NVUI || {};
  const AI = window.NVAI;
  const esc = UI.esc || ((s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  const toast = UI.toast || function () {};
  const norm = (s) => (A.norm ? A.norm(s) : String(s || "").toLowerCase().trim());

  const RUBRIC_LABEL = { narrative: "Tự sự", expressive: "Biểu cảm", argument: "Nghị luận" };

  function aiBadge() { return '<span class="badge blue">AI thật</span>'; }

  async function runAI(btn, outEl, prompt, render) {
    if (!AI || !AI.isOn()) { toast("Chưa kết nối AI thật. Mở mục lục → “Kết nối AI thật”."); return; }
    const old = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Đang gọi AI…";
    outEl.innerHTML = '<div class="out-empty">Đang gọi AI thật… việc này có thể mất 10–30 giây.</div>';
    try {
      const text = await AI.complete(prompt, {
        system: "Bạn là trợ lý cho giáo viên Ngữ văn THCS ở Việt Nam. Trả lời bằng tiếng Việt, ngắn gọn, trung thực. Không bịa dẫn chứng; nếu không chắc, nói rõ là không chắc.",
        temperature: 0.5,
        maxTokens: 900
      });
      render(text);
    } catch (e) {
      outEl.innerHTML =
        '<div class="result"><div class="result-head"><h4>Không gọi được AI thật</h4><span class="badge warm">lỗi</span></div>' +
        '<p class="ai-text">' + esc(e && e.message ? e.message : String(e)) + '</p>' +
        '<p class="result-note">Kiểm tra địa chỉ API, mô hình và khóa ở mục “Kết nối AI thật”. Các nút thuật toán / soạn sẵn vẫn chạy bình thường.</p></div>';
    } finally {
      btn.disabled = false;
      btn.textContent = old;
    }
  }

  function aiResult(title, text, note) {
    return '<div class="result"><div class="result-head"><h4>' + esc(title) + '</h4><div class="result-tags">' + aiBadge() + '</div></div>' +
      '<div class="ai-text">' + esc(text) + '</div>' +
      '<p class="result-note">' + (note || "Nội dung do mô hình sinh ra. Hãy đọc lại, đối chiếu SGK và sửa trước khi dùng với học sinh.") + '</p></div>';
  }

  /* =====================================================================
     01 · DÀN Ý
     ===================================================================== */
  const outlineState = { active: "" };

  function outlinePrompt(grade, type, text) {
    return "Bạn là giáo viên Ngữ văn THCS giàu kinh nghiệm. Hãy lập dàn ý chi tiết cho đề sau:\n" +
      "- Khối lớp: " + grade + "\n- Kiểu bài: " + type + "\n- Đề bài: " + text + "\n\n" +
      "Yêu cầu:\n" +
      "1. Mở bài: nêu 2 cách mở khác nhau (mỗi cách 1–2 câu), không viết cả bài.\n" +
      "2. Thân bài: 4–5 ý lớn, mỗi ý có 2 gợi ý nội dung cụ thể, bám sát đề.\n" +
      "3. Kết bài: 2 cách kết (1 cách khép lại, 1 cách mở rộng).\n" +
      "4. Nêu 3 câu hỏi để học sinh tự trả lời trước khi viết.\n" +
      "5. Ngắn gọn, tiếng Việt trong sáng, phù hợp lứa tuổi. Không viết thành bài văn hoàn chỉnh, không bịa dẫn chứng.";
  }

  function genericOutline(type, text) {
    const maps = {
      "Tự sự": {
        body: [
          { t: "Bối cảnh", d: ["Thời gian, không gian, người liên quan — chọn chi tiết gợi cảm giác.", "Điều gì khiến câu chuyện bắt đầu?"] },
          { t: "Diễn biến", d: ["Sự việc nối tiếp nhau; có một khó khăn hoặc bước ngoặt.", "Quay chậm 1 chi tiết: ánh mắt, bàn tay, tiếng nói…"] },
          { t: "Cao trào", d: ["Khoảnh khắc căng nhất: em do dự, sợ, hoặc quyết định.", "Em đã chọn làm gì? Vì sao?"] },
          { t: "Kết quả & bài học", d: ["Mọi việc kết thúc thế nào; cảm xúc lúc ấy.", "Em hiểu thêm điều gì về mình hoặc về người khác?"] }
        ],
        ask: ["Chi tiết nào em nhớ nhất? Vì sao?", "Nếu kể cho bạn chưa từng nghe, em bắt đầu từ đâu?", "Sự việc nào có thể bỏ mà câu chuyện vẫn hay?"]
      },
      "Biểu cảm": {
        body: [
          { t: "Ấn tượng ban đầu", d: ["Đối tượng (người, vật, cảnh) hiện lên thế nào?", "Chi tiết nào chạm vào em trước tiên?"] },
          { t: "Những chi tiết gợi cảm xúc", d: ["Chọn 3 chi tiết cụ thể; tả bằng giác quan.", "Mỗi chi tiết gắn với một kỉ niệm hoặc suy nghĩ."] },
          { t: "Liên tưởng, suy ngẫm", d: ["Từ chi tiết ấy, em nghĩ tới điều gì lớn hơn?", "Có khi nào em thấy mình trong đó?"] },
          { t: "Tình cảm & mong muốn", d: ["Em muốn giữ, muốn nói, muốn thay đổi điều gì?", "Kết bằng một hình ảnh, tránh câu kết sáo."] }
        ],
        ask: ["Chi tiết nào làm em xúc động nhất?", "Cảm xúc ấy thay đổi thế nào trong bài?", "Câu nào là lời em thật sự muốn nói?"]
      },
      "Thuyết minh": {
        body: [
          { t: "Khái quát", d: ["Đối tượng là gì; có từ bao giờ, ở đâu?", "Vì sao đối tượng ấy gần gũi với người Việt?"] },
          { t: "Cấu tạo / đặc điểm", d: ["Nguyên liệu, bộ phận, kích thước — số liệu cụ thể.", "Đặc điểm nào làm nó khác vật cùng loại?"] },
          { t: "Cách làm / cách dùng", d: ["Các bước theo thứ tự; dùng từ chỉ trình tự.", "Một lưu ý khi sử dụng hoặc bảo quản."] },
          { t: "Giá trị & bảo tồn", d: ["Giá trị vật chất, văn hoá, kỉ niệm.", "Điều gì đe doạ và cần làm gì để giữ?"] }
        ],
        ask: ["Số liệu nào em cần kiểm chứng lại?", "Chi tiết nào dễ làm người đọc hiểu nhầm?", "Nếu chỉ được giữ 3 câu, em giữ câu nào?"]
      },
      "Nghị luận xã hội": {
        body: [
          { t: "Giải thích", d: ["Vấn đề nghĩa là gì? Nêu cách hiểu ngắn gọn.", "Vì sao vấn đề đáng bàn ở lứa tuổi em?"] },
          { t: "Bàn luận", d: ["Biểu hiện cụ thể trong đời sống; mặt đúng, mặt chưa đúng.", "Dẫn chứng: một sự việc, một câu nói, một số liệu em kiểm chứng được."] },
          { t: "Phản biện", d: ["Ý kiến trái chiều là gì? Trả lời thuyết phục.", "Giới hạn của vấn đề: khi nào không nên áp dụng?"] },
          { t: "Bài học & hành động", d: ["Việc làm cụ thể của bản thân, của tập thể.", "Kết bằng một câu ngắn, tránh khẩu hiệu."] }
        ],
        ask: ["Dẫn chứng của em lấy từ đâu, kiểm chứng được không?", "Ý kiến trái chiều mạnh nhất là gì?", "Việc làm nào em có thể bắt đầu từ tuần này?"]
      },
      "Nghị luận văn học": {
        body: [
          { t: "Giới thiệu", d: ["Tác giả, tác phẩm, nhân vật / vấn đề cần phân tích.", "Nêu ý kiến khái quát của em (luận điểm chính)."] },
          { t: "Phân tích chi tiết", d: ["Chọn 2–3 chi tiết tiêu biểu; trích ngắn và phân tích.", "Từ chi tiết → phẩm chất, số phận, tư tưởng."] },
          { t: "Nghệ thuật", d: ["Cách kể, ngôn ngữ, hình ảnh, giọng điệu.", "Nghệ thuật ấy góp phần thể hiện điều gì?"] },
          { t: "Đánh giá & liên hệ", d: ["Ý nghĩa với người đọc hôm nay.", "Liên hệ một trải nghiệm hoặc tác phẩm khác."] }
        ],
        ask: ["Chi tiết nào là quan trọng nhất? Vì sao?", "Nếu bỏ chi tiết ấy, tác phẩm mất gì?", "Em có đồng ý với cách hiểu phổ biến không?"]
      }
    };
    const m = maps[type] || maps["Tự sự"];
    return {
      generic: true,
      grade: "",
      type: type,
      label: "Khung chung cho đề em nhập",
      prompt: text,
      time: "45 phút",
      demand: "Bám sát yêu cầu của đề; chọn chi tiết tiêu biểu; thể hiện được suy nghĩ của người viết.",
      intro: {
        a: "Mở bằng một chi tiết cụ thể: một âm thanh, một bàn tay, một câu nói — rồi dẫn vào đề.",
        b: "Mở bằng một câu hỏi hoặc một nhận định ngắn khiến người đọc muốn đọc tiếp."
      },
      body: m.body,
      end: {
        a: "Kết bằng một câu ngắn khép lại đúng trọng tâm, không lặp lại mở bài.",
        b: "Kết bằng một liên tưởng mở ra suy nghĩ mới cho người đọc."
      },
      ask: m.ask,
      warn: "Đây là khung chung, không thay thế việc đọc kĩ đề. Hãy chọn 3 ý phù hợp nhất với đề của em và bỏ phần thừa."
    };
  }

  function renderOutline(o, specific) {
    const body = (o.body || []).map((b) =>
      '<li><b>' + esc(b.t) + '.</b> ' + (b.d || []).map(esc).join(' <span style="color:var(--line-2)">·</span> ') + '</li>'
    ).join("");
    const tags =
      (specific ? '<span class="badge gold">soạn sẵn</span>' : '<span class="badge">khung chung</span>') +
      (o.grade ? '<span class="badge">' + esc(o.grade) + '</span>' : '') +
      '<span class="badge">' + esc(o.type) + '</span>' +
      (o.time ? '<span class="badge">' + esc(o.time) + '</span>' : "");

    return '<div class="result">' +
      '<div class="result-head"><h4>Dàn ý: ' + esc(o.label || o.prompt || "đề của em") + '</h4><div class="result-tags">' + tags + '</div></div>' +
      (o.prompt ? '<p class="result-note" style="background:transparent;color:var(--ink-2);padding:0 0 10px"><b>Đề:</b> ' + esc(o.prompt) + '</p>' : "") +
      '<div class="outline-part"><h5>Mở bài — chọn 1 trong 2</h5><div class="outline-alt">' +
        '<span><b>Cách 1</b>' + esc(o.intro.a) + '</span>' +
        '<span><b>Cách 2</b>' + esc(o.intro.b) + '</span>' +
      '</div></div>' +
      '<div class="outline-part"><h5>Thân bài — ' + (o.body || []).length + ' ý lớn</h5><ol class="outline-list">' + body + '</ol></div>' +
      '<div class="outline-part"><h5>Kết bài — chọn 1 trong 2</h5><div class="outline-alt">' +
        '<span><b>Cách 1</b>' + esc(o.end.a) + '</span>' +
        '<span><b>Cách 2</b>' + esc(o.end.b) + '</span>' +
      '</div></div>' +
      '<div class="outline-part"><h5>Câu hỏi để em tự viết</h5><ul class="ask-list">' +
        (o.ask || []).map((q) => '<li>' + esc(q) + '</li>').join("") +
      '</ul></div>' +
      (o.warn ? '<p class="result-note"><b>Lưu ý:</b> ' + esc(o.warn) + '</p>' : "") +
      (o.demand ? '<p class="method" style="border:0;padding-top:6px">Yêu cầu cần đạt: ' + esc(o.demand) + '</p>' : "") +
      '</div>';
  }

  function initOutline() {
    const presets = $("#olPresets");
    const gradeSel = $("#olGrade");
    const typeSel = $("#olType");
    const text = $("#olPrompt");
    const out = $("#olResult");

    (D.outlines || []).forEach((o) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.id = o.id;
      b.textContent = o.grade + " · " + o.label;
      presets.appendChild(b);
    });

    function activate(o) {
      outlineState.active = o.id;
      gradeSel.value = o.grade;
      typeSel.value = o.type;
      text.value = o.prompt;
      $$("#olPresets .chip").forEach((c) => c.classList.toggle("on", c.dataset.id === o.id));
    }

    presets.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      const o = (D.outlines || []).find((x) => x.id === b.dataset.id);
      if (!o) return;
      activate(o);
      out.innerHTML = renderOutline(o, true);
    });

    function choose() {
      const grade = gradeSel.value;
      const type = typeSel.value;
      const body = text.value.trim();
      if (!body) { toast("Hãy nhập đề bài trước khi dựng dàn ý."); return; }
      const all = D.outlines || [];
      const byPrompt = all.find((o) => norm(o.prompt) === norm(body));
      const bySelect = all.find((o) => o.grade === grade && o.type === type);
      if (byPrompt) {
        activate(byPrompt);
        out.innerHTML = renderOutline(byPrompt, true);
        return;
      }
      if (bySelect && norm(bySelect.prompt) === norm(body)) {
        activate(bySelect);
        out.innerHTML = renderOutline(bySelect, true);
        return;
      }
      const g = genericOutline(type, body);
      g.grade = grade;
      let html = renderOutline(g, false);
      const sugg = all.filter((o) => o.type === type);
      if (sugg.length) {
        const extra = '<p class="result-note" style="margin-top:10px"><b>Đề chưa có trong thư viện.</b> Đây là khung chung. Muốn dàn ý bám đề hơn, hãy dùng nút “Sao chép prompt cho AI thật” — hoặc chọn một đề mẫu cùng kiểu: ' +
          sugg.map((o) => "“" + esc(o.label) + "” (" + esc(o.grade) + ")").join(", ") + '.</p>';
        const cut = html.lastIndexOf("</div>");
        html = html.slice(0, cut) + extra + html.slice(cut);
      }
      $$("#olPresets .chip").forEach((c) => c.classList.remove("on"));
      outlineState.active = "";
      out.innerHTML = html;
    }

    $("#olRun").addEventListener("click", choose);

    $("#olCopy").addEventListener("click", () => {
      const body = text.value.trim();
      if (!body) { toast("Chưa có đề bài để tạo prompt."); return; }
      UI.copy && UI.copy(outlinePrompt(gradeSel.value, typeSel.value, body));
    });

    const llm = $("#olLLM");
    if (llm) llm.addEventListener("click", () => {
      const body = text.value.trim();
      if (!body) { toast("Hãy nhập đề bài trước."); return; }
      runAI(llm, out, outlinePrompt(gradeSel.value, typeSel.value, body), (t) =>
        (out.innerHTML = aiResult("Dàn ý do AI thật tạo", t, "AI có thể bỏ sót yêu cầu của đề hoặc gợi ý quá chung. Hãy đối chiếu với yêu cầu cần đạt và chỉnh lại trước khi phát cho học sinh.")));
    });
  }

  /* =====================================================================
     02 · CHẤM NHÁP
     ===================================================================== */
  function renderScore(r) {
    const crit = r.criteria.map((c) =>
      '<div class="crit-card"><div class="c-k">' + esc(c.key) + ' (tối đa ' + c.max + ')</div>' +
      '<div class="c-s">' + c.score + '<small>/' + c.max + '</small></div>' +
      '<span class="c-l l' + c.code + '">' + esc(c.level) + '</span>' +
      '<div class="meter"><i style="width:' + Math.round(c.x * 100) + '%"></i></div></div>'
    ).join("");
    const st = r.stats;
    const stats = [
      ["Tiếng", st.syllables], ["Câu", st.sentences], ["Đoạn", st.paragraphs],
      ["TB tiếng/câu", st.meanLen], ["Câu dưới 8 tiếng", st.choppy + "%"],
      ["Từ nối", st.connectives], ["Trích dẫn", st.quotes],
      ["Lặp nhiều", st.repeated && st.repeated[0] ? "“" + st.repeated[0].w + "” ×" + st.repeated[0].n : "—"]
    ].map(([k, v]) => '<div class="stat-cell"><b>' + esc(v) + '</b><span>' + esc(k) + '</span></div>').join("");

    return '<div class="result">' +
      '<div class="result-head"><h4>Kết quả chấm tham khảo</h4><div class="result-tags"><span class="badge">thuật toán</span><span class="badge">' + esc(RUBRIC_LABEL[r.rubric] || r.rubric) + '</span><span class="badge gold">' + r.total + '/10</span></div></div>' +
      '<div class="score-grid">' + crit + '</div>' +
      '<div class="total-line"><span class="t-n">' + r.total + '</span><span class="t-k">điểm tham khảo / 10 · giáo viên quyết định</span></div>' +
      '<div class="outline-part" style="margin-top:14px"><h5>AI đã đếm gì</h5><div class="stats-grid">' + stats + '</div></div>' +
      '<div class="two-lists"><div><h5 class="good-h">Điểm mạnh</h5><ul>' + r.strengths.map((s) => "<li>" + esc(s) + "</li>").join("") + '</ul></div>' +
        '<div><h5 class="fix-h">Ba việc nên sửa</h5><ul>' + r.fixes.map((s) => "<li>" + esc(s) + "</li>").join("") + '</ul></div></div>' +
      '<div class="comment-box"><div class="cb-k">Nhận xét mẫu để thầy cô biên tập</div><p>' + esc(r.comment) + '</p></div>' +
      '<p class="caveat">Máy chỉ đếm từ, câu, từ nối — không hiểu được điều em muốn nói. Đây là gợi ý để giáo viên đọc nhanh hơn, không phải điểm chính thức.</p>' +
      '</div>';
  }

  function scorePrompt(rubric, text) {
    return "Bạn là giáo viên Ngữ văn THCS đang chấm nháp. Kiểu bài: " + (RUBRIC_LABEL[rubric] || rubric) + ".\n\n" +
      "Thang điểm: Nội dung 4 điểm, Cấu trúc 3 điểm, Diễn đạt 2 điểm, Sáng tạo 1 điểm; mỗi tiêu chí xếp mức Tốt / Khá / Đạt / Cần cố gắng.\n\n" +
      "Bài của học sinh:\n---\n" + text + "\n---\n\n" +
      "Hãy trả lời bằng tiếng Việt:\n" +
      "1. Với mỗi tiêu chí: mức đánh giá + 1 dẫn chứng nguyên văn ngắn (không quá 12 chữ).\n" +
      "2. Ba việc sửa cụ thể, ưu tiên việc học sinh làm được ngay.\n" +
      "3. Một nhận xét khích lệ, 3–4 câu, giọng thầy cô thân mật.\n" +
      "Không viết lại bài, không bịa chi tiết không có trong bài. Nếu bài quá ngắn hoặc lạc đề, nói rõ.";
  }

  function initScore() {
    const text = $("#scText");
    const rubric = $("#scRubric");
    const out = $("#scResult");

    $("#scSampleGood").addEventListener("click", () => {
      text.value = D.samples.narrativeGood;
      rubric.value = "narrative";
      toast("Đã nạp bài khá. Bấm “Chấm nháp” để xem kết quả.");
    });
    $("#scSampleWeak").addEventListener("click", () => {
      text.value = D.samples.narrativeWeak;
      rubric.value = "narrative";
      toast("Đã nạp bài yếu. Bấm “Chấm nháp” để so sánh.");
    });

    $("#scRun").addEventListener("click", () => {
      const body = text.value.trim();
      if (A.countSyllables(body) < 40) { toast("Bài quá ngắn (dưới 40 tiếng) — chưa đủ để chấm tham khảo."); return; }
      out.innerHTML = renderScore(A.scoreEssay(body, rubric.value));
    });

    const llm = $("#scLLM");
    if (llm) llm.addEventListener("click", () => {
      const body = text.value.trim();
      if (A.countSyllables(body) < 40) { toast("Bài quá ngắn để nhận xét."); return; }
      runAI(llm, out, scorePrompt(rubric.value, body), (t) =>
        (out.innerHTML = aiResult("Nhận xét do AI thật tạo", t, "So sánh với phần chấm của thuật toán. Giáo viên vẫn là người quyết định điểm và chịu trách nhiệm về nhận xét cuối cùng.")));
    });
  }

  /* =====================================================================
     03 · NGHE – ĐỌC
     ===================================================================== */
  const readState = { idx: 0, recog: null, listening: false, transcript: "" };

  function currentPoem() { return (D.poems || [])[readState.idx]; }

  function renderPoem() {
    const p = currentPoem();
    if (!p) return;
    $("#rdText").innerHTML =
      '<span class="poem-title">' + esc(p.title) + '</span>' +
      '<span class="poem-author">' + esc(p.author) + " · " + esc(p.grade) + '</span>' +
      p.lines.map(esc).join('<br>');
    $("#rdHint").textContent = p.hint || "";
  }

  function resetRead() {
    $("#rdResult").innerHTML = '<div class="out-empty">Kết quả đọc lại sẽ hiện ở đây, kèm những từ chưa khớp.</div>';
  }

  function renderReading(res, poemTitle) {
    const marks = res.marks || [];
    const ok = marks.filter((m) => m.ok).length;
    const low = res.accuracy < 70;
    const verdict = res.accuracy >= 90 ? "Rất tốt — nhịp đọc và từ ngữ gần như khớp hoàn toàn."
      : res.accuracy >= 70 ? "Khá tốt — còn vài từ cần đọc chậm và rõ hơn."
      : res.accuracy >= 40 ? "Cần đọc chậm lại — hãy nghe mẫu một lần nữa rồi thử lại."
      : "Chưa khớp nhiều. Hãy nghe mẫu câu đầu, đọc theo từng câu ngắn.";
    const firstBad = marks.find((m) => !m.ok);
    const support = firstBad
      ? 'Gợi ý: chú ý từ <b>“' + esc(firstBad.w) + '”</b> — đọc chậm, tròn vành. Có thể bấm “Nghe đọc mẫu” rồi đọc theo.'
      : "Không có từ nào bị lệch. Thử tăng tốc độ đọc mẫu lên 1.0× để luyện nhịp nhanh hơn.";

    return '<div class="result">' +
      '<div class="result-head"><h4>Kết quả đọc lại · ' + esc(poemTitle) + '</h4><div class="result-tags"><span class="badge">trình duyệt</span><span class="badge">' + res.accuracy + '% khớp</span></div></div>' +
      '<div class="read-summary"><span class="big-pct' + (low ? " low" : "") + '">' + res.accuracy + '%</span>' +
        '<span class="read-verdict">' + verdict + '<br>Đọc đúng ' + ok + '/' + marks.length + ' từ.</span></div>' +
      '<div class="read-marks">' + marks.map((m) => m.ok ? esc(m.w) : '<span class="tok bad">' + esc(m.w) + '</span>').join(" ") + '</div>' +
      '<p class="heard">Máy nghe được: “' + esc(readState.transcript || "—") + '”</p>' +
      '<p class="support-note">' + support + '</p>' +
      '<p class="caveat">Nhận dạng giọng nói có thể nghe nhầm từ đồng âm hoặc bỏ sót từ. Hãy dùng kết quả như một trò chơi luyện nhịp, không phải điểm đánh giá.</p>' +
      '</div>';
  }

  function speakPoem() {
    if (!("speechSynthesis" in window)) {
      $("#rdStatus").textContent = "Trình duyệt này không hỗ trợ đọc thành tiếng. Hãy dùng Chrome, Edge hoặc Safari.";
      return;
    }
    const p = currentPoem();
    if (!p) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(p.title + ". " + p.lines.join(" "));
    u.lang = "vi-VN";
    u.rate = parseFloat($("#rdRate").value) || 0.9;
    u.pitch = 1;
    const voices = window.speechSynthesis.getVoices() || [];
    const vi = voices.find((v) => /^vi([-_]|$)/i.test(v.lang)) || voices.find((v) => /vietnam/i.test(v.name));
    if (vi) u.voice = vi;
    $("#rdStatus").textContent = "Đang đọc mẫu… (" + u.rate.toFixed(2) + "×). Hãy nghe nhịp ngắt trước khi đọc lại.";
    u.onend = () => { $("#rdStatus").textContent = "Đọc mẫu xong. Bấm “Đọc lại” để thu giọng của em."; };
    u.onerror = (e) => { if (e.error !== "canceled") $("#rdStatus").textContent = "Không đọc được bài này. Thử lại hoặc đổi trình duyệt."; };
    window.speechSynthesis.speak(u);
  }

  function stopAll() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (readState.recog && readState.listening) {
      try { readState.recog.stop(); } catch (e) { /* noop */ }
    }
    readState.listening = false;
    $("#rdListen").textContent = "Đọc lại (bật micro)";
    $("#rdStatus").textContent = "Đã dừng.";
  }

  function startListening() {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      $("#rdStatus").textContent = "Trình duyệt này không hỗ trợ nhận giọng nói. Hãy dùng Chrome/Edge trên máy tính, hoặc chỉ dùng nút “Nghe đọc mẫu”.";
      toast("Trình duyệt chưa hỗ trợ micro. Thầy cô có thể dùng Chrome hoặc Edge.");
      return;
    }
    if (readState.listening) {
      try { readState.recog.stop(); } catch (e) { /* noop */ }
      readState.listening = false;
      $("#rdListen").textContent = "Đọc lại (bật micro)";
      return;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const p = currentPoem();
    const target = p.lines.join(" ");
    readState.transcript = "";
    readState.error = false;

    const rec = readState.recog || new Rec();
    readState.recog = rec;
    rec.lang = "vi-VN";
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      readState.listening = true;
      $("#rdListen").textContent = "Dừng nghe";
      $("#rdStatus").textContent = "Đang nghe… em hãy đọc to, rõ, chậm.";
      $("#rdResult").innerHTML = '<div class="out-empty">Đang nghe giọng đọc…</div>';
    };
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) readState.transcript += " " + r[0].transcript;
        else interim += " " + r[0].transcript;
      }
      const live = (readState.transcript + " " + interim).replace(/\s+/g, " ").trim();
      $("#rdStatus").textContent = "Đang nghe" + (live ? ": “" + live.slice(-90) + "”" : "…");
    };
    rec.onerror = (e) => {
      readState.listening = false;
      readState.error = true;
      $("#rdListen").textContent = "Đọc lại (bật micro)";
      if (e.error === "aborted") return;
      const map = {
        "not-allowed": "Micro bị chặn. Hãy cho phép micro cho trang này (cần https hoặc localhost).",
        "service-not-allowed": "Trình duyệt chặn dịch vụ nhận giọng nói. Thử Chrome/Edge.",
        "no-speech": "Chưa nghe thấy giọng. Hãy đọc to hơn và thử lại.",
        "audio-capture": "Không tìm thấy micro. Kiểm tra thiết bị.",
        "network": "Cần mạng để nhận dạng giọng nói (dịch vụ của trình duyệt)."
      };
      $("#rdStatus").textContent = map[e.error] || ("Lỗi micro: " + e.error);
    };
    rec.onend = () => {
      readState.listening = false;
      $("#rdListen").textContent = "Đọc lại (bật micro)";
      if (readState.error) return;
      const spoken = readState.transcript.replace(/\s+/g, " ").trim();
      if (!spoken) {
        $("#rdStatus").textContent = "Chưa nghe được nội dung. Thử lại và đọc to hơn.";
        return;
      }
      const res = A.compareReading(target, spoken);
      $("#rdResult").innerHTML = renderReading(res, p.title);
      $("#rdStatus").textContent = "Đã chấm xong. Đọc lại lần nữa để so sánh.";
    };

    try { rec.start(); }
    catch (e) {
      $("#rdStatus").textContent = "Không bật được micro. Hãy thử lại hoặc dùng Chrome/Edge.";
    }
  }

  function initRead() {
    const sel = $("#rdPoem");
    (D.poems || []).forEach((p, i) => {
      const o = document.createElement("option");
      o.value = String(i);
      o.textContent = p.title + " — " + p.author;
      sel.appendChild(o);
    });
    renderPoem();

    sel.addEventListener("change", () => {
      readState.idx = parseInt(sel.value, 10) || 0;
      renderPoem();
      resetRead();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      $("#rdStatus").textContent = "Đổi bài đọc. Nghe mẫu rồi đọc lại.";
    });

    $("#rdRate").addEventListener("input", (e) => {
      $("#rdRateVal").textContent = parseFloat(e.target.value).toFixed(2) + "×";
    });
    $("#rdPlay").addEventListener("click", speakPoem);
    $("#rdStop").addEventListener("click", stopAll);
    $("#rdListen").addEventListener("click", startListening);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }

  /* =====================================================================
     04 · BA NHỊP
     ===================================================================== */
  const tierState = { idx: 0 };

  function renderTier() {
    const t = (D.tiers || [])[tierState.idx];
    const out = $("#trResult");
    if (!t) { out.innerHTML = '<div class="out-empty">Chưa có ngữ liệu.</div>'; return; }
    const cols = [
      { key: "support", k: "Nâng đỡ", h: "Thêm bước đệm", cls: "support" },
      { key: "core", k: "Chuẩn", h: "Đúng yêu cầu", cls: "core" },
      { key: "challenge", k: "Thử thách", h: "Mở rộng", cls: "challenge" }
    ];
    const html = cols.map((c) => {
      const lv = t.levels[c.key];
      if (!lv) return "";
      return '<div class="tier-col ' + c.cls + '"><div class="tier-head"><div class="th-k">' + c.k + '</div><h5>' + c.h + '</h5></div>' +
        '<p class="tier-intro">' + esc(lv.intro) + '</p>' +
        '<div class="tier-items">' + (lv.items || []).map((it) =>
          '<div class="tier-item"><b>' + esc(it.label) + '</b><p>' + esc(it.text) + '</p></div>'
        ).join("") + '</div></div>';
    }).join("");

    out.innerHTML = '<div class="result">' +
      '<div class="result-head"><h4>Ba nhịp cho: ' + esc(t.label) + '</h4><div class="result-tags"><span class="badge gold">soạn sẵn</span><span class="badge">cùng chuẩn đầu ra</span></div></div>' +
      '<div class="tier-grid">' + html + '</div>' +
      '<p class="result-note"><b>Nguyên tắc:</b> nhóm “nâng đỡ” không bị hạ chuẩn. Cả ba nhóm cùng đọc văn bản và trả lời câu hỏi cốt lõi; chỉ khác mức chia nhỏ và chú thích.</p>' +
      '</div>';
  }

  function selectTier(i, rerender) {
    tierState.idx = i;
    const t = D.tiers[i];
    $("#trText").textContent = t.text;
    $$("#trPresets .chip").forEach((c, k) => c.classList.toggle("on", k === i));
    if (rerender) renderTier();
  }

  function initTier() {
    const presets = $("#trPresets");
    (D.tiers || []).forEach((t, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = t.label;
      b.addEventListener("click", () => selectTier(i, true));
      presets.appendChild(b);
    });
    $("#trRun").addEventListener("click", renderTier);
    if ((D.tiers || []).length) {
      selectTier(0, false);
      renderTier();
    }
  }

  /* =====================================================================
     05 · HỎI ĐÁP TRÊN VĂN BẢN
     ===================================================================== */
  const ragState = { idx: 0 };

  function highlight(sentence, question) {
    const qs = new Set((A.tokens ? A.tokens(question) : []).filter((t) => t.length >= 3));
    return String(sentence).split(/(\s+)/).map((part) => {
      if (!part || /^\s+$/.test(part)) return part;
      const key = (A.stripDiacritics ? A.stripDiacritics(part.toLowerCase()) : part.toLowerCase()).replace(/[^a-z0-9]/g, "");
      return qs.has(key) ? "<mark>" + esc(part) + "</mark>" : esc(part);
    }).join("");
  }

  function findCanned(qa, q) {
    const nq = norm(q);
    if (!nq) return null;
    return (qa || []).find((item) => {
      const n = norm(item.q);
      return n === nq || (n.length > 12 && nq.length > 12 && (n.indexOf(nq) >= 0 || nq.indexOf(n) >= 0));
    }) || null;
  }

  function renderRag(opts) {
    const { q, canned, sources, mode } = opts;
    const answer = canned
      ? canned.a
      : sources.length
        ? "Theo văn bản: “" + sources[0] + "”" + (sources[1] ? " Ngoài ra: “" + sources[1] + "”" : "")
        : "";
    const body = sources.length
      ? '<div class="rag-src"><div class="rs-k">Câu nguồn trong văn bản (tô sáng từ khoá)</div>' +
        sources.map((s) => '<blockquote>' + highlight(s, q) + '</blockquote>').join("") + '</div>'
      : '<p class="rag-none">Văn bản không có câu nào chứa từ khoá của câu hỏi. Hãy hỏi bằng từ có trong bài, hoặc kiểm tra xem câu trả lời có thật sự nằm trong văn bản không.</p>';

    return '<div class="result">' +
      '<div class="result-head"><h4>Câu hỏi: ' + esc(q) + '</h4><div class="result-tags">' +
        (canned ? '<span class="badge gold">soạn sẵn</span>' : '<span class="badge">thuật toán</span>') +
        '<span class="badge">' + (mode || "từ văn bản") + '</span></div></div>' +
      (answer
        ? '<div class="rag-answer"><div class="ra-k">Câu trả lời</div><p>' + esc(answer) + '</p></div>'
        : '<div class="rag-answer"><div class="ra-k">Không có trong văn bản</div><p>Văn bản đã dán không chứa thông tin trả lời câu hỏi này. Một trợ lý tốt phải nói rõ điều đó thay vì bịa.</p></div>') +
      body +
      '<p class="caveat">Câu trả lời chỉ dựa trên văn bản đã dán. Nếu câu hỏi được soạn sẵn, phần trả lời là bản biên soạn mẫu; phần nguồn vẫn lấy từ chính văn bản.</p>' +
      '</div>';
  }

  function runRag() {
    const q = $("#ragQ").value.trim();
    const text = $("#ragText").value.trim();
    const out = $("#ragResult");
    if (!q) { toast("Hãy nhập câu hỏi của học sinh."); return; }
    if (!text) { toast("Chưa có văn bản để tìm."); return; }

    const preset = (D.rag || [])[ragState.idx];
    const unchanged = preset && norm(text) === norm(preset.text);
    const canned = unchanged ? findCanned(preset.qa, q) : null;

    let sources = [];
    if (canned) {
      const sents = A.splitSentences(text);
      const src = canned.src != null ? sents[canned.src] : "";
      if (src) sources.push(src);
      const extra = A.retrieve(text, q, 1);
      if (extra.length && norm(extra[0].text) !== norm(src)) sources.push(extra[0].text);
    } else {
      sources = A.retrieve(text, q, 2).map((x) => x.text);
    }

    out.innerHTML = renderRag({ q: q, canned: canned, sources: sources, mode: canned ? "biên soạn + nguồn" : "trích câu" });
  }

  function ragLLMPrompt(text, q) {
    return "Bạn là trợ giảng Ngữ văn THCS. Chỉ được trả lời bằng thông tin có trong VĂN BẢN dưới đây.\n\n" +
      "--- VĂN BẢN ---\n" + text + "\n--- HẾT VĂN BẢN ---\n\n" +
      "Câu hỏi của học sinh: " + q + "\n\n" +
      "Yêu cầu:\n" +
      "1. Trả lời ngắn (tối đa 4 câu), tiếng Việt dễ hiểu với học sinh THCS.\n" +
      "2. Trích nguyên văn 1 câu làm căn cứ, đặt trong ngoặc kép.\n" +
      "3. Nếu văn bản không chứa câu trả lời, nói rõ: “Văn bản không nêu thông tin này.” Không suy đoán thêm.";
  }

  function initRag() {
    const presets = $("#ragPresets");
    (D.rag || []).forEach((r, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (i === 0 ? " on" : "");
      b.textContent = r.label;
      b.addEventListener("click", () => {
        ragState.idx = i;
        $$("#ragPresets .chip").forEach((c, k) => c.classList.toggle("on", k === i));
        $("#ragText").value = r.text;
        renderQuestions(r);
        $("#ragResult").innerHTML = '<div class="out-empty">Đặt câu hỏi để xem câu trả lời kèm câu nguồn được đánh dấu.</div>';
      });
      presets.appendChild(b);
    });

    function renderQuestions(r) {
      const box = $("#ragQs");
      box.innerHTML = (r.qa || []).map((item) => '<button type="button" class="chip">' + esc(item.q) + '</button>').join("");
    }

    $("#ragQs").addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      $("#ragQ").value = b.textContent;
      runRag();
    });

    const first = (D.rag || [])[0];
    if (first) {
      $("#ragText").value = first.text;
      renderQuestions(first);
    }

    $("#ragRun").addEventListener("click", runRag);
    $("#ragQ").addEventListener("keydown", (e) => { if (e.key === "Enter") runRag(); });

    const llm = $("#ragLLM");
    if (llm) llm.addEventListener("click", () => {
      const q = $("#ragQ").value.trim();
      const text = $("#ragText").value.trim();
      if (!q || !text) { toast("Cần cả văn bản và câu hỏi."); return; }
      runAI(llm, $("#ragResult"), ragLLMPrompt(text, q), (t) =>
        ($("#ragResult").innerHTML = aiResult("AI thật trả lời: " + q, t, "Đối chiếu câu trích dẫn với văn bản gốc. Nếu AI trích một câu không có trong văn bản, đó là dấu hiệu bịa — đừng dùng.")));
    });
  }

  /* =====================================================================
     06 · SOI DẤU VẾT AI
     ===================================================================== */
  function renderTrace(r, text) {
    const cls = r.score >= 65 ? " high" : r.score >= 40 ? " mid" : "";
    const metrics = r.metrics.map((m) =>
      '<div class="trace-metric"><span class="tm-k">' + esc(m.k) + '</span><span class="tm-v">' + esc(m.v) + '</span>' +
      '<span class="tm-bar"><i style="width:' + Math.round(m.x * 100) + '%"></i></span>' +
      '<span class="tm-hint">' + esc(m.hint) + '</span></div>'
    ).join("");

    return '<div class="result">' +
      '<div class="result-head"><h4>Dấu vết trong đoạn văn</h4><div class="result-tags"><span class="badge">thuật toán</span><span class="badge">' + r.stats.syllables + ' tiếng · ' + r.stats.sentences + ' câu</span></div></div>' +
      '<div class="trace-top"><span class="gauge-num' + cls + '">' + r.score + '</span>' +
        '<div style="flex:1;min-width:150px"><div class="gauge-label">' + esc(r.label) + '</div>' +
        '<div class="gauge-bar"><i style="left:' + Math.max(1, Math.min(99, r.score)) + '%"></i></div>' +
        '<div class="tm-hint" style="margin-top:4px">0 = rất giống văn học sinh viết tay · 100 = rất giống văn máy</div></div></div>' +
      '<div class="outline-part"><h5>Bốn chỉ số</h5><div class="trace-metrics">' + metrics + '</div></div>' +
      '<div class="outline-part"><h5>Vì sao máy nghĩ vậy</h5><ul class="trace-findings">' + r.findings.map((f) => "<li>" + esc(f) + "</li>").join("") + '</ul></div>' +
      '<p class="caveat"><b>Không phải bằng chứng gian lận.</b> Văn của học sinh giỏi, văn dịch, hoặc bài được thầy cô sửa kĩ cũng có thể “đều”. Hãy dùng kết quả để mở một cuộc trò chuyện về quá trình viết — hỏi em về chi tiết, dẫn chứng, cách em tìm ý.</p>' +
      '</div>';
  }

  function initTrace() {
    const text = $("#tcText");
    const out = $("#tcResult");
    $("#tcHS").addEventListener("click", () => { text.value = D.samples.narrativeGood; toast("Đã nạp bài học sinh viết. Bấm “Xem dấu vết”."); });
    $("#tcAI").addEventListener("click", () => { text.value = D.samples.argumentAI; toast("Đã nạp bài nghi do AI viết. Bấm “Xem dấu vết”."); });

    $("#tcRun").addEventListener("click", () => {
      const body = text.value.trim();
      if (A.countSyllables(body) < 40) { toast("Đoạn văn quá ngắn (dưới 40 tiếng) — chưa đủ để soi."); return; }
      out.innerHTML = renderTrace(A.traceAI(body), body);
    });
  }

  /* ===================================================================== */
  function init() {
    if (!A.scoreEssay) return;
    initOutline();
    initScore();
    initRead();
    initTier();
    initRag();
    initTrace();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
