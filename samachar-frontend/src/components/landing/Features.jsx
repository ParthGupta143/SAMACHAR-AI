import {
  Filter,
  BrainCircuit,
  ListChecks,
  CalendarClock,
  Languages,
  LineChart,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "./ui";

import { cn } from "../../utils/cn";

const features = [
  {
    icon: Filter,
    title: "Exam-aware filtering",
    desc: "Every story is scored against the official syllabus of your exam—UPSC GS papers, SSC GK, Banking GA, State PSC—so low-yield news never reaches you.",
    accent: "from-brand-500 to-violet-500",
    span: "lg:col-span-2",
  },
  {
    icon: BrainCircuit,
    title: "PYQ-trained relevance engine",
    desc: "Trained on 15 years of previous-year questions to predict what examiners actually ask.",
    accent: "from-saffron-500 to-amber-500",
  },
  {
    icon: ListChecks,
    title: "Daily MCQs & mains points",
    desc: "Each brief ships with 10 prelims-style MCQs and 3 mains-ready arguments you can lift straight into answers.",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    icon: CalendarClock,
    title: "Monthly compilations",
    desc: "Auto-generated, topic-wise PDFs for revision—no more stitching together 30 days of notes the night before.",
    accent: "from-sky-500 to-cyan-500",
  },
  {
    icon: Languages,
    title: "Hindi & English, same depth",
    desc: "Native-quality Hindi briefs with exam terminology intact—not machine-translated afterthoughts.",
    accent: "from-rose-500 to-pink-500",
  },
  {
    icon: LineChart,
    title: "Weak-area tracking",
    desc: "See which GS topics you keep missing in MCQs and get extra stories surfaced there automatically.",
    accent: "from-violet-500 to-fuchsia-500",
    span: "lg:col-span-2",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      {/* Background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 dot-pattern [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] opacity-70"
      />

      <Container>
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything you need to master current affairs—
              <span className="text-gradient">
                without the noise
              </span>
            </>
          }
          description="Newspapers are written for citizens. Samachar.AI is written for candidates. Every feature exists to move you closer to the cut-off."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <StaggerItem
                key={feature.title}
                className={cn(
                  "group relative",
                  feature.span
                )}
              >
                <article className="relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-[0_24px_60px_-20px_rgba(79,70,229,0.28)]">
                  
                  {/* Decorative glow */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30",
                      feature.accent
                    )}
                  />

                  {/* Icon */}
                  <div
                    className={cn(
                      "relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-4deg]",
                      feature.accent
                    )}
                  >
                    <Icon className="h-[1.375rem] w-[1.375rem]" />
                  </div>

                  {/* Title */}
                  <h3 className="relative mt-6 text-lg font-bold">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="relative mt-2.5 text-[15px] leading-relaxed text-slate-600">
                    {feature.desc}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}