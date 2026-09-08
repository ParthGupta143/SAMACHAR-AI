// import { motion } from "framer-motion";
// import { Newspaper, BrainCircuit, Clock3 } from "lucide-react";

// import { Container } from "./ui";

// const sources = [
//   "The Hindu",
//   "Indian Express",
//   "LiveMint",
//   "Economic Times",
//   "PIB",
//   "Hindu Business",
//   "Hindu World",
// ];

// const stats = [
//   {
//     icon: Newspaper,
//     label: "News coverage",
//     value: "Multiple sources",
//     description: "National, business & public-information feeds",
//   },
//   {
//     icon: BrainCircuit,
//     label: "AI processing",
//     value: "Exam-focused",
//     description: "News is filtered and scored for relevance",
//   },
//   {
//     icon: Clock3,
//     label: "Reading experience",
//     value: "Focused & concise",
//     description: "Less searching, more time for preparation",
//   },
// ];

// export default function SocialProof() {
//   return (
//     <section
//       className="relative overflow-hidden py-14 sm:py-16"
//       aria-label="News sources and platform highlights"
//     >
//       {/* Soft background */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50/70 to-white"
//       />

//       <Container>
//         {/* =========================
//             NEWS SOURCES
//         ========================== */}

//         <div className="text-center">
//           <p className="text-sm font-medium text-slate-500">
//             News sources used across the SAMACHAR.AI pipeline
//           </p>
//         </div>

//         {/* Moving source marquee */}
//         <div className="relative mt-7 overflow-hidden">
//           {/* Left fade */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
//           />

//           {/* Right fade */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
//           />

//           <motion.div
//             className="flex w-max gap-4"
//             animate={{
//               x: ["0%", "-50%"],
//             }}
//             transition={{
//               duration: 28,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//           >
//             {[...sources, ...sources].map((source, index) => (
//               <div
//                 key={`${source}-${index}`}
//                 className="flex h-12 min-w-[150px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-500 shadow-sm"
//               >
//                 {source}
//               </div>
//             ))}
//           </motion.div>
//         </div>

//         {/* =========================
//             PLATFORM HIGHLIGHTS
//         ========================== */}

//         <div className="mt-14 grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_-35px_rgba(49,46,129,0.25)] sm:grid-cols-3">
//           {stats.map((stat, index) => {
//             const Icon = stat.icon;

//             return (
//               <motion.div
//                 key={stat.label}
//                 initial={{
//                   opacity: 0,
//                   y: 18,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 viewport={{
//                   once: true,
//                   amount: 0.3,
//                 }}
//                 transition={{
//                   delay: index * 0.08,
//                   duration: 0.55,
//                   ease: [0.22, 1, 0.36, 1],
//                 }}
//                 className="relative p-7 text-center sm:p-8"
//               >
//                 {/* Divider */}
//                 {index !== 0 && (
//                   <div
//                     aria-hidden="true"
//                     className="absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-slate-200 sm:block"
//                   />
//                 )}

//                 {/* Icon */}
//                 <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
//                   <Icon className="h-5 w-5" />
//                 </div>

//                 {/* Label */}
//                 <p className="mt-4 text-sm font-medium text-slate-500">
//                   {stat.label}
//                 </p>

//                 {/* Main value */}
//                 <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
//                   {stat.value}
//                 </p>

//                 {/* Description */}
//                 <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-slate-500">
//                   {stat.description}
//                 </p>
//               </motion.div>
//             );
//           })}
//         </div>
//       </Container>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { Newspaper, BrainCircuit, Clock3 } from "lucide-react";

import { Container } from "./ui";

const sources = [
  "The Hindu",
  "Indian Express",
  "LiveMint",
  "Economic Times",
  "PIB",
  "Hindustan Times",
  "NDTV",
  "Business Standard",
  "Financial Express",
  "The Telegraph",
  "Times of India",
  "Mint",
  "India Today",
  "News18",
  "ANI",
  "Press Information Bureau",
];

const stats = [
  {
    icon: Newspaper,
    label: "News coverage",
    value: "Multiple sources",
    description: "National, business & public-information feeds",
  },
  {
    icon: BrainCircuit,
    label: "AI processing",
    value: "Exam-focused",
    description: "News is filtered and scored for relevance",
  },
  {
    icon: Clock3,
    label: "Reading experience",
    value: "Focused & concise",
    description: "Less searching, more time for preparation",
  },
];

export default function SocialProof() {
  return (
    <section
      className="relative overflow-hidden py-14 sm:py-16"
      aria-label="News sources and platform highlights"
    >
      {/* Soft background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50/70 to-white"
      />

      <Container>
        {/* =========================
            NEWS SOURCES
        ========================== */}

        <div className="text-center">
          <p className="text-sm font-medium text-slate-500">
            News sources used across the SAMACHAR.AI pipeline
          </p>
        </div>

        {/* Moving source marquee */}
        <div className="relative mt-7 overflow-hidden">
          {/* Left fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
          />

          {/* Right fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
          />

          <motion.div
            className="flex w-max gap-4"
            animate={{
              x: ["0%", "-25%"],
            }}
            transition={{
              duration: 32,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...sources, ...sources, ...sources, ...sources].map(
              (source, index) => (
                <div
                  key={`${source}-${index}`}
                  className="flex h-12 min-w-[150px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-500 shadow-sm"
                >
                  {source}
                </div>
              )
            )}
          </motion.div>
        </div>

        {/* =========================
            PLATFORM HIGHLIGHTS
        ========================== */}

        <div className="mt-14 grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_-35px_rgba(49,46,129,0.25)] sm:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{
                  opacity: 0,
                  y: 18,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative p-7 text-center sm:p-8"
              >
                {/* Divider */}
                {index !== 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-slate-200 sm:block"
                  />
                )}

                {/* Icon */}
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Label */}
                <p className="mt-4 text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                {/* Main value */}
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                </p>

                {/* Description */}
                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-slate-500">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}