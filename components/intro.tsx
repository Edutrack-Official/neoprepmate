/** Opening: the app tile pops, the N-arrow draws itself, the name rises, then a circle wipe opens the page. Pure CSS. */
export function Intro() {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[500] grid place-items-center bg-night">
      <div className="dots absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center">
        <div className="intro-tile grid h-28 w-28 place-items-center rounded-[30px] bg-teal shadow-[0_30px_80px_-20px_rgb(244_165_28/0.45)] sm:h-32 sm:w-32">
          <svg viewBox="0 0 1024 1024" className="h-20 w-20 sm:h-24 sm:w-24">
            <g fill="none" stroke="#F4A51C" strokeWidth="96" strokeLinecap="round" strokeLinejoin="round">
              <path className="intro-path" pathLength={1} d="M357 700 V400 L667 700 V300" />
              <path className="intro-path" pathLength={1} d="M577 390 L667 300 L757 390" style={{ animationDelay: "1.05s", animationDuration: "0.4s" }} />
            </g>
          </svg>
        </div>
        <div className="mt-7 overflow-hidden py-1">
          <p className="intro-word display text-5xl text-on-dark sm:text-6xl">
            Neo<span className="text-marigold">Prep</span>Mate
          </p>
        </div>
        <div className="overflow-hidden">
          <p className="intro-tag mono mt-2 text-on-dark-muted">Prep made for you.</p>
        </div>
      </div>
    </div>
  );
}
