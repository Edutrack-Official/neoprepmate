import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Slow start, slow finish: no sudden jolt when the jump begins or ends. */
const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
/** For the final glide after a long jump: already moving, settles softly. */
const easeOutQuart = (t: number) => 1 - (1 - t) ** 4;

/** Beyond this many screens, animating every pixel is a blur that drags all the
 *  scroll-linked sections along; we cut most of the way and glide the rest. */
const LONG_JUMP_SCREENS = 3;
const GLIDE_SCREENS = 1.4;
const VEIL_MS = 220;

/** Short hops stay snappy, longer ones (up to the long-jump limit) take a little longer. */
function durationFor(distance: number) {
  const screens = Math.abs(distance) / window.innerHeight;
  return Math.min(1.4, Math.max(0.8, 0.7 + screens * 0.22));
}

let veil: HTMLDivElement | null = null;
function getVeil() {
  if (veil?.isConnected) return veil;
  veil = document.createElement("div");
  veil.setAttribute("aria-hidden", "true");
  Object.assign(veil.style, {
    position: "fixed",
    inset: "0",
    zIndex: "70",
    pointerEvents: "none",
    background: "var(--color-night, #0b1020)",
    opacity: "0",
    transition: `opacity ${VEIL_MS}ms cubic-bezier(.4,0,.2,1)`,
  });
  document.body.appendChild(veil);
  return veil;
}

let jumpId = 0;

function glide(lenis: Lenis, el: HTMLElement | null) {
  const target = el ? Math.max(0, el.getBoundingClientRect().top + lenis.scroll + 28) : 0;
  const distance = target - lenis.scroll;
  const screens = Math.abs(distance) / window.innerHeight;
  const opts = { offset: el ? 28 : 0, force: true } as const;

  if (screens <= LONG_JUMP_SCREENS) {
    jumpId++; // cancel any long jump still waiting behind the veil
    if (veil) veil.style.opacity = "0";
    lenis.scrollTo(el ?? 0, { ...opts, duration: durationFor(distance), easing: easeInOutQuart });
    return;
  }

  // Long jump: dip the screen, cut to just short of the section, then glide in.
  const id = ++jumpId;
  const v = getVeil();
  v.style.opacity = "0.92";
  window.setTimeout(() => {
    if (id !== jumpId) return;
    lenis.scrollTo(target - Math.sign(distance) * GLIDE_SCREENS * window.innerHeight, { immediate: true, force: true });
    requestAnimationFrame(() => {
      if (id !== jumpId) return;
      v.style.opacity = "0";
      // Re-measure: the cut may have settled layout (sticky sections, lazy media).
      lenis.scrollTo(el ?? 0, { ...opts, duration: 1.1, easing: easeOutQuart });
    });
  }, VEIL_MS);
}

/** Smooth-scroll to a section by id ("top" scrolls to the very top). Returns false when it is not on this page. */
/** Fired with a tab index to open that tab of the "Inside the app" section. */
export const TOUR_EVENT = "npm:tour";
/** Old section anchors that now live as tabs of "Inside the app". */
const TOUR_TABS: Record<string, number> = { planning: 0, reels: 2, tests: 3, analytics: 3, revision: 4 };

export function scrollToId(id: string): boolean {
  if (id in TOUR_TABS && document.getElementById("app")) {
    window.dispatchEvent(new CustomEvent(TOUR_EVENT, { detail: TOUR_TABS[id] }));
    id = "app";
  }
  const el = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !el) return false;

  const lenis = window.__lenis;
  if (lenis) glide(lenis, el);
  else if (el) el.scrollIntoView({ behavior: "smooth" });
  else window.scrollTo({ top: 0, behavior: "smooth" });

  history.replaceState(null, "", id === "top" ? location.pathname + location.search : `#${id}`);
  return true;
}
