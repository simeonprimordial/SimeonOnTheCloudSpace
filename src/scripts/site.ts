const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
(window as unknown as { __siteReady: boolean }).__siteReady = true;
const root = document.documentElement;
if (finePointer) root.classList.add("fine");

const $$ = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) => Array.from(scope.querySelectorAll<T>(sel));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const CURTAIN = "simeon-curtain";
function makeCurtain(label: string) {
  const c = document.createElement("div");
  c.className = "curtain";
  c.setAttribute("aria-hidden", "true");
  const t = document.createElement("span");
  t.textContent = label;
  c.append(t);
  document.body.append(c);
  return c;
}
if (!reduce) {
  try {
    const label = sessionStorage.getItem(CURTAIN);
    if (label) {
      sessionStorage.removeItem(CURTAIN);
      const c = makeCurtain(label);
      c.classList.add("is-cover");
      requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.add("is-leave"); }));
      setTimeout(() => c.remove(), 1100);
    }
  } catch { /* storage blocked */ }
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.("a");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    const href = a.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || a.hasAttribute("download")) return;
    const to = new URL(a.href, location.href);
    if (to.origin !== location.origin || (to.pathname === location.pathname && to.hash)) return;
    e.preventDefault();
    const words: Record<string, string> = { "": "Home", work: "Work", about: "About", cv: "CV" };
    const rest = to.pathname.replace(import.meta.env.BASE_URL, "").replace(/\/$/, "");
    const label = rest.startsWith("work/") ? (a.querySelector("h3, b")?.textContent?.trim() || "Case study") : (words[rest] ?? "Loading");
    try { sessionStorage.setItem(CURTAIN, label); } catch { /* ignore */ }
    const c = makeCurtain(label);
    requestAnimationFrame(() => c.classList.add("is-enter"));
    setTimeout(() => { location.href = a.href; }, 620);
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) $$(".curtain").forEach((c) => c.remove()); });
}

$$("[data-words]").forEach((el) => {
  const text = el.textContent || "";
  el.setAttribute("aria-label", text.trim());
  el.textContent = "";
  text.trim().split(/\s+/).forEach((w, i, all) => {
    const outer = document.createElement("span");
    outer.className = "w";
    outer.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.textContent = w;
    inner.style.setProperty("--i", String(i));
    outer.append(inner);
    el.append(outer);
    if (i < all.length - 1) el.append(" ");
  });
  el.setAttribute("data-reveal", "");
});

const progress = document.querySelector<HTMLElement>("[data-progress]");
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    menuBtn?.classList.toggle("is-shown", y > Math.min(window.innerHeight * 0.6, 520));
    if (progress) {
      const max = root.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
    }
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (menuBtn && menu) {
  const setOpen = (open: boolean) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    root.classList.toggle("menu-open", open);
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("is-open")); menu.querySelector("a")?.focus({ preventScroll: true }); }
    else { menu.classList.remove("is-open"); setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduce ? 0 : 650); }
  };
  menuBtn.addEventListener("click", () => setOpen(menuBtn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target === menu) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setOpen(false); menuBtn.focus(); } });
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

const clocks = $$("[data-lagos-time]");
if (clocks.length) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", hour12: false });
  const tick = () => { const t = f.format(new Date()) + " WAT"; clocks.forEach((c) => { c.textContent = t; }); };
  tick();
  setInterval(tick, 20000);
}

function format(n: number, dec: number) {
  return n.toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function runCounter(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const to = Number(el.dataset.count);
  const dec = Number(el.dataset.decimals || 0);
  const pre = el.dataset.prefix || "";
  const suf = el.dataset.suffix || "";
  const final = pre + format(to, dec) + suf;
  if (reduce) { el.textContent = final; return; }
  const dur = 1500;
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = k < 1 ? pre + format(to * e, dec) + suf : final;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const reveal = (el: Element) => {
  el.classList.add("is-in");
  $$("[data-count]", el).forEach(runCounter);
  if ((el as HTMLElement).dataset.count) runCounter(el as HTMLElement);
};
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { reveal(en.target); io.unobserve(en.target); }
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  $$("[data-reveal]").forEach((el) => io.observe(el));
  const cio = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { runCounter(en.target as HTMLElement); cio.unobserve(en.target); }
  }, { threshold: 0.4 });
  $$("[data-count]").forEach((el) => { if (!el.closest("[data-reveal]")) cio.observe(el); });
} else {
  $$("[data-reveal]").forEach(reveal);
  $$("[data-count]").forEach(runCounter);
}

$$("[data-marquee]").forEach((track) => {
  if (reduce) return;
  let x = 0, dir = -1, boost = 0, lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const dy = y - lastY;
    if (dy) dir = dy > 0 ? -1 : 1;
    boost = Math.min(14, boost + Math.abs(dy) * 0.08);
    lastY = y;
  }, { passive: true });
  const loop = () => {
    const unit = track.scrollWidth / 4;
    x += dir * (0.06 + boost * 0.02) * (unit / 100);
    boost *= 0.92;
    if (x <= -unit) x += unit;
    if (x > 0) x -= unit;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
});

if (finePointer && !reduce) {
  $$("[data-magnetic]").forEach((el) => {
    const inner = el.firstElementChild as HTMLElement | null;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.28}px, ${dy * 0.32}px)`;
      if (inner) inner.style.transform = `translate(${dx * 0.12}px, ${dy * 0.14}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
      if (inner) inner.style.transform = "";
    });
  });
}

