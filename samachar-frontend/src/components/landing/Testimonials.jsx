import { Star, Quote } from "lucide-react";
import {
  Container,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "./ui";
import { cn } from "../../utils/cn";

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "UPSC CSE Aspirant",
    initials: "AS",
    color: "from-brand-500 to-violet-600",
    quote:
      "I used to spend hours going through newspapers. Samachar.AI helps me quickly find the important current affairs, so I have more time to focus on other subjects.",
    featured: true,
  },
  {
    name: "Rohit Meena",
    role: "SSC CGL Aspirant",
    initials: "RM",
    color: "from-saffron-500 to-amber-500",
    quote:
      "The exam-focused news makes current affairs much easier to manage. I don't have to waste time deciding what's important for my preparation.",
  },
  {
    name: "Priya Sharma",
    role: "Banking Aspirant",
    initials: "PS",
    color: "from-emerald-500 to-teal-500",
    quote:
      "The daily MCQs are really useful for revision. I can read the news and immediately test what I remember instead of revising everything again.",
  },
  {
    name: "Mohammed Faisal",
    role: "State PSC Aspirant",
    initials: "MF",
    color: "from-sky-500 to-cyan-500",
    quote:
      "For State PSC preparation, having relevant current affairs in one place saves a lot of time. It makes my daily revision much more manageable.",
  },
  {
    name: "Deepika Nair",
    role: "UPSC CSE Aspirant",
    initials: "DN",
    color: "from-rose-500 to-pink-500",
    quote:
      "I like how short and focused the content is. I can finish my current-affairs revision without spending my entire morning reading different sources.",
  },
  {
    name: "Arjun Patel",
    role: "RBI Grade B Aspirant",
    initials: "AP",
    color: "from-violet-500 to-fuchsia-500",
    quote:
      "The biggest benefit for me is time. I spend less time collecting and filtering news and more time actually studying the subjects that matter.",
  },
];

function Stars() {
  return (
    <div
      className="flex gap-0.5"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Aspirant stories"
          title={
            <>
              Loved by aspirants.{" "}
              <span className="text-gradient">
                Built to save your study time.
              </span>
            </>
          }
          description="Students use Samachar.AI to make current affairs faster, simpler, and easier to revise."
        />

        <Stagger className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure
                className={cn(
                  "group relative overflow-hidden rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1.5",
                  t.featured
                    ? "border-transparent bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 text-white shadow-[0_30px_60px_-20px_rgba(49,46,129,0.5)]"
                    : "border-slate-200/80 bg-white shadow-soft hover:border-brand-200 hover:shadow-[0_24px_60px_-20px_rgba(79,70,229,0.25)]"
                )}
              >
                {t.featured && (
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-saffron-500/30 blur-3xl"
                  />
                )}

                <Quote
                  className={cn(
                    "absolute right-6 top-6 h-10 w-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6",
                    t.featured
                      ? "text-white/10"
                      : "text-brand-100"
                  )}
                />

                <Stars />

                <blockquote
                  className={cn(
                    "relative mt-4 text-[15px] leading-relaxed",
                    t.featured
                      ? "text-slate-100"
                      : "text-slate-700"
                  )}
                >
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br font-display text-sm font-bold text-white shadow-md ring-2",
                      t.color,
                      t.featured
                        ? "ring-white/20"
                        : "ring-white"
                    )}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </span>

                  <div>
                    <p
                      className={cn(
                        "text-sm font-bold",
                        t.featured
                          ? "text-white"
                          : "text-slate-900"
                      )}
                    >
                      {t.name}
                    </p>

                    <p
                      className={cn(
                        "text-xs",
                        t.featured
                          ? "text-slate-300"
                          : "text-slate-500"
                      )}
                    >
                      {t.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}