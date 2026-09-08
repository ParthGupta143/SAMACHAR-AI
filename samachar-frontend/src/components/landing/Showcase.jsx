// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Newspaper,
//   ClipboardCheck,
//   FolderDown,
//   CheckCircle2,
//   XCircle,
//   Download,
// } from "lucide-react";

// import {
//   Container,
//   SectionHeading,
//   Reveal,
// } from "./ui";

// import { cn } from "../../utils/cn";

// const tabs = [
//   {
//     id: "brief",
//     icon: Newspaper,
//     label: "Morning brief",
//     step: "01",
//     title: "Wake up to a syllabus-mapped brief",
//     desc: "By 6 AM, 400+ sources are read, deduplicated and mapped to your exam's syllabus. You see 10–15 stories, each tagged with paper, topic and why it matters.",
//   },
//   {
//     id: "quiz",
//     icon: ClipboardCheck,
//     label: "Practice MCQs",
//     step: "02",
//     title: "Test recall while it's fresh",
//     desc: "Ten PYQ-style questions generated from the day's brief—with statement-based framing UPSC loves and speed rounds for SSC & Banking.",
//   },
//   {
//     id: "compile",
//     icon: FolderDown,
//     label: "Revise & compile",
//     step: "03",
//     title: "Monthly PDFs that build themselves",
//     desc: "Every story you read is filed topic-wise. At month end, download a clean, printable compilation—already organised the way your notes should be.",
//   },
// ];

// const AUTOPLAY = 6000;

// /* ---------- Morning Brief ---------- */

// function BriefPanel() {
//   const rows = [
//     {
//       paper: "GS-II · Polity",
//       title:
//         "Delimitation Commission draft—what changes for southern states",
//       tag: "High yield",
//       tone:
//         "bg-brand-50 text-brand-700 ring-brand-200",
//     },
//     {
//       paper: "GS-III · Economy",
//       title:
//         "Union Budget 2026: capex-to-GDP hits 3.4%",
//       tag: "Likely MCQ",
//       tone:
//         "bg-saffron-50 text-saffron-600 ring-saffron-400/40",
//     },
//     {
//       paper: "GS-I · Geography",
//       title:
//         "IMD declares onset of El Niño; monsoon outlook revised",
//       tag: "Mains",
//       tone:
//         "bg-emerald-50 text-emerald-700 ring-emerald-200",
//     },
//     {
//       paper: "GS-II · IR",
//       title:
//         "India–EU FTA: final round closes; key tariff lines",
//       tag: "High yield",
//       tone:
//         "bg-brand-50 text-brand-700 ring-brand-200",
//     },
//   ];

//   return (
//     <div className="space-y-3">
//       {rows.map((row, index) => (
//         <motion.div
//           key={row.title}
//           initial={{
//             opacity: 0,
//             y: 14,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             delay: index * 0.08,
//             duration: 0.5,
//           }}
//           className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
//         >
//           <div className="min-w-0">
//             <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">
//               {row.paper}
//             </p>

//             <p className="mt-1 text-sm font-medium leading-snug text-slate-800">
//               {row.title}
//             </p>
//           </div>

//           <span
//             className={cn(
//               "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
//               row.tone
//             )}
//           >
//             {row.tag}
//           </span>
//         </motion.div>
//       ))}
//     </div>
//   );
// }

// /* ---------- Quiz ---------- */

// function QuizPanel() {
//   const [picked, setPicked] = useState(null);

//   const options = [
//     "1 only",
//     "2 only",
//     "Both 1 and 2",
//     "Neither 1 nor 2",
//   ];

//   const correct = 2;

//   return (
//     <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//       <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
//         <span>Question 4 of 10</span>

//         <span className="rounded-full bg-slate-100 px-2 py-0.5">
//           GS-II · Polity
//         </span>
//       </div>

//       <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
//         With reference to the Governor's power under Article 200, consider the
//         following statements:
//       </p>

//       <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
//         <li>
//           The Governor can indefinitely withhold assent to a bill.
//         </li>

