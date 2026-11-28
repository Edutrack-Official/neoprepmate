/** The app's drawn pieces: the daily kolam (20 dots), the streak flame. Same artwork as the app (src/ui/art.tsx). */

const KOLAM_PATH =
  "M14 14 Q28 2 42 14 Q56 26 70 14 Q84 2 98 14 Q112 26 126 14 C140 14 140 42 126 42 Q112 30 98 42 Q84 54 70 42 Q56 30 42 42 Q28 54 14 42 C0 42 0 70 14 70 Q28 58 42 70 Q56 82 70 70 Q84 58 98 70 Q112 82 126 70 C140 70 140 98 126 98 Q112 86 98 98 Q84 110 70 98 Q56 86 42 98 Q28 110 14 98";

const KOLAM_DOTS = (() => {
  const out: { x: number; y: number }[] = [];
  for (let r = 0; r < 4; r++) {
    const cols = r % 2 ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4];
    cols.forEach((c) => out.push({ x: 14 + c * 28, y: 14 + r * 28 }));
  }
  return out;
})();

export function Kolam({ done, className, onDark = false }: { done: number; className?: string; onDark?: boolean }) {
  const line = onDark ? "rgba(251,248,242,0.5)" : "#0e5e5a";
  return (
    <svg viewBox="0 0 140 112" className={className} role="img" aria-label={`${done} of 20 done`}>
      <path d={KOLAM_PATH} fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round" />
      {KOLAM_DOTS.map((d, i) =>
        i < done ? (
          <circle key={i} cx={d.x} cy={d.y} r={5} fill="#f4a51c" style={{ transition: "r .4s" }} />
        ) : (
          <circle key={i} cx={d.x} cy={d.y} r={3.6} fill="none" stroke={onDark ? "rgba(251,248,242,0.7)" : "#0e5e5a"} strokeWidth={1.6} />
        ),
      )}
    </svg>
  );
}

export function Flame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2c1 3.5 5 5.6 5 10.5A5 5 0 0 1 7 12.6c0-2 1-3.4 2.2-4.4.1 1.6.9 2.6 2 3C11 8.5 10.8 5 12 2z" fill="#f4a51c" />
      <path d="M12 21a3 3 0 0 1-3-3c0-1.6 1.2-2.4 2-3.6.3 1 .9 1.6 1.6 1.9.4-.7.6-1.5.6-2.3 1 .9 1.8 2.2 1.8 4A3 3 0 0 1 12 21z" fill="#FFF3D6" />
    </svg>
  );
}
