/* =========================================================================
   NGỮ VĂN SỐ · THCS — khung ứng dụng
   Điều hướng, tiến độ, chế độ lớp học, cấu hình AI thật, thư viện prompt,
   thẻ Hán Việt, gia sư kịch bản, danh sách kiểm tra.
   ========================================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const D = window.NVData || {};
  const A = window.NVAlgo || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fd = (s) => (A.fd ? A.fd(String(s || "")) : String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase());

  /* ------------------------------ tiện ích ------------------------------ */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  let toastTimer = 0;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-999px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast("Đã sao chép.");
      return true;
    } catch (e) {
      toast("Trình duyệt không cho sao chép tự động. Hãy chọn và sao chép tay.");
      return false;
    }
  }

  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ }
    },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* noop */ } }
  };

  /* ------------------------------ AI thật ------------------------------ */
  const AI = (function () {
    const CFG_KEY = "nv.ai.cfg";       // base + model (+ key if ghi nhớ)
    const SESSION_KEY = "nv.ai.key";   // key tạm cho phiên
    let cfg = loadCfg();
    const listeners = [];

    function loadCfg() {
      const base = store.get(CFG_KEY, {}) || {};
      let key = "";
      if (base.key) key = base.key;
      else { try { key = sessionStorage.getItem(SESSION_KEY) || ""; } catch (e) { key = ""; } }
      return { base: base.base || "", model: base.model || "", key: key, remember: !!base.key };
    }

    function isOn() { return !!(cfg.base && cfg.model && cfg.key); }
    function config() { return Object.assign({}, cfg); }

    function save(next) {
      cfg = {
        base: String(next.base || "").trim().replace(/\/+$/, ""),
        model: String(next.model || "").trim(),
        key: String(next.key || "").trim(),
        remember: !!next.remember
      };
      const persist = { base: cfg.base, model: cfg.model };
      if (cfg.remember) persist.key = cfg.key;
      store.set(CFG_KEY, persist);
      try {
        if (cfg.remember) sessionStorage.removeItem(SESSION_KEY);
        else if (cfg.key) sessionStorage.setItem(SESSION_KEY, cfg.key);
      } catch (e) { /* noop */ }
      emit();
    }

    function clear() {
      cfg = { base: "", model: "", key: "", remember: false };
      store.del(CFG_KEY);
      try { sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* noop */ }
      emit();
    }

    function emit() {
      listeners.forEach((fn) => { try { fn(isOn()); } catch (e) { /* noop */ } });
      document.dispatchEvent(new CustomEvent("nvai:change", { detail: { on: isOn() } }));
    }

    function endpoint(base) {
      const b = String(base || "").replace(/\/+$/, "");
      return /\/chat\/completions$/.test(b) ? b : b + "/chat/completions";
    }

    async function call(conf, messages, opts) {
      if (!conf.base || !conf.model || !conf.key) {
        throw new Error("Chưa cấu hình đủ địa chỉ API, mô hình và khóa.");
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), (opts && opts.timeout) || 45000);
      let res;
      try {
        res = await fetch(endpoint(conf.base), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + conf.key
          },
          body: JSON.stringify({
            model: conf.model,
            messages: messages,
            temperature: (opts && opts.temperature != null) ? opts.temperature : 0.6,
            max_tokens: (opts && opts.maxTokens) || 700
          }),
          signal: ctrl.signal
        });
      } catch (err) {
        clearTimeout(timer);
        if (err && err.name === "AbortError") throw new Error("Hết thời gian chờ. Kiểm tra mạng hoặc địa chỉ API.");
        throw new Error("Không kết nối được tới API. Kiểm tra địa chỉ, mạng và CORS.");
      }
      clearTimeout(timer);
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) throw new Error("Khóa API không hợp lệ hoặc chưa được cấp quyền.");
        if (res.status === 404) throw new Error("Không thấy endpoint — kiểm tra lại base URL.");
        if (res.status === 429) throw new Error("Bị giới hạn tần suất. Chờ một lát rồi thử lại.");
        let detail = "";
        try { const j = await res.json(); detail = (j.error && (j.error.message || j.error)) || ""; } catch (e) { /* noop */ }
        throw new Error("API trả về lỗi " + res.status + (detail ? ": " + String(detail).slice(0, 140) : "."));
      }
      const data = await res.json();
      const msg = data && data.choices && data.choices[0] && data.choices[0].message;
      const text = msg && (typeof msg.content === "string" ? msg.content : Array.isArray(msg.content) ? msg.content.map((p) => p.text || "").join("") : "");
      if (!text) throw new Error("API không trả về nội dung. Kiểm tra tên mô hình.");
      return text.trim();
    }

    async function complete(promptOrMessages, opts) {
      opts = opts || {};
      let messages;
      if (Array.isArray(promptOrMessages)) messages = promptOrMessages;
      else {
        messages = [];
        if (opts.system) messages.push({ role: "system", content: opts.system });
        messages.push({ role: "user", content: String(promptOrMessages || "") });
      }
      return call(cfg, messages, opts);
    }

    async function test(conf) {
      return call(
        { base: conf.base, model: conf.model, key: conf.key },
        [{ role: "user", content: "Chỉ trả lời đúng hai chữ: OK" }],
        { maxTokens: 8, temperature: 0, timeout: 20000 }
      );
    }

    return {
      isOn, config, save, clear, complete, test,
      onChange(fn) { listeners.push(fn); }
    };
  })();

  function updateAIUI() {
    const on = AI.isOn();
    const chip = $("#aiChip");
    if (chip) {
      chip.textContent = on ? "AI thật: bật" : "AI thật: tắt";
      chip.classList.toggle("on", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    }
    const dot = $("#aiDot");
    if (dot) dot.classList.toggle("on", on);
    $$("[data-needs-ai]").forEach((el) => { el.hidden = !on; });
    ["#olLLM", "#scLLM", "#ragLLM"].forEach((sel) => {
      const el = $(sel);
      if (el) el.hidden = !on;
    });
  }

  /* --------------------------- hộp thoại AI --------------------------- */
  function openAIDialog() {
    const dlg = $("#aiDialog");
    if (!dlg) return;
    const c = AI.config();
    $("#aiBase").value = c.base || "";
    $("#aiModel").value = c.model || "";
    $("#aiKey").value = c.key || "";
    $("#aiRemember").checked = !!c.remember;
    const st = $("#aiStatus");
    st.textContent = "";
    st.classList.remove("err");
    if (dlg.showModal && !dlg.open) dlg.showModal();
    else dlg.setAttribute("open", "");
    setTimeout(() => $("#aiBase").focus(), 60);
  }

  function closeAIDialog() {
    const dlg = $("#aiDialog");
    if (!dlg) return;
    if (dlg.close) dlg.close();
    else dlg.removeAttribute("open");
  }

  function bindAIDialog() {
    const dlg = $("#aiDialog");
    if (!dlg) return;
    [$("#aiChip"), $("#aiSettingsBtn")].forEach((b) => b && b.addEventListener("click", openAIDialog));
    $("#aiClose").addEventListener("click", closeAIDialog);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) closeAIDialog(); });

    const fields = () => ({
      base: $("#aiBase").value,
      model: $("#aiModel").value,
      key: $("#aiKey").value,
      remember: $("#aiRemember").checked
    });

    const status = (msg, err) => {
      const st = $("#aiStatus");
      st.textContent = msg;
      st.classList.toggle("err", !!err);
    };

    $("#aiTest").addEventListener("click", async () => {
      const f = fields();
      if (!f.base || !f.model || !f.key) { status("Điền đủ địa chỉ, mô hình và khóa trước khi kiểm tra.", true); return; }
      const btn = $("#aiTest");
      btn.disabled = true;
      status("Đang gọi thử API…");
      try {
        const reply = await AI.test(f);
        status("Kết nối thành công. Mô hình trả lời: " + reply.slice(0, 60));
      } catch (e) {
        status(e.message || String(e), true);
      } finally {
        btn.disabled = false;
      }
    });

    $("#aiSave").addEventListener("click", () => {
      const f = fields();
      if (!/^https?:\/\//i.test(f.base)) { status("Địa chỉ API phải bắt đầu bằng http:// hoặc https://", true); return; }
      if (!f.model) { status("Chưa nhập tên mô hình.", true); return; }
      if (!f.key) { status("Chưa nhập khóa API.", true); return; }
      AI.save(f);
      status("Đã lưu. Các lab 01, 02, 05 sẽ hiện nút “AI thật”.");
      toast("Đã bật AI thật cho phiên demo này.");
      setTimeout(closeAIDialog, 500);
    });

    $("#aiClear").addEventListener("click", () => {
      AI.clear();
      $("#aiKey").value = "";
      $("#aiRemember").checked = false;
      status("Đã xóa khóa khỏi trình duyệt.");
      toast("Đã tắt AI thật.");
    });

    AI.onChange(updateAIUI);
  }

  /* ------------------------------ định tuyến ------------------------------ */
  const ROUTES = [
    { id: "home", label: "Mở đầu" },
    { id: "suc-manh", label: "Sức mạnh của AI" },
    { id: "lab", label: "Phòng thí nghiệm" },
    { id: "giao-an", label: "Giáo án mẫu" },
    { id: "prompt", label: "Thư viện prompt" },
    { id: "huong-dan", label: "Hướng dẫn công cụ" },
    { id: "kiem-tra-danh-gia", label: "Kiểm tra & đánh giá" },
    { id: "hoc-sinh", label: "Góc học sinh" },
    { id: "dao-duc", label: "Đạo đức & an toàn" }
  ];
  const LAB_IDS = ["outline", "score", "read", "tier", "rag", "trace"];
  let currentRoute = "home";
  let visited = new Set(store.get("nv.visited", ["home"]));
  let countersDone = false;

  function showRoute(id, anchor) {
    const route = ROUTES.find((r) => r.id === id) || ROUTES[0];
    currentRoute = route.id;

    $$(".page").forEach((p) => {
      const is = p.id === "page-" + route.id;
      p.hidden = !is;
      if (is) {
        p.classList.remove("enter");
        void p.offsetWidth;
        p.classList.add("enter");
      } else {
        p.classList.remove("enter");
      }
    });

    $$("#sideNav .nav-item").forEach((a) => {
      const on = a.dataset.route === route.id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    $("#crumbTitle").textContent = route.label;
    const idx = ROUTES.indexOf(route);
    $("#pageCount").textContent = (idx + 1) + " / " + ROUTES.length;
    $("#prevBtn").disabled = idx === 0;
    $("#nextBtn").disabled = idx === ROUTES.length - 1;
    document.title = route.label + " · Ngữ văn số THCS";

    visited.add(route.id);
    store.set("nv.visited", Array.from(visited));
    renderProgress();

    closeSidebar();

    if (anchor) {
      const target = $("#" + anchor);
      if (target) {
        setTimeout(() => {
          try { target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); }
          catch (e) { target.scrollIntoView(); }
          target.classList.add("enter");
        }, 70);
        return;
      }
    }
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;

    if (route.id === "home") runCounters();
    if (route.id === "prompt") setTimeout(() => { const s = $("#prSearch"); if (s) s.focus({ preventScroll: true }); }, 120);
  }

  function parseHash() {
    const raw = location.hash || "";
    if (!raw.startsWith("#/")) return { ignore: true };
    const parts = raw.slice(2).split("/").filter(Boolean);
    let id = parts[0] || "home";
    let anchor = "";
    if (id.indexOf("lab-") === 0) { anchor = id; id = "lab"; }
    if (id === "lab" && parts[1] && LAB_IDS.indexOf(parts[1]) >= 0) anchor = "lab-" + parts[1];
    if (!ROUTES.some((r) => r.id === id)) return { id: "home", anchor: "" };
    return { id: id, anchor: anchor };
  }

  function route() {
    const r = parseHash();
    if (r.ignore) return;
    showRoute(r.id, r.anchor);
  }

  function renderProgress() {
    const n = visited.size;
    const total = ROUTES.length;
    const rc = $("#readCount");
    if (rc) rc.textContent = n + "/" + total + " mục";
    const bar = $("#sideProgressBar");
    if (bar) bar.style.width = Math.max(14, Math.round(n / total * 100)) + "%";
  }

  function step(dir) {
    const i = ROUTES.findIndex((r) => r.id === currentRoute);
    const j = Math.min(ROUTES.length - 1, Math.max(0, i + dir));
    if (j !== i) location.hash = "#/" + ROUTES[j].id;
  }

  function runCounters() {
    if (countersDone) return;
    countersDone = true;
    $$("[data-count]").forEach((el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      if (reduceMotion) { el.textContent = String(target); return; }
      const dur = 700;
      const t0 = performance.now();
      function frame(t) {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ------------------------------ sidebar ------------------------------ */
  function openSidebar() {
    const sb = $("#sidebar");
    if (!sb) return;
    sb.classList.add("open");
    $("#sbOverlay").hidden = false;
    $("#sideToggle").setAttribute("aria-expanded", "true");
    document.body.classList.add("sb-open");
  }
  function closeSidebar() {
    const sb = $("#sidebar");
    if (!sb) return;
    sb.classList.remove("open");
    const ov = $("#sbOverlay");
    if (ov) ov.hidden = true;
    const tg = $("#sideToggle");
    if (tg) tg.setAttribute("aria-expanded", "false");
    document.body.classList.remove("sb-open");
  }

  /* --------------------------- chế độ lớp học --------------------------- */
  function setClassroom(on) {
    document.body.classList.toggle("classroom", !!on);
    store.set("nv.room", !!on);
    const btn = $("#classroomToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.querySelector("span").textContent = on ? "Thoát chế độ lớp học" : "Chế độ lớp học";
    }
    toast(on ? "Chế độ lớp học: chữ lớn, ẩn mục lục. Nhấn C để thoát." : "Đã thoát chế độ lớp học.");
  }

  /* ------------------------------ hero ------------------------------ */
  let heroIdx = 0;
  let heroTimer = 0;
  let heroPaused = false;

  function renderHero(i) {
    const list = D.heroMoments || [];
    if (!list.length) return;
    heroIdx = (i + list.length) % list.length;
    const m = list[heroIdx];
    $("#heroTag").textContent = m.tag || "";
    $("#heroLabel").textContent = m.label || "";
    const box = $("#heroLines");
    box.innerHTML = (m.lines || []).map((ln, k) =>
      '<div class="live-line' + (k === 1 ? " ai" : "") + '"><span class="k">' + esc(ln.k) + '</span><span class="v">' + esc(ln.v) + '</span></div>'
    ).join("");
    const card = $("#heroLive");
    card.classList.remove("swap");
    void card.offsetWidth;
    card.classList.add("swap");
    $$("#heroDots button").forEach((b, k) => b.classList.toggle("on", k === heroIdx));
  }

  function startHero() {
    clearInterval(heroTimer);
    if (heroPaused) return;
    heroTimer = setInterval(() => {
      if (document.hidden) return;
      renderHero(heroIdx + 1);
    }, 6200);
  }

  function bindHero() {
    const list = D.heroMoments || [];
    if (!list.length) return;
    $("#heroDots").innerHTML = list.map((_, i) =>
      '<button type="button" aria-label="Khoảnh khắc ' + (i + 1) + '"></button>'
    ).join("");
    $$("#heroDots button").forEach((b, i) => b.addEventListener("click", () => { renderHero(i); startHero(); }));
    $("#heroToggle").addEventListener("click", (e) => {
      heroPaused = !heroPaused;
      e.currentTarget.textContent = heroPaused ? "Tiếp tục" : "Tạm dừng";
      if (heroPaused) clearInterval(heroTimer);
      else startHero();
    });
    const live = $("#heroLive");
    live.addEventListener("mouseenter", () => clearInterval(heroTimer));
    live.addEventListener("mouseleave", () => { if (!heroPaused) startHero(); });
    renderHero(0);
    startHero();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInterval(heroTimer);
      else if (!heroPaused) startHero();
    });
  }

  /* --------------------------- thư viện prompt --------------------------- */
  const promptState = { cat: "__all", q: "", list: [] };

  function ph(text) {
    return esc(text).replace(/\{\{([^}]+)\}\}/g, '<span class="ph">{{$1}}</span>');
  }

  function renderPrompts() {
    const all = D.prompts || [];
    const q = fd(promptState.q.trim());
    promptState.list = all.filter((p) => {
      if (promptState.cat !== "__all" && p.cat !== promptState.cat) return false;
      if (!q) return true;
      return fd([p.title, p.body, p.tip, p.cat, p.level].join(" ")).indexOf(q) >= 0;
    });

    $$("#prCats .chip").forEach((c) => c.classList.toggle("on", c.dataset.cat === promptState.cat));

    const count = $("#prCount");
    if (count) {
      count.textContent = promptState.list.length + " / " + all.length + " prompt" +
        (promptState.q ? ' khớp “' + promptState.q + '”' : "") +
        (promptState.cat !== "__all" ? " · " + promptState.cat : "");
    }

    const list = $("#prList");
    if (!list) return;
    if (!promptState.list.length) {
      list.innerHTML = '<div class="empty-state">Không có prompt nào khớp. Thử bỏ bộ lọc hoặc đổi từ khoá.</div>';
      return;
    }
    list.innerHTML = promptState.list.map((p, i) =>
      '<article class="prompt-card">' +
        '<div class="p-head"><h3>' + esc(p.title) + '</h3>' +
          '<div class="p-meta"><span class="badge blue">' + esc(p.cat) + '</span><span class="badge gold">' + esc(p.level) + '</span></div>' +
        '</div>' +
        '<pre class="p-body">' + ph(p.body) + '</pre>' +
        '<p class="p-tip"><b>Mẹo:</b> ' + esc(p.tip) + '</p>' +
        '<div class="p-actions"><button type="button" class="btn ghost p-copy" data-i="' + i + '">Sao chép prompt</button></div>' +
      '</article>'
    ).join("");
  }

  function bindPrompts() {
    const all = D.prompts || [];
    const cats = ["__all"].concat(Array.from(new Set(all.map((p) => p.cat))));
    const box = $("#prCats");
    if (!box) return;
    box.innerHTML = cats.map((c) =>
      '<button type="button" class="chip' + (c === "__all" ? " on" : "") + '" data-cat="' + esc(c) + '">' + (c === "__all" ? "Tất cả" : esc(c)) + '</button>'
    ).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      promptState.cat = b.dataset.cat;
      renderPrompts();
    });
    $("#prSearch").addEventListener("input", (e) => {
      promptState.q = e.target.value;
      renderPrompts();
    });
    $("#prList").addEventListener("click", (e) => {
      const b = e.target.closest(".p-copy");
      if (!b) return;
      const item = promptState.list[parseInt(b.dataset.i, 10)];
      if (item) copyText(item.body);
    });
    renderPrompts();
  }

  /* ------------------------------ thẻ Hán Việt ------------------------------ */
  const fc = { order: (D.flashcards || []).slice(), i: 0, known: new Set() };

  function renderCard() {
    if (!fc.order.length) return;
    const item = fc.order[fc.i % fc.order.length];
    const card = $("#fcCard");
    card.classList.remove("flipped");
    $("#fcWord").textContent = item.w;
    $("#fcMeaning").textContent = item.m;
    $("#fcExample").textContent = item.ex || "";
    $("#fcCount").textContent = fc.known.size + "/" + fc.order.length;
    card.setAttribute("aria-label", "Lật thẻ: " + item.w);
    card.setAttribute("aria-pressed", "false");
  }

  function nextCard() {
    fc.i = (fc.i + 1) % fc.order.length;
    renderCard();
  }

  function bindFlashcards() {
    if (!fc.order.length) return;
    const card = $("#fcCard");
    card.addEventListener("click", () => {
      const on = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $("#fcGood").addEventListener("click", () => {
      const item = fc.order[fc.i % fc.order.length];
      fc.known.add(item.w);
      $("#fcCount").textContent = fc.known.size + "/" + fc.order.length;
      if (fc.known.size === fc.order.length) toast("Đã nhớ cả " + fc.order.length + " từ. Giỏi quá!");
      nextCard();
    });
    $("#fcAgain").addEventListener("click", nextCard);
    renderCard();
  }

  /* ------------------------------ gia sư ------------------------------ */
  let tutorBusy = false;

  function addMsg(who, text) {
    const log = $("#tutorLog");
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.innerHTML = '<span class="who">' + (who === "ai" ? "Gia sư" : "Em") + "</span>" + esc(text);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function tutorReply(text) {
    const t = fd(text);
    const script = (D.tutor && D.tutor.script) || [];
    for (const s of script) {
      if ((s.match || []).some((m) => t.indexOf(fd(m)) >= 0)) return s.reply;
    }
    return (D.tutor && D.tutor.fallback) || "Mình chưa có câu trả lời cho câu này. Em thử hỏi về cách tìm ý, mở bài hoặc một văn bản cụ thể nhé.";
  }

  function askTutor(text) {
    const msg = String(text || "").trim();
    if (!msg || tutorBusy) return;
    tutorBusy = true;
    addMsg("me", msg);
    $("#tutorInput").value = "";
    const typing = document.createElement("div");
    typing.className = "msg ai";
    typing.innerHTML = '<span class="who">Gia sư</span><span class="typing" aria-label="Đang trả lời"><i></i><i></i><i></i></span>';
    $("#tutorLog").appendChild(typing);
    $("#tutorLog").scrollTop = $("#tutorLog").scrollHeight;
    setTimeout(() => {
      typing.remove();
      addMsg("ai", tutorReply(msg));
      tutorBusy = false;
    }, reduceMotion ? 120 : 650);
  }

  function bindTutor() {
    const t = D.tutor;
    if (!t) return;
    addMsg("ai", t.greet);
    const box = $("#tutorSuggest");
    box.innerHTML = (t.suggestions || []).map((s) => '<button type="button" class="chip">' + esc(s) + "</button>").join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (b) askTutor(b.textContent);
    });
    $("#tutorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      askTutor($("#tutorInput").value);
    });
  }

  /* --------------------------- danh sách kiểm tra --------------------------- */
  let checkAllFlag = false;
  function bindChecklist() {
    const box = $("#ethicsCheck");
    if (!box) return;
    box.addEventListener("change", () => {
      const boxes = $$("#ethicsCheck input[type=checkbox]");
      const n = boxes.filter((b) => b.checked).length;
      $("#checkCount").textContent = n + "/" + boxes.length + " mục đã kiểm";
      $("#checkBar").style.width = (n / boxes.length * 100) + "%";
      if (n === boxes.length && !checkAllFlag) {
        checkAllFlag = true;
        toast("Đủ 6 mục — nhưng hãy tự hỏi: mục nào khó giữ nhất?");
      }
      if (n < boxes.length) checkAllFlag = false;
    });
  }

  /* ------------------------------ khởi động ------------------------------ */
  function bindChrome() {
    $("#sideToggle").addEventListener("click", () => {
      const sb = $("#sidebar");
      if (sb.classList.contains("open")) closeSidebar();
      else openSidebar();
    });
    $("#sbOverlay").addEventListener("click", closeSidebar);
    $("#prevBtn").addEventListener("click", () => step(-1));
    $("#nextBtn").addEventListener("click", () => step(1));
    $("#classroomToggle").addEventListener("click", () => setClassroom(!document.body.classList.contains("classroom")));
    $("#printBtn").addEventListener("click", () => {
      toast("Trong hộp thoại in, chọn “Lưu thành PDF” để có bản phát tay.");
      setTimeout(() => window.print(), 250);
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable);
      if (e.key === "Escape") {
        closeSidebar();
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        setClassroom(!document.body.classList.contains("classroom"));
      } else if (e.key === "ArrowRight" && !document.body.classList.contains("classroom")) {
        step(1);
      } else if (e.key === "ArrowLeft" && !document.body.classList.contains("classroom")) {
        step(-1);
      } else if (e.key === "/") {
        e.preventDefault();
        if (currentRoute !== "prompt") location.hash = "#/prompt";
        setTimeout(() => { const s = $("#prSearch"); if (s) s.focus(); }, 150);
      }
    });

    $$("#sideNav .nav-item").forEach((a) => a.addEventListener("click", () => closeSidebar()));
    window.addEventListener("hashchange", route);
  }

  function init() {
    if (store.get("nv.room", false)) {
      document.body.classList.add("classroom");
      const b = $("#classroomToggle");
      if (b) {
        b.setAttribute("aria-pressed", "true");
        b.querySelector("span").textContent = "Thoát chế độ lớp học";
      }
    }
    bindChrome();
    bindAIDialog();
    updateAIUI();
    bindHero();
    bindPrompts();
    bindFlashcards();
    bindTutor();
    bindChecklist();

    if (!location.hash) {
      try { history.replaceState(null, "", "#/home"); } catch (e) { /* file:// cũ */ }
    }
    renderProgress();
    route();
    if (!store.get("nv.seen", false)) {
      store.set("nv.seen", true);
      setTimeout(() => toast("Nhấn C để bật chế độ lớp học · phím / để tìm prompt."), 1600);
    }
  }

  window.NVUI = { toast: toast, esc: esc, copy: copyText, store: store, fd: fd };
  window.NVAI = AI;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