//         <li>
//           The Supreme Court has prescribed timelines for the Governor to act.
//         </li>
//       </ol>

//       <p className="mt-2 text-sm font-medium text-slate-800">
//         Which of the statements given above is/are correct?
//       </p>

//       <div className="mt-4 grid gap-2">
//         {options.map((option, index) => {
//           const state =
//             picked === null
//               ? "idle"
//               : index === correct
//                 ? "correct"
//                 : index === picked
//                   ? "wrong"
//                   : "muted";

//           return (
//             <button
//               key={option}
//               onClick={() => setPicked(index)}
//               disabled={picked !== null}
//               className={cn(
//                 "flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all duration-300",

//                 state === "idle" &&
//                   "border-slate-200 hover:border-brand-300 hover:bg-brand-50/50",

//                 state === "correct" &&
//                   "border-emerald-300 bg-emerald-50 text-emerald-800",

//                 state === "wrong" &&
//                   "border-rose-300 bg-rose-50 text-rose-800",

//                 state === "muted" &&
//                   "border-slate-100 text-slate-400"
//               )}
//             >
//               <span>
//                 <span className="mr-2 text-slate-400">
//                   ({String.fromCharCode(97 + index)})
//                 </span>

//                 {option}
//               </span>

//               {state === "correct" && (
//                 <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//               )}

//               {state === "wrong" && (
//                 <XCircle className="h-4 w-4 text-rose-600" />
//               )}
//             </button>
//           );
//         })}
//       </div>

//       <AnimatePresence>
//         {picked !== null && (
//           <motion.p
//             initial={{
//               opacity: 0,
//               height: 0,
//             }}
//             animate={{
//               opacity: 1,
//               height: "auto",
//             }}
//             exit={{
//               opacity: 0,
//               height: 0,
//             }}
//             className="mt-3 overflow-hidden rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
//           >
//             <strong className="text-slate-800">
//               Explanation:
//             </strong>{" "}
//             In the 2025 Tamil Nadu case the SC held that the Governor cannot
//             sit indefinitely on bills and set a 1–3 month outer limit.
//             Statement 1 is incorrect; statement 2 is correct.
//           </motion.p>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ---------- Compilation ---------- */

// function CompilePanel() {
//   const topics = [
//     {
//       name: "Polity & Governance",
//       w: 92,
//     },
//     {
//       name: "Economy & Banking",
//       w: 80,
//     },
//     {
//       name: "International Relations",
//       w: 62,
//     },
//     {
//       name: "Environment & Ecology",
//       w: 54,
//     },
//     {
//       name: "Science & Technology",
//       w: 44,
//     },
//   ];

//   return (
//     <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
//       <div className="flex items-start justify-between gap-4">
//         <div>
//           <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//             Compilation
//           </p>

//           <h4 className="mt-0.5 text-base font-bold text-slate-900">
//             Monthly current-affairs compilation
//           </h4>

//           <p className="mt-1 text-xs text-slate-500">
//             Topic-wise revision material generated from your current affairs.
//           </p>
//         </div>

//         {/* PDF currently disabled */}
//         <button
//           type="button"
//           disabled
//           aria-disabled="true"
//           title="PDF downloads will be available in a future update"
//           className="inline-flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-full bg-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-400"
//         >
//           <Download className="h-3.5 w-3.5" />
//           PDF unavailable
//         </button>
//       </div>

//       {/* Topic coverage preview */}
//       <div className="mt-5 mb-3">
//         <p className="text-xs font-medium text-slate-400">
//           Topic-wise coverage
//         </p>
//       </div>

//       <ul className="space-y-3.5">
//         {topics.map((topic, index) => (
//           <li key={topic.name}>
//             <div className="flex items-center justify-between text-sm">
//               <span className="font-medium text-slate-700">
//                 {topic.name}
//               </span>

//               <span className="text-xs font-medium text-slate-400">
//                 Coverage
//               </span>
//             </div>

