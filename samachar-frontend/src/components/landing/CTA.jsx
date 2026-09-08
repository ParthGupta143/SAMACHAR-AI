import { SignUpButton } from "@clerk/clerk-react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { Container, ButtonLink, Eyebrow } from "./ui";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-brand-950 to-slate-950" />

        <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-500/20 blur-3xl" />

        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-saffron-500/15 blur-3xl" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 px-6 py-14 text-center shadow-[0_30px_80px_-20px_rgba(49,46,129,0.45)] sm:px-10 sm:py-16"
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
          />

          <div className="relative">
            <Eyebrow className="border-white/10 bg-white/5 text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-saffron-400" />
              Start studying smarter
            </Eyebrow>

            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Stop reading everything.
              <span className="block text-gradient">
                Start reading what matters.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Get exam-filtered current affairs, concise explanations, and
              PYQ-style practice without spending hours scanning newspapers.
            </p>

            {/* Clerk Signup CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <SignUpButton mode="modal">
                <ButtonLink size="lg">
                  Get started for free
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
              </SignUpButton>

              <a
                href="#pricing"
                className="rounded-full px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
              >
                View pricing
              </a>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Free to get started · No credit card required
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}