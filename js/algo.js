/* =========================================================
   NVAlgo — thuật toán chạy cục bộ, không gọi mạng.
   Dùng cho: chấm tham khảo, soi dấu vết AI, hỏi đáp trên văn bản,
   so khớp giọng đọc. Không phải mô hình học sâu: mọi kết quả đều
   là gợi ý để giáo viên kiểm chứng.
   ========================================================= */
(function (root) {
  "use strict";

  function fd(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }

  var STOP = new Set(fd("và là của có thì mà những các một cho khi với để không rất đã sẽ đang nhưng nên vì do ở ra vào lên xuống rồi cũng lại còn như về từ đến này đó kia ấy thế này vậy nếu dù tuy hơn nữa rằng được bị có thể trong ngoài trên dưới trước sau giữa theo bằng tại qua cùng chỉ mới vừa đây ai gì sao nào thật quá lắm").split(/\s+/));
  var PRONOUNS = new Set(fd("em tôi mình bạn cậu nó họ ta chúng tớ anh chị ông bà bố mẹ cha con cháu").split(/\s+/));

  var CONNECTIVES = ["tuy nhiên", "mặt khác", "bên cạnh đó", "hơn nữa", "vì vậy", "do đó", "cho nên", "trước hết", "sau đó", "cuối cùng", "tóm lại", "chẳng hạn", "ngoài ra", "đồng thời", "thế nhưng", "ngược lại", "bởi thế", "tiếp theo", "vì thế", "nói cách khác"];
  var SHORT_CONNECTIVES = ["và", "nhưng", "vì", "nên", "nếu", "thì", "rồi", "để"];

  var EMOTION = ["yêu", "nhớ", "thương", "buồn", "vui", "xúc động", "nghẹn", "lặng", "ấm", "run", "đau", "lo", "sợ", "hạnh phúc", "tự hào", "biết ơn", "tiếc", "ngượng", "nhẹ", "bình yên", "rưng", "cười", "khóc"];
  var SENSORY = ["mùi", "tiếng", "màu", "ấm", "lạnh", "mưa", "nắng", "gió", "tay", "mắt", "môi", "nghe", "nhìn", "chạm", "thơm", "mặn", "ngọt", "bùn", "đất", "khói", "cơm"];
  var COMPARE = ["như", "tựa", "bằng", "giống", "khác", "hơn"];
  var HEDGE = ["tuy nhiên", "mặt khác", "ngược lại", "phải chăng", "có ý kiến cho rằng", "phản biện", "một mặt"];
  var EVIDENCE = ["ví dụ", "chẳng hạn", "dẫn chứng", "theo", "minh chứng", "thực tế"];
  var AI_FILLERS = ["trong cuộc sống", "đóng vai trò", "vô cùng quan trọng", "không thể phủ nhận", "bên cạnh đó", "hơn nữa", "tóm lại", "trước hết", "mặt khác", "chúng ta", "mỗi con người", "cần phải", "nhằm", "góp phần", "nâng cao", "phát huy", "hoàn thiện bản thân", "theo đuổi ước mơ", "trong xã hội hiện nay", "trong thời đại ngày nay", "là một phẩm chất quý báu"];

  function stripDiacritics(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
  }

  function norm(s) {
    return stripDiacritics(String(s).toLowerCase())
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokens(s) {
    var n = norm(s);
    return n ? n.split(" ") : [];
  }

  function countSyllables(s) {
    return tokens(s).length;
  }

  function splitSentences(text) {
    var raw = String(text).replace(/\r/g, "").replace(/\n+/g, " \n ");
    var parts = raw.split(/(?<=[.!?…])\s+|\s*\n\s*/);
    return parts.map(function (p) { return p.replace(/\s+/g, " ").trim(); })
      .filter(function (p) { return countSyllables(p) > 0; });
  }

  function splitParagraphs(text) {
    return String(text).split(/\n\s*\n|\n/).map(function (p) { return p.trim(); }).filter(function (p) { return countSyllables(p) > 1; });
  }

  function countPhrases(haystack, phrases) {
    var h = stripDiacritics(haystack.toLowerCase()).replace(/\s+/g, " ");
    var total = 0, hits = [];
    phrases.forEach(function (p) {
      var needle = stripDiacritics(p.toLowerCase());
      var idx = 0, c = 0;
      while ((idx = h.indexOf(needle, idx)) !== -1) { c++; idx += needle.length; }
      if (c > 0) { total += c; hits.push({ p: p, c: c }); }
    });
    return { total: total, hits: hits };
  }

  function clamp01(x) { return Math.max(0, Math.min(1, x)); }
  function round1(x) { return Math.round(x * 10) / 10; }

  function basicStats(text) {
    var sylls = countSyllables(text);
    var sents = splitSentences(text);
    var paras = splitParagraphs(text);
    var lens = sents.map(countSyllables);
    var mean = lens.length ? lens.reduce(function (a, b) { return a + b; }, 0) / lens.length : 0;
    var variance = lens.length ? lens.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / lens.length : 0;
    var sd = Math.sqrt(variance);
    var cv = mean > 0 ? sd / mean : 0;
    var choppy = lens.length ? lens.filter(function (l) { return l < 8; }).length / lens.length : 0;
    var uniform = lens.length ? lens.filter(function (l) { return Math.abs(l - mean) <= 3; }).length / lens.length : 0;
    var surface = String(text).replace(/[.,!?;:“”"()\-–—…]/g, " ").replace(/\s+/g, " ").trim().split(" ");
    var toks = [], kept = [];
    surface.forEach(function (w) {
      var k = fd(w).replace(/[^a-z0-9]/g, "");
      if (k.length < 2 || STOP.has(k) || PRONOUNS.has(k)) return;
      toks.push(k);
      kept.push({ k: k, w: w.toLowerCase().replace(/[.,!?;:“”"()\-–—…]/g, "") });
    });
    var f1 = {}, f2 = {};
    kept.forEach(function (o) { if (!f1[o.k]) f1[o.k] = { w: o.w, n: 0 }; f1[o.k].n++; });
    for (var bi = 0; bi + 1 < kept.length; bi++) {
      var bk = kept[bi].k + " " + kept[bi + 1].k;
      if (!f2[bk]) f2[bk] = { w: kept[bi].w + " " + kept[bi + 1].w, n: 0 };
      f2[bk].n++;
    }
    var repeated = Object.keys(f2).map(function (k) { return f2[k]; }).filter(function (o) { return o.n >= 3; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    if (!repeated.length) {
      repeated = Object.keys(f1).map(function (k) { return f1[k]; }).filter(function (o) { return o.n >= 4; })
        .sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    }
    var repCount = repeated.reduce(function (s, r) { return s + (r.n - 1); }, 0);
    var repRate = toks.length ? repCount / toks.length : 0;
    var longest = lens.length ? Math.max.apply(null, lens) : 0;
    var shortest = lens.length ? Math.min.apply(null, lens) : 0;
    return {
      syllables: sylls, sentenceCount: sents.length, paragraphCount: paras.length,
      sentences: sents, paragraphs: paras, lengths: lens,
      meanLen: mean, sd: sd, cv: cv, choppy: choppy, uniform: uniform,
      repeated: repeated, repRate: repRate, longest: longest, shortest: shortest,
      tokens: toks
    };
  }

  /* ---------- Chấm bài: 4 tiêu chí, thang 4 mức ---------- */
  function levelOf(x) {
    if (x >= 0.8) return { name: "Tốt", code: 4 };
    if (x >= 0.6) return { name: "Khá", code: 3 };
    if (x >= 0.4) return { name: "Đạt", code: 2 };
    return { name: "Cần cố gắng", code: 1 };
  }

  function scoreEssay(text, rubric) {
    var s = basicStats(text);
    rubric = rubric || "narrative";
    var full = text;
    var conn = countPhrases(full, CONNECTIVES);
    var shortConn = countPhrases(full, SHORT_CONNECTIVES);
    var connTotal = conn.total + shortConn.total;
    var emot = countPhrases(full, EMOTION);
    var sens = countPhrases(full, SENSORY);
    var comp = countPhrases(full, COMPARE);
    var hedges = countPhrases(full, HEDGE);
    var evid = countPhrases(full, EVIDENCE);
    var quotes = (full.match(/[“"][^”"]{8,}[”"]/g) || []).length;
    var numbers = (full.match(/\b\d+([.,]\d+)?\s*(%|năm|tuổi|người|triệu|nghìn|km|mét|tỉ)?/g) || []).length;
    var per100 = function (n) { return s.syllables ? (n * 100) / s.syllables : 0; };

    var variety = clamp01(0.5 * Math.min(s.cv / 0.55, 1) + 0.5 * (1 - s.choppy));
    if (s.choppy > 0.4) variety *= Math.max(0.45, 1 - (s.choppy - 0.4) * 1.3);
    if (s.sentenceCount < 3) variety = Math.min(variety, 0.3);
    var repScore = clamp01(1 - s.repRate * 3);
    var lengthBase = clamp01((s.syllables - 60) / 220);
    var paraScore = clamp01((s.paragraphCount - 1) / 3);

    var content, structure, language, creativity, notes = {};

    if (rubric === "argument") {
      var evidenceCount = quotes + numbers + evid.total;
      content = 0.30 * lengthBase + 0.35 * clamp01(connTotal / 9) + 0.35 * clamp01(evidenceCount / 5);
      structure = 0.40 * paraScore + 0.40 * clamp01(connTotal / 8) + 0.20 * (s.sentenceCount >= 8 ? 1 : 0.4);
      language = 0.40 * variety + 0.30 * repScore + 0.30 * clamp01(1 - Math.max(0, s.meanLen - 32) / 25);
      creativity = 0.40 * clamp01(hedges.total / 2) + 0.30 * (/(\bem\b|\bbản thân\b|\btôi\b)/i.test(full) ? 1 : 0.3) + 0.30 * clamp01(quotes / 2);
      notes.evidence = evidenceCount;
    } else if (rubric === "expressive") {
      content = 0.35 * clamp01(emot.hits.reduce(function (a, h) { return a + h.c; }, 0) / 6) + 0.30 * lengthBase + 0.35 * clamp01((sens.hits.length + comp.hits.length) / 8);
      structure = 0.45 * paraScore + 0.30 * clamp01(connTotal / 6) + 0.25 * variety;
      language = 0.45 * variety + 0.30 * repScore + 0.25 * clamp01((sens.hits.length + emot.hits.length) / 8);
      creativity = 0.45 * clamp01((comp.hits.length + sens.hits.length) / 8) + 0.30 * clamp01(emot.hits.length / 4) + 0.25 * (quotes > 0 ? 1 : 0.3);
      notes.emotionHits = emot.total;
    } else {
      // narrative (mặc định)
      var detail = sens.hits.length + emot.hits.length + comp.hits.length;
      content = 0.35 * lengthBase + 0.30 * paraScore + 0.35 * clamp01(detail / 9);
      structure = 0.45 * paraScore + 0.30 * variety + 0.25 * clamp01(connTotal / 6);
      language = 0.45 * variety + 0.30 * repScore + 0.25 * clamp01(connTotal / 5);
      creativity = 0.45 * clamp01(detail / 9) + 0.30 * (quotes > 0 ? 1 : 0.35) + 0.25 * clamp01(emot.hits.length / 4);
      notes.detail = detail;
    }

    // Choppiness và độ dài là "cửa" chung: câu quá vụn hoặc bài quá ngắn thì
    // không thể đạt mức diễn đạt/sáng tạo cao, dù có vài từ hay.
    language = Math.max(0.1, language * (1 - Math.max(0, s.choppy - 0.35) * 0.9));
    creativity *= Math.min(1, 0.35 + s.syllables / 260);

    var crit = [
      { key: "Nội dung", max: 4, x: content },
      { key: "Cấu trúc", max: 3, x: structure },
      { key: "Diễn đạt", max: 2, x: language },
      { key: "Sáng tạo", max: 1, x: creativity }
    ].map(function (c) {
      var lv = levelOf(c.x);
      return { key: c.key, max: c.max, x: c.x, level: lv.name, code: lv.code, score: round1(c.x * c.max) };
    });

    var total = Math.min(10, Math.max(1, round1(crit.reduce(function (a, c) { return a + c.score; }, 0))));

    var strengths = [], fixes = [];
    if (s.syllables >= 180) strengths.push("Bài viết có độ dài phù hợp (" + s.syllables + " tiếng), đủ chỗ để triển khai ý.");
    if (s.cv >= 0.4) strengths.push("Câu văn có nhịp điệu đa dạng, biết xen câu ngắn và câu dài.");
    if (quotes > 0) strengths.push("Có câu thoại/trích dẫn trực tiếp, làm bài viết sinh động.");
    if (emot.total >= 2) strengths.push("Có từ ngữ bộc lộ cảm xúc cụ thể thay vì chỉ kể sự việc.");
    if (connTotal >= 5) strengths.push("Biết dùng từ nối để dẫn dắt mạch văn.");
    if (!strengths.length) strengths.push("Bài viết đã có ý thức hoàn thành yêu cầu đề (cần phát triển thêm chi tiết).");

    if (s.choppy > 0.45) fixes.push("Có " + Math.round(s.choppy * 100) + "% số câu dưới 8 tiếng, giọng văn bị “cụt”. Thử gộp 2–3 câu thành một câu có hình ảnh, hoặc thêm vế phụ.");
    if (s.longest > 38) fixes.push("Có câu dài tới " + s.longest + " tiếng. Hãy tách thành 2 câu hoặc dùng dấu chấm phẩy để người đọc dễ theo.");
    if (s.paragraphCount < 3) fixes.push("Bài chỉ có " + s.paragraphCount + " đoạn. Tách rõ mở bài – thân bài – kết bài để ý không bị trôi.");
    if (s.repeated.length) fixes.push("Từ “" + s.repeated[0].w + "” xuất hiện " + s.repeated[0].n + " lần. Thay 1–2 lần bằng từ đồng nghĩa hoặc cách gọi khác.");
    if (connTotal < 3) fixes.push("Thêm từ nối chỉ nguyên nhân – kết quả (vì, do đó) và thứ tự (trước hết, sau đó) để mạch văn rõ hơn.");
    if (rubric === "narrative" && quotes === 0) fixes.push("Thêm một câu thoại ngắn — nhân vật sẽ “sống” hơn là bị kể.");
    if (rubric === "argument" && (quotes + numbers + evid.total) < 2) fixes.push("Thêm ít nhất một dẫn chứng cụ thể (sự việc, số liệu, câu thơ) và dành 2–3 câu phân tích nó.");
    if (rubric === "argument" && hedges.total === 0) fixes.push("Thử một đoạn phản biện: “Tuy nhiên, có ý kiến cho rằng…”, rồi trả lời lại ý kiến đó.");
    if (s.syllables < 120) fixes.push("Bài còn ngắn (" + s.syllables + " tiếng). Chọn một chi tiết và “quay chậm” nó trong 4–5 câu.");
    if (!fixes.length) fixes.push("Bài đã khá hoàn chỉnh. Việc tiếp theo: đọc to để nghe nhịp câu và soát lại dẫn chứng.");

    var comment = "Bài viết " + (total >= 8 ? "đã khá tốt" : total >= 6 ? "ở mức khá" : total >= 4 ? "ở mức đạt" : "cần được nâng đỡ thêm") +
      ", nổi bật ở " + (strengths[0] || "ý thức hoàn thành bài") + " Trước khi nộp, em nên xử lí " + (fixes[0] || "phần soát lỗi") + " Thầy cô sẽ đọc lại và quyết định mức đánh giá cuối cùng.";

    return {
      stats: {
        syllables: s.syllables, sentences: s.sentenceCount, paragraphs: s.paragraphCount,
        meanLen: Math.round(s.meanLen * 10) / 10, cv: Math.round(s.cv * 100) / 100,
        choppy: Math.round(s.choppy * 100), uniform: Math.round(s.uniform * 100),
        connectives: connTotal, repeated: s.repeated, quotes: quotes,
        longest: s.longest, shortest: s.shortest,
        emotion: emot.total, sensory: sens.hits.length, evidence: quotes + numbers + evid.total
      },
      criteria: crit, total: total, strengths: strengths.slice(0, 3), fixes: fixes.slice(0, 3),
      comment: comment, rubric: rubric
    };
  }

  /* ---------- Soi dấu vết AI (heuristic, không phải bằng chứng) ---------- */
  function traceAI(text) {
    var s = basicStats(text);
    var fillers = countPhrases(text, AI_FILLERS);
    var fillerPer100 = s.syllables ? (fillers.total * 100) / s.syllables : 0;
    var toks = tokens(text);
    var grams = {}, totalGrams = 0, dupGrams = 0;
    for (var i = 0; i + 4 <= toks.length; i++) {
      var g = toks.slice(i, i + 4).join(" ");
      totalGrams++;
      grams[g] = (grams[g] || 0) + 1;
    }
    Object.keys(grams).forEach(function (k) { if (grams[k] > 1) dupGrams += grams[k] - 1; });
    var repRate = totalGrams ? dupGrams / totalGrams : 0;
    var tri = {}, triTotal = 0, triDup = 0;
    for (var k = 0; k + 3 <= toks.length; k++) {
      var tg = toks.slice(k, k + 3).join(" ");
      triTotal++;
      tri[tg] = (tri[tg] || 0) + 1;
    }
    Object.keys(tri).forEach(function (g) { if (tri[g] > 1) triDup += tri[g] - 1; });
    var triRate = triTotal ? triDup / triTotal : 0;
    var lowVariety = 1 - clamp01(s.cv / 0.6);
    var fillerSignal = clamp01(fillerPer100 / 2.2);
    var repSignal = Math.max(clamp01(repRate / 0.05), clamp01(triRate / 0.06));
    var uniformSignal = clamp01(s.uniform);
    var longSignal = clamp01((s.meanLen - 18) / 12);

    var score = Math.round(100 * clamp01(
      0.30 * lowVariety + 0.28 * fillerSignal + 0.22 * repSignal + 0.12 * uniformSignal + 0.08 * longSignal
    ));

    var label = score >= 65 ? "Rất giống văn do AI sinh" : score >= 40 ? "Có vài dấu hiệu cần xem lại" : "Giống văn học sinh viết tay";
    var findings = [];
    if (fillers.total >= 3) findings.push("Có " + fillers.total + " cụm “văn mẫu” (" + fillers.hits.slice(0, 3).map(function (h) { return "“" + h.p + "”"; }).join(", ") + ").");
    if (repSignal >= 0.35) findings.push("Các cụm 3–4 tiếng lặp lại bất thường (" + Math.round(Math.max(repRate, triRate) * 100) + "% cụm bị lặp).");
    if (s.uniform >= 0.6 && s.sentenceCount >= 4) findings.push(Math.round(s.uniform * 100) + "% số câu có độ dài gần bằng nhau — nhịp văn quá đều.");
    if (s.cv < 0.25 && s.sentenceCount >= 4) findings.push("Độ biến thiên độ dài câu thấp (" + Math.round(s.cv * 100) / 100 + "): thiếu câu ngắn đột ngột, thiếu “hơi thở” cá nhân.");
    if (s.meanLen > 26) findings.push("Câu trung bình " + Math.round(s.meanLen) + " tiếng — dài và đều, thường gặp ở văn do máy viết.");
    if (!findings.length) findings.push("Không thấy dấu hiệu rõ ràng. Vẫn cần đối chiếu với quá trình học của học sinh.");

    return {
      score: score, label: label, findings: findings,
      metrics: [
        { k: "Cụm văn mẫu", v: fillers.total + " cụm", x: fillerSignal, hint: "như “đóng vai trò”, “tóm lại”, “không thể phủ nhận”" },
        { k: "Cụm 4 tiếng lặp", v: Math.round(repRate * 100) + "%", x: repSignal, hint: "máy hay lặp cụm ý" },
        { k: "Độ đều của câu", v: Math.round(s.uniform * 100) + "%", x: uniformSignal, hint: "tỉ lệ câu dài gần bằng nhau" },
        { k: "Biến thiên nhịp", v: Math.round(s.cv * 100) / 100, x: lowVariety, hint: "càng thấp càng đều" }
      ],
      stats: { syllables: s.syllables, sentences: s.sentenceCount, meanLen: Math.round(s.meanLen) }
    };
  }

  /* ---------- Truy xuất câu liên quan (mini-RAG) ---------- */
  function retrieve(text, question, topN) {
    topN = topN || 2;
    var sents = splitSentences(text.replace(/\n/g, " "));
    if (!sents.length) return [];
    var q = tokens(question).filter(function (t) { return t.length > 1 && !STOP.has(t); });
    var qi = 0, qSet = {};
    q.forEach(function (t) { if (!qSet[t]) { qSet[t] = 1; qi++; } });
    var scored = sents.map(function (st, idx) {
      var ts = tokens(st).filter(function (t) { return t.length > 1 && !STOP.has(t); });
      if (!ts.length) return { idx: idx, text: st, score: 0 };
      var hits = 0, seen = {};
      ts.forEach(function (t) { if (qSet[t] && !seen[t]) { hits++; seen[t] = 1; } });
      var density = hits / Math.sqrt(ts.length);
      var exact = 0;
      var qn = norm(question);
      if (qn.length > 8 && norm(st).indexOf(qn) !== -1) exact = 2;
      return { idx: idx, text: st, score: hits * 1.6 + density * 2 + exact };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.filter(function (s) { return s.score > 0; }).slice(0, topN);
  }

  /* ---------- So khớp giọng đọc bằng LCS ---------- */
  function compareReading(target, spoken) {
    var t = tokens(target), s = tokens(spoken);
    if (!t.length) return { accuracy: 0, marks: [], spokenCount: s.length };
    var n = t.length, m = s.length;
    var dp = [];
    for (var i = 0; i <= n; i++) { dp[i] = new Array(m + 1).fill(0); }
    for (i = 1; i <= n; i++) {
      for (var j = 1; j <= m; j++) {
        dp[i][j] = t[i - 1] === s[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    // lần ngược tìm các từ khớp
    var ok = new Array(n).fill(false);
    i = n; j = m;
    while (i > 0 && j > 0) {
      if (t[i - 1] === s[j - 1]) { ok[i - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
      else j--;
    }
    // giữ từ gốc để tô màu
    var raw = String(target).replace(/[.,!?;:“”"()]/g, " ").replace(/\s+/g, " ").trim().split(" ");
    var marks = raw.map(function (w, k) { return { w: w, ok: !!ok[k] }; });
    var acc = Math.round((dp[n][m] / n) * 100);
    return { accuracy: acc, marks: marks, spokenCount: s.length, targetCount: n };
  }

  var api = {
    norm: norm, tokens: tokens, stripDiacritics: stripDiacritics,
    countSyllables: countSyllables, splitSentences: splitSentences, splitParagraphs: splitParagraphs,
    basicStats: basicStats, scoreEssay: scoreEssay, traceAI: traceAI,
    retrieve: retrieve, compareReading: compareReading
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.NVAlgo = api;
})(typeof window !== "undefined" ? window : globalThis);