//             <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{ width: `${topic.w}%` }}
//                 transition={{
//                   delay: 0.1 + index * 0.1,
//                   duration: 0.9,
//                   ease: "easeOut",
//                 }}
//                 className="h-full rounded-full bg-gradient-to-r from-brand-500 via-violet-500 to-saffron-500"
//               />
//             </div>
//           </li>
//         ))}
//       </ul>

//       {/* Future availability message */}
//       <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3">
//         <p className="text-xs leading-relaxed text-slate-500">
//           <span className="font-semibold text-slate-700">
//             PDF downloads are currently disabled.
//           </span>{" "}
//           Monthly compilations will become available here once this feature is
//           enabled.
//         </p>
//       </div>
//     </div>
//   );
// }

// /* ---------- Showcase ---------- */

// export default function Showcase() {
//   const [active, setActive] = useState(0);
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     if (paused) return;

//     const timer = setTimeout(() => {
//       setActive((current) => (current + 1) % tabs.length);
//     }, AUTOPLAY);

//     return () => clearTimeout(timer);
//   }, [active, paused]);

//   const current = tabs[active];

//   return (
//     <section
//       id="product"
//       className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
//     >
//       {/* Background */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/50 to-white"
//       />

//       <Container>
//         <SectionHeading
//           eyebrow="How it works"
//           title={
//   <>
//     From scattered news to{" "}
//     <span className="text-gradient">
//       one focused current-affairs workflow
//     </span>
//   </>
// }
//           description="Read the important news, test what you learned, and keep your current affairs organized for revision."
//         />

//         <div
//           className="mt-14 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//         >
//           {/* Steps */}
//           <Reveal>
//             <div
//               role="tablist"
//               aria-label="Product walkthrough"
//               className="flex flex-col gap-3"
//             >
//               {tabs.map((tab, index) => {
//                 const isActive = index === active;
//                 const Icon = tab.icon;

//                 return (
//                   <button
//                     key={tab.id}
//                     role="tab"
//                     id={`tab-${tab.id}`}
//                     aria-selected={isActive}
//                     aria-controls={`panel-${tab.id}`}
//                     onClick={() => setActive(index)}
//                     onFocus={() => setPaused(true)}
//                     onBlur={() => setPaused(false)}
//                     className={cn(
//                       "group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500",

//                       isActive
//                         ? "border-brand-200 bg-white shadow-soft"
//                         : "border-transparent bg-white/40 hover:border-slate-200 hover:bg-white/80"
//                     )}
//                   >
//                     <div className="flex items-start gap-4">
//                       <span
//                         className={cn(
//                           "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-500",

//                           isActive
//                             ? "bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-glow"
//                             : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
//                         )}
//                       >
//                         <Icon className="h-5 w-5" />
//                       </span>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-2">
//                           <span className="font-mono text-[11px] font-semibold text-slate-400">
//                             {tab.step}
//                           </span>

//                           <h3
//                             className={cn(
//                               "text-base font-bold transition-colors",

//                               isActive
//                                 ? "text-slate-900"
//                                 : "text-slate-700"
//                             )}
//                           >
//                             {tab.title}
//                           </h3>
//                         </div>

//                         <AnimatePresence initial={false}>
//                           {isActive && (
//                             <motion.p
//                               initial={{
//                                 opacity: 0,
//                                 height: 0,
//                               }}
//                               animate={{
//                                 opacity: 1,
//                                 height: "auto",
//                               }}
//                               exit={{
//                                 opacity: 0,
//                                 height: 0,
//                               }}
//                               transition={{
//                                 duration: 0.4,
//                               }}
//                               className="overflow-hidden text-sm leading-relaxed text-slate-600"
//                             >
//                               <span className="block pt-2">
//                                 {tab.desc}
//                               </span>
//                             </motion.p>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     </div>

