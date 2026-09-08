import { Send } from "lucide-react";
import { Container, Logo } from "./ui";

const XIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.91l-5.02-6.56L4.8 22H1.54l8.02-9.17L1.5 2h7.09l4.54 6.01L18.24 2Zm-1.21 18h1.8L7.05 3.9H5.12L17.03 20Z" />
  </svg>
);

const InstagramIcon = (p) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle
      cx="17.5"
      cy="6.5"
      r="1"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

const YoutubeIcon = (p) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z" />
    <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = (p) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const columns = [
  {
    title: "Product",
    links: [
      "Features",
      "How it works",
      "Pricing",
    ],
  },
  {
    title: "Exams",
    links: [
      "UPSC CSE",
      "SSC CGL / CHSL",
      "IBPS & SBI",
      "RBI Grade B",
      "State PSCs",
      "RRB NTPC",
    ],
  },
  {
    title: "Resources",
    links: [
      "Monthly PDFs",
      "PYQ analysis",
      "Toppers' strategies",
      "High scoring news"
      
    ],
  },
  {
    title: "Company",
    links: [
      "About",
      "Careers",
      "Editorial policy",
      "Contact",
      
    ],
  },
];

const socials = [
  { icon: XIcon, label: "X / Twitter" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: YoutubeIcon, label: "YouTube" },
  { icon: Send, label: "Telegram" },
  { icon: LinkedinIcon, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-slate-50/60">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo />

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              Samachar.AI turns bulk news sources into a 10-minute,
              exam-filtered brief, high scoring for India's government-exam aspirants.
              
            </p>

            <div className="mt-6 flex gap-2">
  {socials.map((s) => {
    const Icon = s.icon;

    return (
      <div
        key={s.label}
        aria-label={s.label}
        title={`${s.label} — coming soon`}
        className="flex h-10 w-10 cursor-default items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400"
      >
        <Icon className="h-[18px] w-[18px]" />
      </div>
    );
  })}
</div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {columns.map((c) => (
              <div key={c.title}>
                <h3 className="text-sm font-bold text-slate-900">
                  {c.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-sm text-slate-600 transition-colors duration-200 hover:text-brand-600"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          

          
        </div>
      </Container>
    </footer>
  );
}