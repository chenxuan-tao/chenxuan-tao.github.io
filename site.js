{
  const $ = (s) => document.querySelector(s);
  const C = CONTENT;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // Builds an element. Text is always added as text, so any character is safe in content.js.
  const el = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };

  // "sizes" is how wide the picture is shown, so that sharp screens can load the large file.
  const frame = (item, alt = "", sizes = "") => {
    const f = el("div", { className: "frame" });
    if (item.video) {
      f.classList.add("filled");
      f.append(el("video", { src: item.video, poster: item.image || "", muted: true, loop: true, playsInline: true, preload: "metadata" }));
    } else if (item.image) {
      f.classList.add("filled");
      const small = item.imageSmall;
      f.append(el("img", {
        alt, draggable: false,
        ...(small && sizes ? { sizes, srcset: `${encodeURI(small)} 1600w, ${encodeURI(item.image)} 2400w` } : {}),
        src: small || item.image,
      }));
      if (item.focus) f.lastChild.style.objectPosition = item.focus;
    }
    return f;
  };

  // Home and Work may use a separate "cover" picture for a work
  const thumb = (p) => p.cover ? { ...p, image: p.cover, imageSmall: p.coverSmall } : p;

  // Makes the artwork harder to save: no right-click menu, no dragging it out of the page.
  // This discourages copying but can't prevent it, so only web-size images belong in "images".
  for (const type of ["contextmenu", "dragstart"]) {
    addEventListener(type, (e) => { if (e.target.closest?.(".frame, .piece, .work a, .viewer")) e.preventDefault(); });
  }

  /* ---------- Language ---------- */
  let lang = "en";
  try { if (localStorage.getItem("lang") === "zh") lang = "zh"; } catch {}
  // A text is either { en, zh } or one string for both. Missing Chinese falls back to English.
  const t = (x) => (x && typeof x === "object" ? x[lang] || x.en : x) || "";
  const W = C.words;

  for (const n of document.querySelectorAll("[data-name]")) {
    n.append(el("span"), el("span", { className: "thin" }));
  }
  if (C.logo) {
    const left = $(".top .name"), center = $(".top .home-link");
    const mark = el("a", { className: "logo", href: "#home" }, el("img", { src: C.logo, alt: "" }));
    left.replaceWith(mark);
    center.replaceWith(left);
    left.classList.add("center");
  }
  const thin = $(".who .thin"), rule = el("span", { className: "rule" }, ...Array.from({ length: 5 }, () => el("i")));
  thin.after(rule);
  thin.parentElement.style.position = "relative";

  // Measures a "T" in the font of the big name, per 1px of size: the top, thickness and ends of its bar, and its stem.
  let bar = null, barFont = "";
  function measureBar(css) {
    const font = `${css.fontWeight} 800px ${css.fontFamily}`;
    if (font === barFont) return;
    barFont = font;
    const c = el("canvas", { width: 900, height: 1000 }), x = c.getContext("2d", { willReadFrequently: true });
    x.font = font;
    const m = x.measureText("T"), start = Math.ceil(100 + m.actualBoundingBoxRight * 0.85);
    x.fillText("T", 100, 850);
    const col = x.getImageData(start, 0, 1, 1000).data, ink = [];
    for (let i = 0; i < 1000; i++) ink.push(col[i * 4 + 3] / 255);
    const top = ink.findIndex((v) => v > 0);
    const thick = ink.reduce((a, v) => a + v, 0);
    bar = { top: (850 - (top + 1 - ink[top])) / 800, thick: thick / 800, left: -m.actualBoundingBoxLeft / 800,
      right: m.actualBoundingBoxRight / 800 };
    const row = x.getImageData(0, 600, 900, 1).data, inked = [];
    for (let i = 0; i < 900; i++) if (row[i * 4 + 3]) inked.push(i);
    bar.stem = [(inked[0] - 100) / 800, (inked.at(-1) + 1 - 100) / 800];
  }

  // Draws the T's bar and the line as one stroke. The name is resized by less than a pixel or so,
  // and moved by a pixel or two at most, so that the bar ends exactly on a row of screen pixels.
  function drawRule() {
    const h1 = thin.parentElement, px = devicePixelRatio || 1;
    h1.style.fontSize = h1.style.top = "";
    const css = getComputedStyle(thin);
    measureBar(css);
    const low = (bar.top - bar.thick) * px; // from the baseline up to the bar's lower edge
    const size = Math.round(parseFloat(css.fontSize) * low) / low;
    h1.style.fontSize = `${size}px`;

    const mark = el("span"); // sits on the baseline
    mark.style.cssText = "display:inline-block;width:0;height:0";
    thin.after(mark);
    const at = mark.getBoundingClientRect().bottom + scrollY;
    mark.remove();
    // Browsers paint text on whole CSS pixels. On scaled screens, look for one that is also a whole screen pixel.
    const off = (y) => Math.abs(y * px - Math.round(y * px));
    const line = [0, 1, -1, 2, -2].map((n) => Math.round(at) + n).reduce((a, y) => (off(y) < off(a) - 0.01 ? y : a));
    const base = Math.round(line * px);
    h1.style.top = `${line - at}px`;

    const box = h1.getBoundingClientRect(), left = thin.getBoundingClientRect().left;
    const end = base - Math.round(size * low), start = end - bar.thick * size * px;
    const first = Math.floor(start + 0.02), soft = Math.min(100, Math.round((first + 1 - start) * 100));
    const isT = t(C.lastName).toUpperCase().startsWith("T");
    const lineLeft = Math.floor((left + (isT ? bar.left * size : 0)) * px);
    rule.style.left = `${lineLeft / px - box.left}px`;
    rule.style.top = `${first / px - box.top - scrollY}px`;
    rule.style.height = `${(end - first) / px}px`;
    rule.style.background = "none";
    // Three layers, each on whole pixels: a blank row that hides any soft edge of the T, a soft top row, the solid line
    const layers = [[-1, 1, "var(--paper)"], [0, 1, `color-mix(in srgb, var(--ink) ${soft}%, var(--paper))`], [1, end - first - 1, "var(--ink)"]];
    layers.forEach(([y, h, color], n) => {
      Object.assign(rule.children[n].style, { top: `${y / px}px`, height: `${h / px}px`, background: color });
    });
    // Some screens paint the letters one pixel lower. Two blank patches hide what would show of the T's bar
    // below the line, on either side of its stem.
    const fromLeft = (x) => (left + x * size) * px - lineLeft; // screen pixels from the line's left end
    [[-1, Math.floor(fromLeft(bar.stem[0]))], [Math.ceil(fromLeft(bar.stem[1])), Math.ceil(fromLeft(bar.right))]].forEach(([from, to], n) => {
      Object.assign(rule.children[3 + n].style, {
        display: isT ? "" : "none", background: "var(--paper)", top: `${(end - first) / px}px`, height: `${Math.ceil(px) / px}px`,
        left: `${from / px}px`, width: `${(to - from) / px}px`,
      });
    });
  }
  // The line above the contact form is as thick as the one on the name.
  function matchLine() {
    const css = getComputedStyle(thin), px = devicePixelRatio || 1;
    measureBar(css);
    const thick = Math.max(1, Math.round(bar.thick * parseFloat(css.fontSize) * px)) / px;
    document.documentElement.style.setProperty("--line", `${thick}px`);
  }
  addEventListener("resize", () => { matchLine(); if (onHome) measure(); });
  document.fonts.ready.then(() => { barFont = ""; matchLine(); if (onHome) measure(); });

  // Phones: the menu button opens the page links over the whole screen
  const top = $(".top"), menu = $("#menu");
  function openMenu(open) {
    top.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-label", t(open ? W.close : W.menu));
    for (const m of document.querySelectorAll("main")) m.inert = open;
  }
  menu.onclick = () => openMenu(!top.classList.contains("open"));
  top.addEventListener("click", (e) => { if (e.target.closest("a")) openMenu(false); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && top.classList.contains("open")) { openMenu(false); menu.focus(); }
  });
  matchMedia("(max-width: 700px)").addEventListener("change", () => openMenu(false));

  $("#linkedin").href = C.linkedin;
  $("#instagram").href = C.instagram;

  function fixedText() {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    for (const n of document.querySelectorAll("[data-name]")) {
      n.children[0].textContent = t(C.firstName);
      n.children[1].textContent = t(C.lastName);
    }
    $(".role").textContent = t(C.jobTitle);
    $(".given").textContent = t(C.givenName);
    $(".tagline").textContent = t(C.tagline);
    if (C.logo) $(".logo").setAttribute("aria-label", t(W.home));
    else $(".home-link").textContent = t(W.home);
    for (const a of document.querySelectorAll(".top nav a")) a.textContent = t(C.pages[a.hash.slice(1)].title);
    openMenu(false);
    $("#prev").setAttribute("aria-label", t(W.previousPiece));
    $("#next").setAttribute("aria-label", t(W.nextPiece));
    $("#lang").setAttribute("aria-label", t(W.language));
  }
  fixedText();

  /* ---------- The row ---------- */
  const row = $(".row"), label = $(".label"), P = C.projects.filter((p) => !p.hidden);
  const mod = (a, n) => ((a % n) + n) % n;

  // A short list is repeated so that the loop never shows a hole.
  const slots = [];
  do slots.push(...P); while (slots.length < 8);
  const N = slots.length;

  // A work in progress has no page: a click veils its picture and says so
  const veil = (a, p) => {
    if (!p.soon) return a;
    a.classList.add("soon");
    a.dataset.soon = t(W.inProgress);
    return a;
  };
  let unveil = 0;
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a.soon");
    // A first click that only brings a small piece forward has already been handled by the row
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    clearTimeout(unveil);
    for (const b of document.querySelectorAll("a.soon.veiled")) b.classList.remove("veiled");
    a.classList.add("veiled");
    unveil = setTimeout(() => a.classList.remove("veiled"), 2500);
  });

  const pieces = slots.map((p, i) => {
    const a = el("a", { className: "piece", href: `#${p.id}`, draggable: false }, frame(thumb(p)));
    if (i >= P.length) { a.tabIndex = -1; a.setAttribute("aria-hidden", "true"); }
    a.addEventListener("focus", () => { if (a.matches(":focus-visible")) go(nearest(i)); });
    row.append(veil(a, p));
    return a;
  });

  let pos = 0;          // which piece is enlarged; fractions are in between two pieces
  let shown = -1;       // the piece whose title is showing
  let unit = 0, gap = 0, cols = 5, lead = 1;
  let glide = 0, timer = 0, onHome = true;
  let playing = !still.matches, hover = false, drag = null;
  let aim = 0;          // the piece the row is moving to
  let holdUntil = 0;    // after someone picks a piece, the row waits longer on it

  const nearest = (i) => { const d = mod(i - pos, N); return pos + (d > N / 2 ? d - N : d); };

  // The enlarged piece takes two grid columns and every other piece takes one.
  // Pieces are scaled, not resized, so the browser can move them smoothly.
  function draw() {
    pieces.forEach((a, i) => {
      const d = mod(i - pos + lead + 1, N) - lead - 1;
      const x = lead + d + Math.min(1, Math.max(0, d));
      const size = ((1 + Math.max(0, 1 - Math.abs(d))) * unit - gap) / (2 * unit - gap);
      const right = cols - 2 - lead;
      const o = Math.max(0, Math.min(1, 1 + d + lead, 1 - (d - right)));
      a.style.transform = `translate(${x * unit}px, -50%) scale(${size})`;
      a.style.opacity = o;
      a.style.pointerEvents = o < 0.5 ? "none" : "";
    });
    const now = mod(Math.round(pos), N);
    if (now !== shown) caption(now);
  }

  let swap = 0;
  function caption(i) {
    const first = shown < 0;
    shown = i;
    clearTimeout(swap);
    const write = () => {
      const p = slots[i];
      label.querySelector("h2").textContent = t(p.title);
      label.querySelector("p").textContent = t(p.description);
      $(".count").textContent = `${(i % P.length) + 1} / ${P.length}`;
      label.classList.remove("swap");
    };
    if (first || still.matches) return write();
    label.classList.add("swap");
    swap = setTimeout(write, 200);
  }

  // Wide, short windows: the slogan and icons sit above the name and would run into the pictures.
  // Give them room by tightening the top and bottom margins, then the title, then the side margins.
  // The margins are set for the whole site, so the menu doesn't move between pages.
  function fit() {
    const root = document.documentElement, set = (k, v) => root.style.setProperty(k, `${v}px`);
    root.style.removeProperty("--edge-x");
    root.style.removeProperty("--edge-y");
    home.classList.remove("tight");
    layRow();
    if (!matchMedia("(min-width: 1001px)").matches) return;
    const box = (s) => $(s).getBoundingClientRect();
    const short = () => {
      const r = row.getBoundingClientRect(), small = (unit - gap) * 11 / 17;
      return Math.ceil(Math.max(r.bottom + 12 - box(".home .tagline").top, r.top + (r.height + small) / 2 + 8 - box(".home .corner").top));
    };
    let need = short();
    if (need <= 0) return;
    // The row sits halfway between the menu and the name, so it gains one margin's change, not two
    set("--edge-y", Math.max(24, parseFloat(getComputedStyle(document.body).paddingTop) - need - 1));
    layRow();
    if (short() > 0) { home.classList.add("tight"); layRow(); }
    for (let x = parseFloat(getComputedStyle(document.body).paddingLeft) + 8; short() > 0 && innerWidth - 2 * x > 840; x += 8) {
      set("--edge-x", x);
      layRow();
    }
  }

  function layRow() {
    const s = getComputedStyle(document.documentElement);
    cols = +s.getPropertyValue("--cols");
    gap = parseFloat(s.getPropertyValue("--gap"));
    lead = cols > 2 ? 1 : 0;
    unit = (row.clientWidth + gap) / cols;
    row.style.height = `${(2 * unit - gap) * 11 / 17}px`;
    pieces.forEach((a) => (a.style.width = `${2 * unit - gap}px`));
    // The title area is as tall as the longest title needs, so the row never jumps.
    const h2 = label.querySelector("h2"), line = label.querySelector("p"), now = [h2.textContent, line.textContent];
    label.style.minHeight = "";
    const tallest = Math.max(...P.map((p) => {
      h2.textContent = t(p.title); line.textContent = t(p.description);
      return label.offsetHeight;
    }));
    [h2.textContent, line.textContent] = now;
    label.style.minHeight = `${tallest}px`;
  }

  function measure() {
    fit();
    draw();
    matchLine();
    drawRule();
  }

  function go(to, ms = 900) {
    cancelAnimationFrame(glide);
    clearTimeout(timer);
    const from = pos, t0 = performance.now();
    aim = mod(Math.round(to), N);
    if (still.matches || from === to) ms = 0;
    const step = (now) => {
      const k = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1;
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      pos = from + (to - from) * e;
      if (k < 1) { draw(); glide = requestAnimationFrame(step); }
      else { pos = mod(to, N); draw(); rest(); }
    };
    ms ? (glide = requestAnimationFrame(step)) : step(t0);
  }

  const moving = () => playing && onHome && !document.hidden;
  const held = () => hover || drag || row.querySelector(":focus-visible");

  // Waits on a piece, then moves to the next one.
  function rest() {
    clearTimeout(timer);
    pieces.forEach((a, i) => {
      const v = a.querySelector("video");
      if (v) i === shown && moving() ? v.play().catch(() => {}) : v.pause();
    });
    const wait = Math.max(C.pieceSeconds * 1000, holdUntil - performance.now());
    if (moving()) timer = setTimeout(() => (held() ? rest() : go(Math.round(pos) + 1)), wait);
  }

  const settle = (dir) => go(Math.abs(dir) > 0.12 ? (dir > 0 ? Math.ceil(pos - 0.02) : Math.floor(pos + 0.02)) : Math.round(pos), 450);

  $("#prev").onclick = () => go(Math.round(pos) - 1, 600);
  $("#next").onclick = () => go(Math.round(pos) + 1, 600);
  $("#play").onclick = () => { playing = !playing; playState(); };
  function playState() {
    $("#play").classList.toggle("paused", !playing);
    $("#play").setAttribute("aria-label", t(playing ? W.pause : W.play));
    rest();
  }

  addEventListener("keydown", (e) => {
    if (!onHome || e.altKey || e.ctrlKey || e.metaKey) return;
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = Math.round(pos) + by;
    if (row.contains(document.activeElement)) pieces[mod(to, N) % P.length].focus({ preventScroll: true });
    go(to, 600);
  });

  // Mouse wheel and trackpad: up/down also moves sideways, unless the page itself needs to scroll.
  let wheelFrom = null, wheelEnd = 0;
  addEventListener("wheel", (e) => {
    if (!onHome || e.ctrlKey) return;
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const root = document.documentElement;
    if (!sideways && root.scrollHeight > root.clientHeight + 1) return;
    e.preventDefault();
    cancelAnimationFrame(glide); clearTimeout(timer); clearTimeout(wheelEnd);
    if (wheelFrom === null) wheelFrom = pos;
    const px = (sideways ? e.deltaX : e.deltaY) * (e.deltaMode ? 16 : 1);
    pos += Math.max(-0.5, Math.min(0.5, px / (unit * 1.5)));
    draw();
    wheelEnd = setTimeout(() => { const d = pos - wheelFrom; wheelFrom = null; settle(d); }, 130);
  }, { passive: false });

  // Dragging and swiping
  row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
  row.addEventListener("pointerleave", () => { if (hover) { hover = false; rest(); } });
  row.addEventListener("pointerdown", (e) => { if (e.button === 0) drag = { x: e.clientX, from: pos, id: e.pointerId, on: false }; });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.on) {
      if (Math.abs(dx) < 6) return;
      drag.on = true;
      drag.from = pos; drag.x = e.clientX;
      cancelAnimationFrame(glide); clearTimeout(timer);
      row.setPointerCapture(e.pointerId);
      row.classList.add("dragging");
      return;
    }
    pos = drag.from - dx / (unit * 1.5);
    draw();
  });
  let justDragged = false;
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.on) return;
    row.classList.remove("dragging");
    justDragged = true; setTimeout(() => (justDragged = false));
    settle(pos - d.from);
  };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);
  // The first click on a small piece brings it forward; a click on the enlarged piece opens its page.
  // Keyboard users open a piece directly, since moving to it with Tab already enlarges it.
  row.addEventListener("click", (e) => {
    if (justDragged) return e.preventDefault();
    const i = pieces.indexOf(e.target.closest(".piece"));
    const byKeyboard = e.detail === 0, newTab = e.ctrlKey || e.metaKey || e.shiftKey;
    if (i < 0 || byKeyboard || newTab || i === aim) return;
    const arrived = Number.isInteger(pos), picked = performance.now() < holdUntil;
    if (!arrived && !picked && i === mod(Math.round(pos), N)) return; // still enlarged as the row moves on by itself
    e.preventDefault();
    if (!arrived && picked) return; // the piece just picked is on its way, so a quick extra click changes nothing
    holdUntil = performance.now() + 8000;
    go(nearest(i));
  }, true);
  document.addEventListener("visibilitychange", () => { rest(); });

  /* ---------- Pages ---------- */
  const home = $("#home"), page = $("#page");
  let here = null;

  // The full-size view: the picture at a readable size, to scroll, drag or pinch
  const viewer = el("dialog", { className: "viewer" });
  document.body.append(viewer);
  viewer.addEventListener("close", () => viewer.replaceChildren());
  let grab = null;
  viewer.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button || e.target.tagName !== "IMG") return;
    const pan = e.target.parentNode;
    grab = { pan, x: e.clientX + pan.scrollLeft, y: e.clientY + pan.scrollTop };
    pan.setPointerCapture(e.pointerId);
  });
  viewer.addEventListener("pointermove", (e) => { if (grab) grab.pan.scrollTo(grab.x - e.clientX, grab.y - e.clientY); });
  for (const end of ["pointerup", "pointercancel"]) viewer.addEventListener(end, () => (grab = null));

  function fullSizeButton(p, hero) {
    const open = () => {
      const close = el("button", { onclick: () => viewer.close() });
      close.setAttribute("aria-label", t(W.close));
      close.innerHTML = '<svg viewBox="0 0 16 16"><path d="m3 3 10 10M13 3 3 13"/></svg>';
      const pan = el("div", { className: "pan", tabIndex: 0 }, el("img", { src: p.image, alt: t(p.title), draggable: false }));
      viewer.setAttribute("aria-label", t(p.title));
      viewer.replaceChildren(close, pan);
      viewer.showModal();
    };
    hero.classList.add("zoomable");
    hero.onclick = open;
    return el("button", { className: "full-size", textContent: t(W.fullSize), onclick: open });
  }

  // A piece that is a website of its own: its picture and the words below it open the site
  function siteLink(p, hero) {
    hero.classList.add("linked");
    hero.onclick = () => open(p.link, "_blank", "noopener");
    return el("a", { className: "full-size", href: p.link, target: "_blank", rel: "noopener", textContent: t(W.visit) });
  }

  // The website itself, running in place of the picture. Phones are too small for it.
  const wide = matchMedia("(min-width: 1001px)");
  function liveSite(p) {
    const f = el("iframe", { className: "live", src: p.embed, title: t(p.title) });
    // Links inside it open as whole pages, not inside the box
    f.onload = () => { for (const a of f.contentDocument?.querySelectorAll("a[href]") || []) a.target = "_top"; };
    return f;
  }

  function projectPage(p) {
    const paged = P.filter((q) => !q.soon), i = paged.indexOf(p), before = paged[mod(i - 1, paged.length)], after = paged[(i + 1) % paged.length];
    const hero = frame(p, t(p.title), "90vw");
    hero.classList.add("hero");
    const v = hero.querySelector("video");
    if (v) { v.controls = true; v.setAttribute("controlslist", "nodownload"); v.disablePictureInPicture = true; }
    const pair = (k, v) => v ? [el("dt", { textContent: t(W[k]) }), el("dd", { textContent: t(v) })] : [];
    const list = (name, ...keys) => el("dl", { className: name },
      ...keys.filter((k) => t(p[k])).map((k) => el("div", {}, ...pair(k, p[k]))));
    return el("article", { className: "project grid" },
      el("header", {},
        el("p", { className: "type", textContent: t(p.type) }),
        el("h1", { textContent: t(p.title) }),
        el("p", { className: "short", textContent: t(p.description) })),
      list("course", "courseCode", "instructor"),
      p.embed && wide.matches ? liveSite(p) : hero,
      ...(p.link ? [siteLink(p, hero)] : p.image && !p.video ? [fullSizeButton(p, hero)] : []),
      list("facts", "audience", "medium", "date"),
      ...(t(p.about) ? [el("section", { className: "about" }, el("h2", { textContent: t(W.about) }), el("p", { textContent: t(p.about) }))] : []),
      // Each process step: heading, a short text, then the pictures, staggered
      ...(p.process || []).map((s, i) => el("section", { className: `process-step${i ? (i % 2 ? " rule-right" : " rule-left") : ""}` },
        el("h2", { textContent: t(s.label) + t({ en: ":", zh: "：" }) }),
        ...(s.text && t(s.text) ? [el("p", { textContent: t(s.text) })] : []),
        el("div", { className: `stagger of-${s.images.length}` }, ...s.images.map((image) => frame({ image }, t(s.label)))))),
      el("nav", { className: "pager", ariaLabel: t(C.pages.work.title) },
        el("a", { href: `#${before.id}`, textContent: t(W.previous) + t(before.title) }),
        el("a", { href: `#${after.id}`, textContent: t(W.next) + t(after.title) })));
  }

  // The Work page's categories. The choice is kept while people open a piece and come back.
  let shownType = "";
  function workFilter(grid) {
    // Categories come from the works; these three always follow, in this order, even when empty
    const fixed = [W.animation, W.interactivity, W.research];
    const types = new Map([...P.map((p) => p.type).filter((x) => !fixed.some((f) => f.en === x.en)), ...fixed].map((x) => [x.en, x]));
    const empty = el("p", { className: "empty", textContent: t(W.comingSoon) });
    const buttons = ["", ...types.keys()].map((key) => {
      const b = el("button", { type: "button", textContent: t(key ? types.get(key) : W.all) });
      b.onclick = () => { shownType = key; apply(); };
      return [key, b];
    });
    const apply = () => {
      for (const [key, b] of buttons) b.setAttribute("aria-pressed", key === shownType);
      grid.querySelectorAll("a").forEach((a, i) => { a.hidden = !!shownType && P[i].type.en !== shownType; });
      empty.hidden = !shownType || P.some((p) => p.type.en === shownType);
    };
    apply();
    const bar = el("div", { className: "filter" }, ...buttons.map(([, b]) => b), empty);
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", t(W.filter));
    return bar;
  }

  function workGrid() {
    return el("div", { className: "work" }, ...P.map((p) => {
      const a = el("a", { href: `#${p.id}` }, frame(thumb(p)));
      a.setAttribute("aria-label", `${t(p.title)}, ${t(p.type)}`);
      const v = a.querySelector("video");
      if (v && !still.matches) v.autoplay = true;
      return veil(a, p);
    }));
  }

  // The contact form. What was typed is kept while people change page or language.
  const note = { subject: "", email: "", message: "" };
  function touchForm() {
    const email = el("input", { id: "touch-email", type: "email", name: "email", autocomplete: "email", required: true, value: note.email, placeholder: t(W.yourEmail), ariaLabel: t(W.yourEmail) });
    const subject = el("input", { id: "touch-subject", name: "subject", required: true, value: note.subject, placeholder: t(W.yourSubject), ariaLabel: t(W.yourSubject) });
    const message = el("textarea", { id: "touch-message", name: "message", required: true, value: note.message, placeholder: t(W.yourMessage), ariaLabel: t(W.yourMessage) });
    const send = el("button", { type: "submit", textContent: t(W.send) });
    const status = el("output");
    const form = el("form", { className: "touch" },
      el("h2", { textContent: t(W.touch) }), el("div", { className: "pair" }, subject, email), message,
      el("div", {}, send, status));
    form.oninput = () => { note.subject = subject.value; note.email = email.value; note.message = message.value; };
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!C.formUrl) { status.textContent = t(W.notConnected); return; }
      send.disabled = true;
      status.textContent = t(W.sending);
      let ok = false;
      try {
        ok = (await fetch(C.formUrl, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })).ok;
      } catch {}
      send.disabled = false;
      status.textContent = t(ok ? W.sent : W.notSent);
      if (ok) { form.reset(); subject.value = email.value = message.value = note.subject = note.email = note.message = ""; }
    };
    return form;
  }

  // About and Contact: their own two-column sheets
  const sideRole = () => el("p", { className: "side-role", textContent: t(C.jobTitle) });
  const foot = () => el("section", { className: "foot" }, el("p", { className: "tagline", textContent: t(C.tagline) }), icons);
  const draft = {};
  function contactForm() {
    const field = (tag, name, label, extra) => {
      const f = el(tag, { id: `contact-${name}`, name, value: draft[name] || "", placeholder: t(label), ariaLabel: t(label), ...extra });
      f.oninput = () => { draft[name] = f.value; };
      return f;
    };
    const send = el("button", { type: "submit", textContent: t(W.send) }), status = el("output");
    const form = el("form", { className: "touch full" },
      field("input", "first_name", W.firstName, { autocomplete: "given-name" }),
      field("input", "last_name", W.lastName, { autocomplete: "family-name" }),
      field("input", "subject", W.subject, { required: true }),
      field("input", "email", W.emailRequired, { type: "email", autocomplete: "email", required: true }),
      field("textarea", "message", W.messageRequired, { required: true }),
      el("div", {}, send, status));
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!C.formUrl) { status.textContent = t(W.notConnected); return; }
      send.disabled = true;
      status.textContent = t(W.sending);
      let ok = false;
      try {
        ok = (await fetch(C.formUrl, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })).ok;
      } catch {}
      send.disabled = false;
      status.textContent = t(ok ? W.sent : W.notSent);
      if (ok) { form.reset(); for (const k in draft) delete draft[k]; for (const f of form.querySelectorAll("input, textarea")) f.value = ""; }
    };
    return form;
  }
  function aboutSheet(s) {
    return el("div", { className: "sheet about-sheet" },
      sideRole(),
      el("div", { className: "sheet-left" },
        el("img", { src: s.photo, alt: t(s.name), width: 900, height: 900 }),
        el("p", { className: "spare", textContent: t(s.spare) })),
      el("div", { className: "sheet-right" },
        el("p", { className: "kicker", textContent: t(s.kicker) }),
        el("h1", { textContent: t(s.name) }),
        ...s.education.map((e) => el("p", { className: "school" }, el("strong", { textContent: t(e.degree) }), el("span", { textContent: t(e.school) }))),
        el("p", { className: "bio", textContent: t(s.intro) })));
  }
  function contactSheet(s) {
    return el("div", { className: "sheet contact-sheet" },
      sideRole(),
      el("div", { className: "sheet-left" },
        el("p", { className: "mail" }, t(W.mailBefore), el("a", { href: "mailto:chxtao8@gmail.com", textContent: "chxtao8@gmail.com" }), t(W.mailAfter)),
        contactForm()),
      el("div", { className: "sheet-right" },
        el("p", { className: "kicker", textContent: t(s.kicker) }),
        el("h1", { textContent: t(s.headline) }),
        el("ul", {}, ...s.services.map((x) => el("li", { textContent: t(x) })))));
  }

  function alignSheet() {
    const sheet = page.querySelector(".sheet"), name = $(".top .name");
    if (!sheet) return;
    const right = name.getBoundingClientRect().right - parseFloat(getComputedStyle(name).letterSpacing || 0);
    sheet.style.setProperty("--logo", `${right - sheet.getBoundingClientRect().left}px`);
  }
  document.fonts.ready.then(alignSheet);
  addEventListener("resize", alignSheet);

  // The last section of every page but the main one: form, page links, slogan and the main page's icons
  const icons = $(".corner");
  const endRow = () => el("section", { className: "end intro grid" },
    touchForm(),
    el("nav", { className: "links", ariaLabel: t(W.touch) },
      ...Object.keys(C.pages).map((k) => el("a", { href: `#${k}`, textContent: t(C.pages[k].title) }))),
    el("p", { className: "tagline", textContent: t(C.tagline) }),
    icons);

  const toTop = el("button", { id: "to-top" });
  toTop.innerHTML = '<svg viewBox="0 0 16 16"><path d="m3 10 5-5 5 5"/></svg>';
  toTop.onclick = () => scrollTo({ top: 0, behavior: still.matches ? "auto" : "smooth" });
  const scrolled = () => document.body.classList.toggle("scrolled", !onHome && scrollY > 120);
  addEventListener("scroll", scrolled, { passive: true });

  const seen = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }, { rootMargin: "0px 0px -40px 0px" });
  function reveal() {
    seen.disconnect();
    if (still.matches) return;
    for (const x of page.querySelectorAll(".project > :not(header, .course, .hero), .work a, .end")) {
      x.classList.add("reveal");
      seen.observe(x);
    }
  }

  function render(id) {
    const p = P.find((q) => q.id === id && !q.soon), s = !p && Object.hasOwn(C.pages, id) && C.pages[id];
    onHome = !p && !s;
    pieces.forEach((a, i) => {
      a.setAttribute("aria-label", `${t(slots[i].title)}, ${t(slots[i].type)}`);
      veil(a, slots[i]);
    });
    home.hidden = !onHome;
    page.hidden = onHome;
    $(".home .intro").append(icons);
    toTop.setAttribute("aria-label", t(W.backToTop));
    page.replaceChildren();
    if (p) page.append(el("div", { className: "scroller" }, projectPage(p), toTop));
    if (id === "work") page.append(el("h1", { className: "sr", textContent: t(s.title) }), el("div", { className: "scroller" }, ...((grid) => [workFilter(grid), grid])(workGrid()), toTop));
    const sheet = !p && s && (id === "about" ? aboutSheet : id === "contact" ? contactSheet : null);
    page.classList.toggle("sheet-page", !!sheet);
    if (sheet) page.append(sheet(s), foot());
    else if (!onHome) page.append(endRow());
    if (sheet) alignSheet();
    reveal();
    const site = `${t(C.firstName)} ${t(C.lastName)}`;
    document.title = p || s ? `${t((p || s).title)} | ${site}` : `${site} ${t(W.portfolio)}`;
    for (const a of document.querySelectorAll(".top .home-link, .top nav a")) {
      a.hash === `#${onHome ? "home" : id}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    }
    if (onHome) measure();
    rest();
    here = onHome ? "home" : id;
    scrolled();
  }

  // Finds a project's picture in the row or in the Work grid
  function pictureOf(i) {
    if (here === "work") return page.querySelectorAll(".work a")[i];
    if (here !== "home") return null;
    const same = pieces.filter((_, k) => k % P.length === i);
    return same.find((a) => +a.style.opacity > 0.5) || same[0];
  }

  // The clicked picture grows into its page, and shrinks back on return.
  function route() {
    const id = decodeURIComponent(location.hash.slice(1)) || "home", was = here;
    openMenu(false);
    if (id === was) return;
    if (viewer.open) viewer.close();
    const from = P.findIndex((p) => p.id === was), to = P.findIndex((p) => p.id === id);
    cancelAnimationFrame(glide);
    if (from >= 0) pos = from;
    const change = () => {
      render(id);
      scrollTo(0, 0);
      (onHome ? home : page).focus({ preventScroll: true });
      if (here === "work" && from >= 0) pictureOf(from).scrollIntoView({ block: "nearest" });
    };
    if (!document.startViewTransition || still.matches || (from < 0 && to < 0)) return change();
    const start = to >= 0 && pictureOf(to);
    if (start) start.style.viewTransitionName = "piece";
    let end = null;
    const move = document.startViewTransition(() => {
      if (start) start.style.viewTransitionName = "";
      change();
      end = from >= 0 && pictureOf(from);
      if (end) end.style.viewTransitionName = "piece";
    });
    move.finished.finally(() => { if (end) end.style.viewTransitionName = ""; });
  }
  addEventListener("hashchange", route);

  $("#lang").onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("lang", lang); } catch {}
    const y = scrollY;
    fixedText();
    shown = -1;
    render(here);
    scrollTo(0, y);
    $("#lang").focus({ preventScroll: true });
    playState();
  };
  new ResizeObserver(() => { if (onHome) measure(); }).observe(row);

  render(decodeURIComponent(location.hash.slice(1)) || "home");
  playState();
}