if (finePointer) {
  $$("[data-rows-wrap]").forEach((wrap) => {
    const preview = wrap.querySelector<HTMLElement>("[data-preview]")!;
    const slides = wrap.querySelector<HTMLElement>("[data-slides]")!;
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false, active = false;
    const loop = () => {
      cx = lerp(cx, tx, reduce ? 1 : 0.14);
      cy = lerp(cy, ty, reduce ? 1 : 0.14);
      preview.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (active || Math.abs(cx - tx) > 0.5 || Math.abs(cy - ty) > 0.5) requestAnimationFrame(loop);
      else running = false;
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    $$<HTMLElement>(".row", wrap).forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        if (!active) { cx = tx = e.clientX; cy = ty = e.clientY; }
        active = true;
        wrap.classList.add("is-hovering");
        row.classList.add("is-hot");
        preview.classList.add("is-on");
        slides.style.transform = `translateY(${-Number(row.dataset.i) * 100}%)`;
        kick();
      });
      row.addEventListener("pointerleave", () => row.classList.remove("is-hot"));
    });
    wrap.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; kick(); });
    wrap.querySelector(".rows")!.addEventListener("pointerleave", () => {
      active = false;
      wrap.classList.remove("is-hovering");
      preview.classList.remove("is-on");
    });
  });
}

$$("[data-lens]").forEach((lens) => {
  const scope = document.querySelector(lens.dataset.lens!) || document;
  const noun = lens.dataset.noun || "projects";
  const count = lens.querySelector<HTMLElement>("[data-lens-count]");
  const buttons = $$<HTMLButtonElement>("[data-role]", lens);
  const apply = (role: string) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.role === role)));
    const items = $$("[data-roles]", scope);
    items.forEach((i) => {
      const ok = role === "all" || (i.dataset.roles || "").split(" ").includes(role);
      i.classList.toggle("is-out", !ok);
    });
    const rows = items.filter((i) => i.classList.contains("row"));
    const hits = rows.filter((i) => !i.classList.contains("is-out")).length;
    if (count) count.textContent = role === "all" ? "" : `${hits} of ${rows.length} ${noun}`;
    const hasHits = items.some((i) => !i.classList.contains("is-out"));
    lens.closest("section")?.querySelectorAll<HTMLElement>("[data-lens-empty]").forEach((empty) => {
      empty.hidden = hasHits;
    });
  };
  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.role!)));
});

const viewRoot = document.querySelector<HTMLElement>("[data-view-root]");
if (viewRoot) {
  const vb = $$<HTMLButtonElement>("[data-view]");
  vb.forEach((b) => b.addEventListener("click", () => {
    vb.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    viewRoot.dataset.viewRoot = b.dataset.view!;
    $$("[data-reveal]", viewRoot).forEach(reveal);
  }));
}

$$("[data-flow]").forEach((flow) => {
  const name = flow.querySelector<HTMLElement>("[data-flow-name]")!;
  const detail = flow.querySelector<HTMLElement>("[data-flow-detail]")!;
  const panel = name.parentElement!;
  const idx = flow.querySelector<HTMLElement>("[data-flow-idx]");
  const buttons = $$<HTMLButtonElement>("button[data-name]", flow);
  const total = String(buttons.length).padStart(2, "0");
  const select = (b: HTMLButtonElement) => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const at = buttons.indexOf(b);
    buttons.forEach((x, i) => { x.setAttribute("aria-pressed", String(x === b)); x.dataset.done = String(i < at); });
    flow.style.setProperty("--progress", String(at / buttons.length));
    if (idx) idx.textContent = `${b.dataset.step} / ${total}`;
    name.textContent = b.dataset.name!;
    detail.textContent = b.dataset.detail!;
    panel.classList.remove("is-swap");
    void panel.offsetWidth;
    panel.classList.add("is-swap");
  };
  buttons.forEach((b) => {
    b.addEventListener("click", () => select(b));
    if (finePointer) b.addEventListener("mouseenter", () => select(b));
  });
});

const zooms = $$<HTMLButtonElement>("[data-zoom]");
if (zooms.length) {
  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<div class="lightbox__frame"><img alt="" /></div><div class="lightbox__bar"><span></span><button type="button" class="pill pill--ink"><span>Close</span></button></div>';
  document.body.append(dlg);
  const img = dlg.querySelector("img")!;
  const cap = dlg.querySelector("span")!;
  dlg.querySelector("button")!.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  zooms.forEach((z) => z.addEventListener("click", () => {
    img.src = z.dataset.zoom!;
    img.alt = z.dataset.alt || "";
    cap.textContent = z.dataset.alt || "";
    dlg.showModal();
  }));
}

const tocLinks = $$<HTMLAnchorElement>("[data-toc] a");
if (tocLinks.length && "IntersectionObserver" in window) {
  const map = new Map(tocLinks.map((a) => [a.hash.slice(1), a]));
  const tio = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) {
      tocLinks.forEach((a) => a.classList.remove("is-active"));
      map.get(en.target.id)?.classList.add("is-active");
    }
  }, { rootMargin: "-20% 0px -70% 0px" });
  map.forEach((_, id) => { const h = document.getElementById(id); if (h) tio.observe(h); });
}

$$<HTMLButtonElement>("[data-copy]").forEach((b) => {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      const label = b.querySelector("[data-copy-label]");
      const old = label?.textContent;
      b.dataset.copied = "true";
      if (label) label.textContent = "Copied. Talk soon";
      setTimeout(() => { b.dataset.copied = "false"; if (label && old) label.textContent = old; }, 2200);
    } catch { window.location.href = "mailto:" + b.dataset.copy; }
  });
});