//                     {/* Progress bar */}
//                     {isActive && !paused && (
//                       <motion.span
//                         key={`progress-${active}`}
//                         initial={{
//                           scaleX: 0,
//                         }}
//                         animate={{
//                           scaleX: 1,
//                         }}
//                         transition={{
//                           duration: AUTOPLAY / 1000,
//                           ease: "linear",
//                         }}
//                         className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand-500 to-saffron-500"
//                       />
//                     )}
//                   </button>
//                 );
//               })}
//             </div>
//           </Reveal>

//           {/* Product panel */}
//           <Reveal
//             delay={0.1}
//             className="relative"
//           >
//             <div
//               aria-hidden="true"
//               className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200/50 via-violet-200/40 to-saffron-200/40 blur-2xl"
//             />

//             <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-2 shadow-[0_30px_80px_-24px_rgba(49,46,129,0.35)] backdrop-blur-xl">
//               {/* Browser chrome */}
//               <div className="flex items-center gap-2 px-3 py-2.5">
//                 <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
//                 <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
//                 <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

//                 <div className="ml-3 flex h-7 flex-1 items-center rounded-lg bg-slate-100 px-3 text-[11px] font-medium text-slate-400">
//                   app.samachar.ai/{current.id}
//                 </div>
//               </div>

//               <div className="min-h-[420px] rounded-2xl bg-slate-50/80 p-4 sm:p-5">
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={current.id}
//                     id={`panel-${current.id}`}
//                     role="tabpanel"
//                     aria-labelledby={`tab-${current.id}`}
//                     initial={{
//                       opacity: 0,
//                       y: 16,
//                       filter: "blur(6px)",
//                     }}
//                     animate={{
//                       opacity: 1,
//                       y: 0,
//                       filter: "blur(0px)",
//                     }}
//                     exit={{
//                       opacity: 0,
//                       y: -12,
//                       filter: "blur(6px)",
//                     }}
//                     transition={{
//                       duration: 0.45,
//                       ease: [0.22, 1, 0.36, 1],
//                     }}
//                   >
//                     <div className="mb-4 flex items-center gap-2">
//                       <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200/70">
//                         <current.icon className="h-3.5 w-3.5 text-brand-600" />
//                         {current.label}
//                       </span>

//                       <span className="text-xs text-slate-400">
//                         UPSC CSE 2026 · Prelims mode
//                       </span>
//                     </div>

//                     {current.id === "brief" && <BriefPanel />}
//                     {current.id === "quiz" && <QuizPanel />}
//                     {current.id === "compile" && <CompilePanel />}
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </Container>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Newspaper,
  ClipboardCheck,
  FolderDown,
  CheckCircle2,
  XCircle,
  Download,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Reveal,
} from "./ui";

import { cn } from "../../utils/cn";
import { getToday } from "../../api";

const tabs = [
  {
    id: "brief",
    icon: Newspaper,
    label: "Current affairs",
    step: "01",
    title: "Start with the important news",
    desc:
      "SAMACHAR.AI brings together current-affairs news, processes it with AI, and presents concise, exam-focused information in one place.",
  },
  {
    id: "quiz",
    icon: ClipboardCheck,
    label: "Daily quiz",
    step: "02",
    title: "Test what you learned",
    desc:
      "Practice with daily current-affairs questions generated from the news available on SAMACHAR.AI.",
  },
  {
    id: "compile",
    icon: FolderDown,
    label: "Revise & compile",
    step: "03",
    title: "Keep your current affairs organised",
    desc:
      "Browse current affairs by category and use the platform's structured content to make revision easier.",
  },
];

const AUTOPLAY = 6000;

/* ---------- Current Affairs Panel ---------- */

