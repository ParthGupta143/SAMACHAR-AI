import { SignUpButton } from "@clerk/clerk-react";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
  Zap,
  BookOpenCheck,
  Filter,
} from "lucide-react";

import { Container, ButtonLink, Eyebrow } from "./ui";
import { cn } from "../../utils/cn";

const briefItems = [
  {
    tag: "Polity",
    title:
      "Important developments in governance and constitutional affairs",
    color: "from-brand-500 to-violet-500",
  },
  {
    tag: "Economy",
    title:
      "Key economic and financial developments you should know",
    color: "from-emerald-500 to-teal-500",
  },
  {
    tag: "Sci & Tech",
    title:
      "Major developments in science, technology and innovation",
    color: "from-saffron-500 to-amber-500",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 26,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  // Subtle 3D tilt on the product mockup
  const ref = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(
    useTransform(my, [-0.5, 0.5], [7, -7]),
    {
      stiffness: 150,
      damping: 20,
    }
  );

  const ry = useSpring(
    useTransform(mx, [-0.5, 0.5], [-9, 9]),
    {
      stiffness: 150,
      damping: 20,
    }
  );

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();

    if (!r) return;

    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

        <div className="absolute -top-32 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-300/40 via-violet-200/40 to-transparent blur-3xl animate-blob" />

        <div className="absolute top-40 -left-32 h-96 w-96 rounded-full bg-saffron-400/20 blur-3xl animate-blob [animation-delay:-6s]" />

        <div className="absolute top-64 -right-24 h-[28rem] w-[28rem] rounded-full bg-brand-400/20 blur-3xl animate-blob [animation-delay:-12s]" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">

          {/* =========================
              LEFT — HERO COPY
          ========================== */}

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.div variants={item}>
              <Eyebrow>
                <Sparkles className="h-3.5 w-3.5" />
                Built for India's competitive exams
              </Eyebrow>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.9rem]"
            >
              Current affairs,{" "}
              <span className="text-gradient animate-gradient-x">
                made simple for serious preparation.
              </span>{" "}
              Nothing else.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl"
            >
              Samachar.AI brings important daily news together, simplifies it
              with AI, and turns it into concise current affairs and practice
              material for UPSC, SSC, Banking, RBI, State PSC, Railways and
              Defence aspirants.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <SignUpButton mode="modal">
                <ButtonLink size="lg">
                  Get today's brief free

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
              </SignUpButton>

              <ButtonLink
                href="#product"
                variant="secondary"
                size="lg"
              >
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <span className="absolute inset-0 rounded-full bg-brand-400/40 animate-pulse-ring" />

                  <Play className="relative h-3 w-3 fill-current" />
                </span>

                See how it works
              </ButtonLink>
            </motion.div>

            {/* Trust points */}
            <motion.ul
              variants={item}
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500"
            >
              {[
                "Free to use right now",
                "No payment required",
                "Hindi + English",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-1.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {t}
                </li>
              ))}
            </motion.ul>

            {/* Coverage message */}
            <motion.div
              variants={item}
              className="mt-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                One current-affairs feed for multiple exams
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "UPSC CSE",
                  "SSC",
                  "Banking",
                  "RBI Grade B",
                  "State PSC",
                  "Railways",
                  "Defence",
                ].map((exam) => (
                  <span
                    key={exam}
                    className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-slate-600"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* =========================
              RIGHT — PRODUCT MOCKUP
          ========================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none [perspective:1400px]"
          >
            <motion.div
              ref={ref}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{
                rotateX: rx,
                rotateY: ry,
                transformStyle: "preserve-3d",
              }}
              className="relative"
            >

              {/* Main product card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_30px_80px_-20px_rgba(49,46,129,0.35)] backdrop-blur-xl sm:p-6">

                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent" />

                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Today's brief
                    </p>

                    <h3 className="mt-1 text-lg font-bold">
                      Current Affairs{" "}
                      <span className="text-slate-400">
                        ·
                      </span>{" "}
                      <span className="text-slate-500">
                        Today's news
                      </span>
                    </h3>
                  </div>

                  {/* Live badge */}
                  <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>

                    Daily update
                  </div>
                </div>

                {/* Filters */}
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 p-1.5 ring-1 ring-slate-200/70">
                  <Filter className="ml-2 h-4 w-4 text-slate-400" />

                  <div className="flex flex-1 flex-wrap gap-1.5 text-xs">
                    {[
                      "Exam relevant",
                      "High yield",
                      "Latest news",
                    ].map((filter) => (
                      <span
                        key={filter}
                        className="rounded-lg bg-white px-2.5 py-1 font-medium text-slate-700 shadow-sm ring-1 ring-slate-200/70"
                      >
                        {filter}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Brief items */}
                <ul className="mt-4 space-y-3">
                  {briefItems.map((brief, index) => (
                    <motion.li
                      key={brief.title}
                      initial={{
                        opacity: 0,
                        x: 20,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: 0.8 + index * 0.15,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group/item flex gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                    >

                      {/* Category color */}
                      <div
                        className={cn(
                          "mt-0.5 h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br",
                          brief.color
                        )}
                      />

                      <div className="min-w-0 flex-1">

                        {/* Category */}
                        <div className="flex items-center gap-2 text-[11px] font-semibold">
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600">
                            {brief.tag}
                          </span>

                          <span className="text-brand-600">
                            Exam relevant
                          </span>
                        </div>

                        {/* Title */}
                        <p className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-slate-800">
                          {brief.title}
                        </p>

                        {/* Relevance */}
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <motion.div
                              initial={{
                                width: 0,
                              }}
                              animate={{
                                width: `${[94, 91, 88][index]}%`,
                              }}
                              transition={{
                                delay: 1.2 + index * 0.15,
                                duration: 1,
                                ease: "easeOut",
                              }}
                              className={cn(
                                "h-full rounded-full bg-gradient-to-r",
                                brief.color
                              )}
                            />
                          </div>

                          <span className="text-[11px] font-semibold tabular-nums text-slate-500">
                            High yield
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>

                {/* Quiz CTA */}
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-slate-900 to-brand-900 px-4 py-3 text-white">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <BookOpenCheck className="h-4 w-4 text-saffron-400" />

                    Practice from today's current affairs
                  </div>

                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">
                    Practice →
                  </span>
                </div>
              </div>

              {/* =========================
                  FLOATING LEFT BADGE
              ========================== */}

              <motion.div
                style={{
                  translateZ: 60,
                }}
                className="absolute -left-4 top-24 hidden rounded-2xl glass px-4 py-3 shadow-soft animate-float sm:block lg:-left-10"
              >
                <div className="flex items-center gap-3">

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-400 to-saffron-600 text-white shadow-md">
                    <Zap className="h-4 w-4" />
                  </span>

                  <div>
                    <p className="text-xs text-slate-500">
                      AI-powered
                    </p>

                    <p className="text-sm font-bold text-slate-900">
                      News filtering
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* =========================
                  FLOATING RIGHT BADGE
              ========================== */}

              <motion.div
                style={{
                  translateZ: 80,
                }}
                className="absolute -bottom-6 -right-3 hidden rounded-2xl glass px-4 py-3 shadow-soft animate-float-slow sm:block lg:-right-8"
              >
                <div className="flex items-center gap-3">

                  <div className="flex -space-x-2">
                    {[
                      "bg-brand-500",
                      "bg-emerald-500",
                      "bg-saffron-500",
                    ].map((color, index) => (
                      <span
                        key={index}
                        className={cn(
                          "h-7 w-7 rounded-full ring-2 ring-white",
                          color
                        )}
                      />
                    ))}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Daily revision
                    </p>

                    <p className="text-xs text-slate-500">
                      News → brief → practice
                    </p>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}