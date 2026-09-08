import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

/* =========================================================
   Scroll Reveal
========================================================= */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  as = "div",
}) {
  const reduce = useReducedMotion();

  const Comp = motion[as];

  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once,
        margin: "-80px 0px",
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/* =========================================================
   Stagger Container
========================================================= */

export const staggerContainer = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

/* =========================================================
   Stagger Item
========================================================= */

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================================
   Stagger
========================================================= */

export function Stagger({
  children,
  className,
  as = "div",
}) {
  const Comp = motion[as];

  return (
    <Comp
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        margin: "-60px 0px",
      }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/* =========================================================
   Stagger Item
========================================================= */

export function StaggerItem({
  children,
  className,
  as = "div",
}) {
  const Comp = motion[as];

  return (
    <Comp
      variants={staggerItem}
      className={className}
    >
      {children}
    </Comp>
  );
}

/* =========================================================
   Layout Container
========================================================= */

export function Container({
  children,
  className,
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10",
        className
      )}
    >
      {children}
    </div>
  );
}

/* =========================================================
   Eyebrow
========================================================= */

export function Eyebrow({
  children,
  className,
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-brand-50/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-500 to-saffron-500" />

      {children}
    </span>
  );
}

/* =========================================================
   Section Heading
========================================================= */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  light = false,
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}

      <h2
        className={cn(
          "text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
          light && "text-white"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light
              ? "text-slate-300"
              : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* =========================================================
   Buttons
========================================================= */

const btnBase =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:pointer-events-none disabled:opacity-60";

const btnSize = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

const btnVariant = {
  primary:
    "bg-gradient-to-r from-brand-600 via-brand-600 to-violet-600 text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(79,70,229,0.6)] active:translate-y-0 active:scale-[0.98]",

  secondary:
    "border border-slate-200 bg-white text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:translate-y-0 active:scale-[0.98]",

  ghost:
    "text-slate-700 hover:bg-slate-100 active:scale-[0.98]",

  white:
    "bg-white text-slate-900 shadow-lg hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:scale-[0.98]",
};

/* ---------- Normal Button ---------- */

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) {
  return (
    <button
      className={cn(
        btnBase,
        btnSize[size],
        btnVariant[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------- Link Button ---------- */

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) {
  return (
    <a
      className={cn(
        btnBase,
        btnSize[size],
        btnVariant[variant],
        className
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

/* =========================================================
   Logo
========================================================= */

export function Logo({
  className,
  light = false,
}) {
  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex items-center gap-2.5",
        className
      )}
      aria-label="Samachar.AI home"
    >
      {/* Logo Icon */}
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-600 via-violet-600 to-saffron-500 shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H16a3 3 0 0 1 3 3v11.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5z" />

          <path d="M8 9h7M8 13h7M8 17h4" />

          <circle
            cx="18"
            cy="6"
            r="3"
            className="fill-saffron-400 stroke-none"
          />
        </svg>
      </span>

      {/* Logo Text */}
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight",
          light
            ? "text-white"
            : "text-slate-900"
        )}
      >
        Samachar
        <span className="text-gradient">
          .AI
        </span>
      </span>
    </a>
  );
}