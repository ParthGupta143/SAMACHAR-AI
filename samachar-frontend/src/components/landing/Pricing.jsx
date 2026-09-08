import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight, LockKeyhole } from "lucide-react";
import { SignUpButton } from "@clerk/clerk-react";

import {
  Container,
  SectionHeading,
  Stagger,
  StaggerItem,
  ButtonLink,
} from "./ui";

import { cn } from "../../utils/cn";

const plans = [
  {
    name: "Starter",
    tagline: "For getting started with current affairs.",
    monthly: 0,
    yearly: 0,
    cta: "Start for free",
    features: [
      "Daily exam-focused current affairs",
      "Daily MCQs",
      "Recent news archive",
      "English content",
      "Easy daily revision",
    ],
  },
  {
    name: "Aspirant",
    tagline: "Everything a serious candidate needs.",
    monthly: 299,
    yearly: 199,
    cta: "Start for free",
    featured: true,
    features: [
      "Daily briefs for multiple exams",
      "PYQ-style MCQs + mains points",
      "Topic-wise current affairs",
      "Hindi + English",
      "Weak-area tracking & revision",
      "Full searchable archive",
      "Ad-free reading",
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/60 to-white"
      />

      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Simple pricing.{" "}
              <span className="text-gradient">
                Free for now.
              </span>
            </>
          }
          description="Our paid plans are currently disabled. You can use Samachar.AI for free while we finish and enable the pricing system."
        />

        {/* Pricing Status */}
        <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-5 py-4 text-center shadow-sm">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <LockKeyhole className="h-4 w-4" />
          </span>

          <p className="text-sm font-medium leading-relaxed text-amber-900">
            <span className="font-bold">
              Pricing is currently disabled.
            </span>{" "}
            Enjoy Samachar.AI completely free until paid plans are enabled from our side.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="mt-10 flex items-center justify-center gap-3 opacity-60">
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              !yearly ? "text-slate-900" : "text-slate-500"
            )}
          >
            Monthly
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            onClick={() => setYearly((value) => !value)}
            className={cn(
              "relative h-8 w-14 rounded-full p-1 transition-colors duration-300",
              yearly
                ? "bg-gradient-to-r from-brand-600 to-violet-600"
                : "bg-slate-300"
            )}
          >
            <motion.span
              layout
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 32,
              }}
              className={cn(
                "block h-6 w-6 rounded-full bg-white shadow-md",
                yearly ? "ml-auto" : ""
              )}
            />
          </button>

          <span
            className={cn(
              "text-sm font-medium transition-colors",
              yearly ? "text-slate-900" : "text-slate-500"
            )}
          >
            Yearly

            <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Save 33%
            </span>
          </span>
        </div>

        {/* Pricing Cards */}
        <Stagger className="mx-auto mt-12 grid max-w-5xl items-stretch gap-5 lg:grid-cols-2">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;

            return (
              <StaggerItem
                key={p.name}
                className={cn(p.featured && "lg:-my-4")}
              >
                <div
                  className={cn(
                    "group relative flex h-full flex-col rounded-3xl p-[1px] transition-transform duration-500 hover:-translate-y-1.5",
                    p.featured
                      ? "bg-gradient-to-b from-brand-500 via-violet-500 to-saffron-500 shadow-[0_30px_70px_-20px_rgba(79,70,229,0.5)]"
                      : "bg-slate-200/80"
                  )}
                >
                  <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-white p-7 sm:p-8">
                    {/* Popular Badge */}
                    {p.featured && (
                      <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow">
                        <Sparkles className="h-3.5 w-3.5" />
                        Most popular
                      </span>
                    )}

                    <h3 className="text-lg font-bold text-slate-900">
                      {p.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {p.tagline}
                    </p>

                    {/* Price */}
                    <div className="mt-6 flex items-end gap-1.5">
                      <span className="font-display text-2xl font-bold text-slate-400">
                        ₹
                      </span>

                      <AnimatePresence
                        mode="popLayout"
                        initial={false}
                      >
                        <motion.span
                          key={price}
                          initial={{
                            y: 14,
                            opacity: 0,
                            filter: "blur(4px)",
                          }}
                          animate={{
                            y: 0,
                            opacity: 1,
                            filter: "blur(0px)",
                          }}
                          exit={{
                            y: -14,
                            opacity: 0,
                            filter: "blur(4px)",
                          }}
                          transition={{ duration: 0.3 }}
                          className="font-display text-5xl font-extrabold leading-none tracking-tight text-slate-900 tabular-nums"
                        >
                          {price}
                        </motion.span>
                      </AnimatePresence>

                      <span className="mb-1 text-sm text-slate-500">
                        /month
                      </span>
                    </div>

                    {/* Pricing explanation */}
                    <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-slate-500">
                      {price === 0
                        ? "Currently free. No payment required."
                        : yearly
                          ? `Planned price: ₹${price * 12} yearly`
                          : "Planned price: billed monthly"}
                    </p>

                    {/* CTA */}
                    <SignUpButton mode="modal">
                      <ButtonLink
                        as="button"
                        type="button"
                        variant={p.featured ? "primary" : "secondary"}
                        size="lg"
                        className="mt-6 w-full"
                      >
                        {p.cta}

                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </ButtonLink>
                    </SignUpButton>

                    {/* Features */}
                    <ul className="mt-8 space-y-3 border-t border-slate-100 pt-7">
                      {p.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-slate-700"
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                              p.featured
                                ? "bg-gradient-to-br from-brand-500 to-violet-600 text-white"
                                : "bg-brand-50 text-brand-600"
                            )}
                          >
                            <Check
                              className="h-3 w-3"
                              strokeWidth={3}
                            />
                          </span>

                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Free-for-now message */}
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-slate-500">
            <span className="font-semibold text-slate-700">
              Paid pricing isn't active yet.
            </span>{" "}
            Until we enable it, you can keep using Samachar.AI for free.
            So keep reading, revising, and enjoying the freeness. 🎓
          </p>
        </div>
      </Container>
    </section>
  );
}