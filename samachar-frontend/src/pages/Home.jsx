import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Newspaper,
  Search,
  Sparkles,
} from "lucide-react";

import {
  getToday,
  getCategory,
  searchNews,
} from "../api";

const categoryStyles = {
  "Politics & Governance":
    "bg-blue-50 text-blue-700 border-blue-100",
  "Defense & Security":
    "bg-slate-100 text-slate-700 border-slate-200",
  "Economy & Banking":
    "bg-amber-50 text-amber-700 border-amber-100",
  "Science & Technology":
    "bg-cyan-50 text-cyan-700 border-cyan-100",
  "Environment & Ecology":
    "bg-emerald-50 text-emerald-700 border-emerald-100",
  "International Relations":
    "bg-violet-50 text-violet-700 border-violet-100",
  "Government Schemes & Policies":
    "bg-orange-50 text-orange-700 border-orange-100",
  "Judiciary & Legal":
    "bg-yellow-50 text-yellow-700 border-yellow-100",
  "Appointments & Resignations":
    "bg-pink-50 text-pink-700 border-pink-100",
};

function ArticleCard({ article, onArticleClick, index }) {
  const categoryClass =
    categoryStyles[article.category] ||
    "bg-brand-50 text-brand-700 border-brand-100";

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: Math.min(index * 0.04, 0.35),
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
      }}
      onClick={() => onArticleClick(article.id)}
      className="group flex cursor-pointer flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_40px_-25px_rgba(15,23,42,0.3)] transition-shadow duration-300 hover:border-brand-200 hover:shadow-[0_20px_50px_-25px_rgba(79,70,229,0.3)]"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${categoryClass}`}
        >
          {article.category || "Current Affairs"}
        </span>

        {article.exam_relevance_score !== null &&
          article.exam_relevance_score !== undefined && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-600">
              <Sparkles className="h-3 w-3" />
              {article.exam_relevance_score}
            </span>
          )}
      </div>

      {/* Title */}
      <h2 className="mt-4 line-clamp-3 text-[17px] font-bold leading-6 tracking-tight text-slate-900 transition-colors group-hover:text-brand-700">
        {article.title}
      </h2>

      {/* Summary */}
      <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-500">
        {article.summary || "Read the complete current-affairs article."}
      </p>

      {/* Bottom */}
      <div className="mt-auto pt-5">
        <div className="mb-4 h-px bg-slate-100" />

        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-400">
              {article.source_name || "SAMACHAR.AI"}
            </p>

            <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-600">
              <CheckCircle2 className="h-3 w-3" />
              {article.verification_status || "Verified"}
            </div>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400 transition-all group-hover:bg-brand-50 group-hover:text-brand-600">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5">
      <div className="h-6 w-36 animate-pulse rounded-full bg-slate-100" />
      <div className="mt-5 h-6 w-full animate-pulse rounded bg-slate-100" />
      <div className="mt-2 h-6 w-4/5 animate-pulse rounded bg-slate-100" />
      <div className="mt-5 h-4 w-full animate-pulse rounded bg-slate-100" />
      <div className="mt-2 h-4 w-11/12 animate-pulse rounded bg-slate-100" />
      <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-slate-100" />
    </div>
  );
}

export default function Home({
  onArticleClick,
  searchQuery,
  selectedCategory,
}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadArticles = async () => {
      setLoading(true);
      setError("");

      try {
        let response;

        if (searchQuery?.trim()) {
          response = await searchNews(searchQuery.trim());
        } else if (selectedCategory) {
          response = await getCategory(selectedCategory);
        } else {
          response = await getToday();
        }

        if (cancelled) return;

        setArticles(response.data?.articles || []);
      } catch (err) {
        if (cancelled) return;

        console.error("Failed to load articles:", err);
        setArticles([]);
        setError(
          "Unable to load current affairs right now. Please try again."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(loadArticles, searchQuery ? 300 : 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, selectedCategory]);

  const heading = useMemo(() => {
    if (searchQuery?.trim()) {
      return `Search results for "${searchQuery.trim()}"`;
    }

    if (selectedCategory) {
      return selectedCategory;
    }

    return "Today's Current Affairs";
  }, [searchQuery, selectedCategory]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Hero / intro */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-brand-200/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Current Affairs
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Stay updated with the{" "}
              <span className="text-gradient">
                current affairs that matter.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Read concise, exam-focused current affairs, explore categories,
              and strengthen your preparation with daily practice.
            </p>
          </div>

          {/* Quick stats */}
          {!searchQuery && !selectedCategory && !loading && (
            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <Newspaper className="h-5 w-5 text-brand-600" />

                <p className="mt-3 text-2xl font-extrabold text-slate-900">
                  {articles.length}
                </p>

                <p className="mt-1 text-xs font-medium text-slate-400">
                  Articles today
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <Clock3 className="h-5 w-5 text-orange-500" />

                <p className="mt-3 text-2xl font-extrabold text-slate-900">
                  Daily
                </p>

                <p className="mt-1 text-xs font-medium text-slate-400">
                  Current-affairs updates
                </p>
              </div>

              <div className="hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:block">
                <Sparkles className="h-5 w-5 text-violet-500" />

                <p className="mt-3 text-2xl font-extrabold text-slate-900">
                  AI
                </p>

                <p className="mt-1 text-xs font-medium text-slate-400">
                  Relevance-focused processing
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* News */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              {searchQuery ? "Search" : selectedCategory ? "Category" : "Today"}
            </p>

            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {heading}
            </h2>
          </div>

          {!loading && (
            <span className="text-sm font-medium text-slate-400">
              {articles.length}{" "}
              {articles.length === 1 ? "article" : "articles"}
            </span>
          )}
        </div>

        {/* Search indicator */}
        {searchQuery?.trim() && (
          <div className="mt-5 flex items-center gap-2 rounded-2xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm text-brand-700">
            <Search className="h-4 w-4" />
            Showing results matching your search.
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="mt-8 rounded-3xl border border-rose-100 bg-rose-50 p-8 text-center">
            <p className="font-semibold text-rose-700">
              Something went wrong
            </p>

            <p className="mt-2 text-sm text-rose-500">
              {error}
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && articles.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Newspaper className="h-6 w-6" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              No articles found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Try another search or choose a different category.
            </p>
          </div>
        )}

        {/* Articles */}
        {!loading && !error && articles.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((article, index) => (
              <ArticleCard
                key={article.id || index}
                article={article}
                index={index}
                onArticleClick={onArticleClick}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}