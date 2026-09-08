import { motion } from "framer-motion";
import {
  X,
  Check,
  Clock3,
  Target,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Reveal,
  Stagger,
  StaggerItem,
} from "./ui";

const before = [
  "2–3 hours across The Hindu, IE, PIB and YouTube",
  "Guessing which stories matter for your exam",
  "Notes scattered across apps and notebooks",
  "Monthly PDFs from coaching arrive 10 days late",
];

const after = [
  "One 10-minute brief, delivered by 6 AM",
  "Every story scored against your syllabus & PYQs",
  "Auto-filed topic-wise, searchable forever",
  "Compilation ready on the 1st—downloadable, printable",
];

const benefits = [
  {
    icon: Clock3,
    title: "Save 2+ hours a day",
    desc: "Redirect that time into optional, answer writing or mocks—where marks are actually won.",
  },
  {
    icon: Target,
    title: "Study only what's asked",
    desc: "Our PYQ model surfaces the 8% of news that generates 90% of current-affairs questions.",
  },
  {
    icon: TrendingUp,
    title: "Measurable improvement",
    desc: "Aspirants improve daily-MCQ accuracy by an average of 23 points within six weeks.",
  },
  {
    icon: ShieldCheck,
    title: "Fact-checked by humans",
    desc: "A team of ex-aspirants and subject editors verifies every brief before it ships. No hallucinations, ever.",
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-white sm:py-28"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.18),transparent_55%)]" />

        <div className="absolute inset-0 grid-pattern opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

        <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-600/20 blur-3xl animate-blob" />

        <div className="absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-saffron-500/15 blur-3xl animate-blob [animation-delay:-9s]" />
      </div>

      <Container className="relative">
        <SectionHeading
          light
          eyebrow="Why Samachar.AI"
          title={
            <>
              The old way costs you{" "}
              <span className="bg-gradient-to-r from-saffron-400 to-amber-300 bg-clip-text text-transparent">
                700 hours a year.
              </span>{" "}
              Take them back.
            </>
          }
          description="That's the time an average aspirant spends reading newspapers between two prelims. Most of it never appears in the paper."
        />

        {/* Comparison */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30">
                  <X className="h-[18px] w-[18px]" />
                </span>

                <h3 className="text-lg font-bold text-white">
                  Without Samachar.AI
                </h3>
              </div>

              <ul className="mt-6 space-y-4">
                {before.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[15px] text-slate-300"
                  >
                    <X className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose-400/80" />

                    <span className="line-through decoration-slate-500/60 decoration-1">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-600/30 via-brand-900/30 to-transparent p-7 shadow-[0_0_80px_-20px_rgba(99,102,241,0.6)] backdrop-blur-sm">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent"
              />

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30">
                  <Check className="h-[18px] w-[18px]" />
                </span>

                <h3 className="text-lg font-bold text-white">
                  With Samachar.AI
                </h3>
              </div>

              <ul className="mt-6 space-y-4">
                {after.map((a, i) => (
                  <motion.li
                    key={a}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.25 + i * 0.1,
                      duration: 0.5,
                    }}
                    className="flex items-start gap-3 text-[15px] text-white"
                  >
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-400" />

                    {a}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Image + benefits */}
        <div className="mt-20 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-500/30 to-saffron-500/20 blur-2xl"
            />

            <div className="group relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src="/images/aspirant.jpg"
                alt="An aspirant studying her morning brief on Samachar.AI"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

              <div className="absolute inset-x-4 bottom-4 rounded-2xl glass-dark p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-300">
                      Today's streak
                    </p>

                    <p className="font-display text-xl font-bold">
                      🔥 47 days
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-300">
                      MCQ accuracy
                    </p>

                    <p className="font-display text-xl font-bold text-emerald-300">
                      84%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => {
              const Icon = b.icon;

              return (
                <StaggerItem key={b.title}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>

                    <h3 className="mt-5 text-base font-bold text-white">
                      {b.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {b.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}