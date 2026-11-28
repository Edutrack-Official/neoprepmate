import { Logo } from "@/components/ui/logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  const c = site.company;
  return (
    <footer className="relative overflow-hidden bg-night pb-10 pt-20 text-on-dark-muted">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">NEET preparation for Class 11, Class 12 and repeaters — 20 minutes a day, with a plan, a mentor and mocks that feel like the real thing.</p>
          </div>
          <div>
            <p className="mono text-marigold">Explore</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-marigold">App</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {[
                ["Start free", site.signUp],
                ["Log in", site.signIn],
                ["Prices", site.pricing],
                ["Terms", `${site.app}/terms`],
                ["Refunds", `${site.app}/refunds`],
                ["Privacy", `${site.app}/privacy`],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-marigold">Contact</p>
            <ul className="mt-4 grid gap-2 text-sm">
              <li>
                <a href={`mailto:${c.email}`} className="transition-colors hover:text-white">
                  {c.email}
                </a>
              </li>
              <li>
                <a href={`tel:${c.tel}`} className="transition-colors hover:text-white">
                  {c.phone}
                </a>
              </li>
              <li>{c.hours}</li>
              <li>{c.address}</li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="display mt-16 select-none text-center text-[clamp(3.5rem,15.5vw,14rem)] leading-[0.85] text-white/[0.05]">
          Neo<span className="text-marigold/20">Prep</span>Mate
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {c.legalName} · GSTIN {c.gstin}
          </p>
          <p>NEET is conducted by the National Testing Agency. NeoPrepMate is not affiliated with NTA.</p>
        </div>
      </div>
    </footer>
  );
}