function BriefPanel({ articles }) {
  const rows = articles.slice(0, 4);

  if (!rows.length) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-600">
          Today's current affairs are loading...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {rows.map((article, index) => (
        <motion.div
          key={article.id || `${article.title}-${index}`}
          initial={{
            opacity: 0,
            y: 14,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: index * 0.08,
            duration: 0.5,
          }}
          className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">
              {article.category || "Current Affairs"}
            </p>

            <p className="mt-1 text-sm font-medium leading-snug text-slate-800">
              {article.title}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-200">
            Current
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Quiz ---------- */

function QuizPanel() {
  const [picked, setPicked] = useState(null);

  const options = [
    "1 only",
    "2 only",
    "Both 1 and 2",
    "Neither 1 nor 2",
  ];

  const correct = 2;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Daily practice</span>

        <span className="rounded-full bg-slate-100 px-2 py-0.5">
          Current Affairs
        </span>
      </div>

      <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
        Consider the following statements regarding a current-affairs topic:
      </p>

      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
        <li>
          The first statement represents an important current-affairs fact.
        </li>

        <li>
          The second statement provides additional context relevant for exams.
        </li>
      </ol>

      <p className="mt-2 text-sm font-medium text-slate-800">
        Which of the statements given above is/are correct?
      </p>

      <div className="mt-4 grid gap-2">
        {options.map((option, index) => {
          const state =
            picked === null
              ? "idle"
              : index === correct
                ? "correct"
                : index === picked
                  ? "wrong"
                  : "muted";

          return (
            <button
              key={option}
              type="button"
              onClick={() => setPicked(index)}
              disabled={picked !== null}
              className={cn(
                "flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all duration-300",

                state === "idle" &&
                  "border-slate-200 hover:border-brand-300 hover:bg-brand-50/50",

                state === "correct" &&
                  "border-emerald-300 bg-emerald-50 text-emerald-800",

                state === "wrong" &&
                  "border-rose-300 bg-rose-50 text-rose-800",

                state === "muted" &&
                  "border-slate-100 text-slate-400"
              )}
            >
              <span>
                <span className="mr-2 text-slate-400">
                  ({String.fromCharCode(97 + index)})
                </span>

                {option}
              </span>

              {state === "correct" && (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              )}

              {state === "wrong" && (
                <XCircle className="h-4 w-4 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {picked !== null && (
          <motion.p
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="mt-3 overflow-hidden rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
          >
            <strong className="text-slate-800">
              Explanation:
            </strong>{" "}
            The daily quiz helps you test your understanding of current
            affairs after reading the news.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Compilation ---------- */

function CompilePanel({ categories, loading }) {
  const sortedCategories = [...categories]
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const maxCount =
    sortedCategories.length > 0
      ? Math.max(...sortedCategories.map((category) => category.count))
      : 1;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Coverage
          </p>

          <h4 className="mt-0.5 text-base font-bold text-slate-900">
            Today's category coverage
          </h4>

          <p className="mt-1 text-xs text-slate-500">
            Categories represented in today's current-affairs feed.
          </p>
        </div>

        {/* PDF currently disabled */}
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="PDF downloads will be available in a future update"
          className="inline-flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-full bg-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-400"
        >
          <Download className="h-3.5 w-3.5" />
          PDF unavailable
        </button>
      </div>

      <div className="mt-5 mb-3">
        <p className="text-xs font-medium text-slate-400">
          Based on today's articles
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item}>
              <div className="mb-2 flex items-center justify-between">
                <div className="h-4 w-32 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-12 animate-pulse rounded bg-slate-100" />
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      ) : sortedCategories.length > 0 ? (
        <ul className="space-y-3.5">
          {sortedCategories.map((category, index) => {
            const width = Math.max(
              12,
              (category.count / maxCount) * 100
            );

            return (
              <li key={category.name}>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-700">
                    {category.name}
                  </span>

                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {category.count}{" "}
                    {category.count === 1 ? "article" : "articles"}
                  </span>
                </div>

                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{
                      delay: 0.1 + index * 0.1,
                      duration: 0.9,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 via-violet-500 to-saffron-500"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-center">
          <p className="text-xs text-slate-500">
            Category data is currently unavailable.
          </p>
        </div>
      )}

      {/* Future availability message */}
      <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-xs leading-relaxed text-slate-500">
          <span className="font-semibold text-slate-700">
            PDF downloads are currently disabled.
          </span>{" "}
          Monthly compilations will become available here once this feature is
          enabled.
        </p>
      </div>
    </div>
  );
}

/* ---------- Showcase ---------- */

export default function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTodayData = async () => {
      try {
        const response = await getToday();

        const todayArticles = response.data?.articles || [];

        setArticles(todayArticles);

        // Build category counts from real backend articles
        const counts = {};

        todayArticles.forEach((article) => {
          const category = article.category;

          if (!category) return;

          counts[category] = (counts[category] || 0) + 1;
        });

        const categoryData = Object.entries(counts).map(
          ([name, count]) => ({
            name,
            count,
          })
        );

        setCategories(categoryData);
      } catch (error) {
        console.error(
          "Failed to load Showcase data:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadTodayData();
  }, []);

  useEffect(() => {
    if (paused) return;

    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % tabs.length);
    }, AUTOPLAY);

    return () => clearTimeout(timer);
  }, [active, paused]);

  const current = tabs[active];

  return (
    <section
      id="product"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/50 to-white"
      />

      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From scattered news to{" "}
              <span className="text-gradient">
                one focused current-affairs workflow
              </span>
            </>
          }
          description="Read the important news, test what you learned, and keep your current affairs organised for revision."
        />

        <div
          className="mt-14 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Steps */}
          <Reveal>
            <div
              role="tablist"
              aria-label="Product walkthrough"
              className="flex flex-col gap-3"
            >
              {tabs.map((tab, index) => {
                const isActive = index === active;
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActive(index)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500",

                      isActive
                        ? "border-brand-200 bg-white shadow-soft"
                        : "border-transparent bg-white/40 hover:border-slate-200 hover:bg-white/80"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-500",

                          isActive
                            ? "bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-glow"
                            : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-slate-400">
                            {tab.step}
                          </span>

                          <h3
                            className={cn(
                              "text-base font-bold transition-colors",

                              isActive
                                ? "text-slate-900"
                                : "text-slate-700"
                            )}
                          >
                            {tab.title}
                          </h3>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{
                                opacity: 0,
                                height: 0,
                              }}
                              animate={{
                                opacity: 1,
                                height: "auto",
                              }}
                              exit={{
                                opacity: 0,
                                height: 0,
                              }}
                              transition={{
                                duration: 0.4,
                              }}
                              className="overflow-hidden text-sm leading-relaxed text-slate-600"
                            >
                              <span className="block pt-2">
                                {tab.desc}
                              </span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Progress bar */}
                    {isActive && !paused && (
                      <motion.span
                        key={`progress-${active}`}
                        initial={{
                          scaleX: 0,
                        }}
                        animate={{
                          scaleX: 1,
                        }}
                        transition={{
                          duration: AUTOPLAY / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand-500 to-saffron-500"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Product panel */}
          <Reveal
            delay={0.1}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200/50 via-violet-200/40 to-saffron-200/40 blur-2xl"
            />

            <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-2 shadow-[0_30px_80px_-24px_rgba(49,46,129,0.35)] backdrop-blur-xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                <div className="ml-3 flex h-7 flex-1 items-center rounded-lg bg-slate-100 px-3 text-[11px] font-medium text-slate-400">
                  app.samachar.ai/{current.id}
                </div>
              </div>

              <div className="min-h-[420px] rounded-2xl bg-slate-50/80 p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    id={`panel-${current.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${current.id}`}
                    initial={{
                      opacity: 0,
                      y: 16,
                      filter: "blur(6px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      y: -12,
                      filter: "blur(6px)",
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="mb-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200/70">
                        <current.icon className="h-3.5 w-3.5 text-brand-600" />
                        {current.label}
                      </span>

                      <span className="text-xs text-slate-400">
                        SAMACHAR.AI
                      </span>
                    </div>

                    {current.id === "brief" && (
                      <BriefPanel articles={articles} />
                    )}

                    {current.id === "quiz" && <QuizPanel />}

                    {current.id === "compile" && (
                      <CompilePanel
                        categories={categories}
                        loading={loading}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}