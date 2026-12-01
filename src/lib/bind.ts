/**
 * Tiny data binding for the animated product mock-ups.
 *
 * A demo is a pure `frame(tick, state)` function. Astro renders one frame as static HTML (so the
 * page is complete without JS and under reduced motion) and marks the changing parts with
 * attributes; in the browser, `apply()` re-renders those parts from a new frame:
 *   data-t="a.b"              text content
 *   data-s="background:a.bg"  style properties ("|" separates several)
 *   data-a="aria-selected:x"  attributes ("|" separates several)
 *   data-c="sl-ring:x"        class toggled on a truthy value ("|" separates several)
 *   data-if="a.on"            element hidden unless truthy
 */
export type Frame = Record<string, unknown>;

export function get(obj: unknown, path: string): any {
  return path.split(".").reduce<any>((o, k) => (o == null ? o : o[k]), obj);
}

const pairs = (spec: string) => spec.split("|").map((p) => {
  const i = p.indexOf(":");
  return [p.slice(0, i), p.slice(i + 1)] as const;
});

/** Server-side helpers: initial values plus the binding attributes, for spreading onto elements. */
export function binder(frame: Frame) {
  const g = (path: string) => get(frame, path);
  return {
    g,
    /** text binding */
    t: (path: string) => ({ "data-t": path }),
    /** style binding with the initial inline style */
    s: (map: Record<string, string>, extra = "") => {
      const spec = Object.entries(map).map(([k, v]) => `${k}:${v}`).join("|");
      const style = Object.entries(map).map(([k, v]) => `${k}: ${g(v)}`).join("; ");
      return { "data-s": spec, style: extra ? `${extra}; ${style}` : style };
    },
    /** attribute binding with initial values */
    a: (map: Record<string, string>) => {
      const out: Record<string, string> = { "data-a": Object.entries(map).map(([k, v]) => `${k}:${v}`).join("|") };
      for (const [k, v] of Object.entries(map)) out[k] = String(g(v));
      return out;
    },
    /** class toggles: returns data-c plus the classes active in this frame */
    c: (map: Record<string, string>, base = "") => ({
      "data-c": Object.entries(map).map(([k, v]) => `${k}:${v}`).join("|"),
      class: [base, ...Object.entries(map).filter(([, v]) => g(v)).map(([k]) => k)].filter(Boolean).join(" "),
    }),
    /** conditional: hidden unless truthy */
    show: (path: string) => ({ "data-if": path, hidden: !g(path) }),
  };
}

/** Client-side: re-render every bound element inside `root` from `frame`. */
export function apply(root: ParentNode, frame: Frame) {
  root.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
    const v = String(get(frame, el.dataset.t!) ?? "");
    if (el.textContent !== v) el.textContent = v;
  });
  root.querySelectorAll<HTMLElement>("[data-s]").forEach((el) => {
    for (const [prop, path] of pairs(el.dataset.s!)) el.style.setProperty(prop, String(get(frame, path)));
  });
  root.querySelectorAll<HTMLElement>("[data-a]").forEach((el) => {
    for (const [attr, path] of pairs(el.dataset.a!)) el.setAttribute(attr, String(get(frame, path)));
  });
  root.querySelectorAll<HTMLElement>("[data-c]").forEach((el) => {
    for (const [cls, path] of pairs(el.dataset.c!)) el.classList.toggle(cls, !!get(frame, path));
  });
  root.querySelectorAll<HTMLElement>("[data-if]").forEach((el) => {
    const hide = !get(frame, el.dataset.if!);
    if (el.hidden !== hide) el.hidden = hide;
  });
}

/**
 * Drive a demo: ticks every `ms` while the page is visible and the root is on screen.
 * Never ticks under prefers-reduced-motion; `render()` still works for clicks.
 */
export function run(root: HTMLElement, ms: number, render: (tick: number) => void, start = 0) {
  let tick = start;
  let timer: number | undefined;
  let onScreen = true;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => {
    const go = !still.matches && onScreen && !document.hidden;
    if (go && timer === undefined) {
      timer = window.setInterval(() => render(++tick), ms);
    } else if (!go && timer !== undefined) {
      clearInterval(timer);
      timer = undefined;
    }
  };
  new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    sync();
  }).observe(root);
  document.addEventListener("visibilitychange", sync);
  still.addEventListener("change", sync);
  return { get tick() { return tick; }, motion: () => !still.matches };
}
