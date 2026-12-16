/**
 * Behaviour of one hero review card, in plain DOM code.
 * data-demo-delay on the card holds back its start (side cards start a little later).
 * The markup comes from ReviewDemo.tsx (all replies are rendered in full, so the card makes sense without JS).
 * Kept framework-free so the static preview can run the same code.
 */
export function runReviewDemo(root: HTMLElement): () => void {
  const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-demo-slide]"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-demo-dot]"));
  const next = root.querySelector<HTMLButtonElement>("[data-demo-next]");
  const left = root.querySelector<HTMLElement>("[data-demo-left]");
  const status = root.querySelector<HTMLElement>("[data-demo-status]");
  if (slides.length === 0) return () => {};

  const delay = Number(root.dataset.demoDelay) || 0;
  // Reduced motion, or a weak device / data saver (data-lite on <html>, set in layout.tsx):
  // no typing and no autoplay, every example is shown already answered.
  const reduce =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.hasAttribute("data-lite");
  const texts = slides.map((s) => s.querySelector<HTMLElement>("[data-demo-reply]")?.textContent ?? "");
  const answered = new Set<number>();
  let current = 0;
  let autoplay = !reduce;
  let timers: number[] = [];

  const later = (fn: () => void, ms: number) => {
    timers.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.forEach((t) => window.clearTimeout(t));
    timers = [];
  };

  const updateCounter = () => {
    const n = slides.length - answered.size;
    if (left) left.textContent = String(n);
    if (status) status.dataset.all = n === 0 ? "true" : "false";
  };

  const setReply = (i: number, text: string) => {
    const el = slides[i].querySelector<HTMLElement>("[data-demo-reply]");
    if (el) el.textContent = text;
  };

  const finish = (i: number) => {
    setReply(i, texts[i]);
    slides[i].dataset.state = "done";
    answered.add(i);
    updateCounter();
    if (autoplay) {
      const last = i === slides.length - 1;
      later(() => {
        if (last) reset();
        show(last ? 0 : i + 1);
      }, last ? 4200 : 3200);
    }
  };

  const type = (i: number) => {
    const full = texts[i];
    let pos = 0;
    slides[i].dataset.state = "typing";
    const step = () => {
      pos = Math.min(full.length, pos + 2);
      setReply(i, full.slice(0, pos));
      if (pos < full.length) later(step, 28);
      else finish(i);
    };
    step();
  };

  function show(i: number) {
    clearTimers();
    current = i;
    activate(i);
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
    if (answered.has(i) || reduce) {
      finish(i);
      return;
    }
    slides[i].dataset.state = "thinking";
    setReply(i, "");
    later(() => type(i), 900);
  }

  // Inactive reviews stay in the grid cell (invisible), so the card height never changes.
  function activate(i: number) {
    slides.forEach((s, k) => {
      s.dataset.active = k === i ? "true" : "false";
      if (k === i) s.removeAttribute("aria-hidden");
      else s.setAttribute("aria-hidden", "true");
    });
  }

  function reset() {
    answered.clear();
    slides.forEach((s, k) => {
      s.dataset.state = "waiting";
      setReply(k, "");
    });
    updateCounter();
  }

  const onDot = (e: Event) => {
    const i = Number((e.currentTarget as HTMLElement).dataset.demoDot);
    autoplay = false;
    show(i);
  };
  const onNext = () => {
    autoplay = false;
    show((current + 1) % slides.length);
  };
  dots.forEach((d) => d.addEventListener("click", onDot));
  next?.addEventListener("click", onNext);

  let io: IntersectionObserver | null = null;
  let started = false;
  let onScreen = false;
  const resume = () => {
    if (onScreen && !document.hidden) show(current);
  };
  const onVisibility = () => {
    if (document.hidden) clearTimers();
    else if (started) resume();
  };
  if (reduce) {
    slides.forEach((_, k) => answered.add(k));
    show(0);
  } else {
    reset();
    activate(0);
    // Start when the card is on screen, so the visitor sees the reply being written.
    // Off screen or in a background tab the card stops and picks up again when it is back.
    io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible === onScreen) return;
        onScreen = visible;
        if (!visible) {
          clearTimers();
        } else if (!started) {
          started = true;
          later(() => show(0), 600 + delay);
        } else {
          resume();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    document.addEventListener("visibilitychange", onVisibility);
  }

  return () => {
    clearTimers();
    io?.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    dots.forEach((d) => d.removeEventListener("click", onDot));
    next?.removeEventListener("click", onNext);
  };
}
