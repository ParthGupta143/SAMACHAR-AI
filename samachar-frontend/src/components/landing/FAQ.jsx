import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import {
  Container,
  SectionHeading,
  Reveal,
} from "./ui";

import { cn } from "../../utils/cn";

const faqs = [
  {
    q: "How is this different from a coaching institute's daily CA PDF?",
    a: "Three ways. First, it's personalised—a UPSC aspirant and an SSC aspirant see completely different briefs from the same day's news. Second, it's ranked by a model trained on 15 years of PYQs, not by an editor's intuition. Third, it's delivered by 6 AM with MCQs, not 3 days later as a 20-page PDF.",
  },
  {
    q: "Is the content AI-generated? Can I trust it?",
    a: "The filtering, mapping and first draft are AI-assisted. Every published brief is then reviewed by our editorial team of former aspirants and subject-matter editors. Each story links to its original source, and we publish corrections publicly. We'd rather ship 10 verified stories than 30 dubious ones.",
  },
  {
    q: "Do you cover state-specific current affairs?",
    a: "Yes. State PSC feeds include state budget, cabinet decisions, schemes, awards, and geography/culture news from regional sources—often missing from national dailies.",
  },
  
  {
    q: "How does the discounted plan for EWS/SC/ST/OBC-NCL students work?",
    a: "Upload a valid category certificate or income certificate in the app. Verification takes under 24 hours and the Aspirant plan is unlocked at ₹99/month, with no feature limits. We've never denied a genuine application.",
  },
  {
    q: "Can I cancel anytime? Is there a refund policy?",
    a: "Yes, cancel in two taps from your profile—no calls, no emails. Yearly plans are refundable pro-rata within 30 days. And if you clear your exam, send us your result and we'll refund your final month as congratulations.",
  },
];

function Item({ q, a, open, onToggle, index }) {
  const id = `faq-${index}`;

  return (
    <div
      className={cn(
        "group rounded-2xl border transition-all duration-300",
        open
          ? "border-brand-200 bg-white shadow-soft"
          : "border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white"
      )}
    >
      <h3>
        <button
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-[15px] font-semibold text-slate-900 sm:text-base">
            {q}
          </span>

          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
              open
                ? "rotate-45 bg-gradient-to-br from-brand-600 to-violet-600 text-white"
                : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
            )}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[15px] leading-relaxed text-slate-600">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left side */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Questions aspirants{" "}
                  <span className="text-gradient">
                    ask us most
                  </span>
                </>
              }
              description="Can't find what you're looking for? Our team of ex-aspirants replies within a few hours—usually faster than your coaching WhatsApp group."
            />

            <Reveal delay={0.1} className="mt-8">
              <a
                href="mailto:hello@samachar.ai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 underline-offset-4 transition hover:underline"
              >
                hello@samachar.ai →
              </a>
            </Reveal>
          </div>

          {/* FAQ items */}
          <Reveal delay={0.1} className="space-y-3">
            {faqs.map((faq, index) => (
              <Item
                key={faq.q}
                index={index}
                q={faq.q}
                a={faq.a}
                open={open === index}
                onToggle={() =>
                  setOpen(open === index ? null : index)
                }
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}