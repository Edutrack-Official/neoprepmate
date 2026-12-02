import { ArrowUpRight, BellOff, Clock, Lock, Mail, MapPin, Phone, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { nav, site } from "@/lib/site";

const APP_LINKS: [string, string][] = [
  ["Start free", site.signUp],
  ["Log in", site.signIn],
  ["Prices", site.pricing],
];

const LEGAL_LINKS: [string, string][] = [
  ["Terms", `${site.app}/terms`],
  ["Refunds", `${site.app}/refunds`],
  ["Privacy", `${site.app}/privacy`],
];

const PROMISES = [
  { icon: RotateCcw, t: "7-day full refund" },
  { icon: Lock, t: "No ads, data never sold" },
  { icon: BellOff, t: "Quiet hours, 10 pm – 6 am" },
];

function Col({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="mono text-marigold">{title}</p>
      <ul className="mt-5 grid gap-3 text-sm">{children}</ul>
    </div>
  );
}

function Item({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
        {children}
        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
      </a>
    </li>
  );
}

export function Footer() {
  const c = site.company;
  return (
    <footer className="relative overflow-hidden bg-night pb-8 pt-16 text-on-dark-muted sm:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-40 [mask-image:linear-gradient(180deg,black,transparent_60%)]" />
        <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-25" />
        <div className="absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-15" />
      </div>

      <div className="wrap relative">
        {/* Help band */}
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-white">
              Questions? We&apos;re <span className="gold-text">happy to help.</span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-marigold" /> {c.hours}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/${c.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#25d366] px-5 py-3 text-sm font-bold text-[#06301a] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </a>
            <a href={`tel:${c.tel}`} className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white/40">
              <Phone className="h-4 w-4 text-marigold" /> {c.phone}
            </a>
            <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white/40">
              <Mail className="h-4 w-4 text-marigold" /> {c.email}
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="display text-3xl text-white">Prep made for you.</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Videos and notes for every chapter, practice every day, real NEET mocks and help made for you, all in one place.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              {["Physics", "Chemistry", "Biology", "Class 11", "Class 12", "Repeaters"].map((t) => (
                <span key={t} className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-white/80">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <Col title="Explore">
            {nav.map((n) => (
              <Item key={n.id} href={`#${n.id}`}>
                {n.label}
              </Item>
            ))}
          </Col>

          <Col title="App">
            {APP_LINKS.map(([l, h]) => (
              <Item key={l} href={h}>
                {l}
              </Item>
            ))}
            <li className="pt-3">
              <p className="mono text-marigold">Policies</p>
            </li>
            {LEGAL_LINKS.map(([l, h]) => (
              <Item key={l} href={h}>
                {l}
              </Item>
            ))}
          </Col>

          <Col title="Our promise" className="col-span-2 lg:col-span-1">
            {PROMISES.map((p) => (
              <li key={p.t} className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/[0.07]">
                  <p.icon className="h-4 w-4 text-marigold" />
                </span>
                {p.t}
              </li>
            ))}
            <li className="flex gap-2.5 pt-2">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/[0.07]">
                <MapPin className="h-4 w-4 text-marigold" />
              </span>
              <span>{c.address}</span>
            </li>
          </Col>
        </div>

        {/* Bottom line */}
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {c.legalName} · GSTIN {c.gstin}
          </p>
          <p>NEET is conducted by the National Testing Agency. We are not affiliated with NTA.</p>
        </div>
      </div>
    </footer>
  );
}
