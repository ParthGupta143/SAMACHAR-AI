import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/clerk-react";

import { useState } from "react";
import {
  Menu,
  X,
  Home,
  BrainCircuit,
  Newspaper,
  User,
  Search,
  ChevronRight,
} from "lucide-react";

export default function Navbar({
  onSearch,
  onQuiz,
  onDigest,
  onHome,
  onProfile,
  categories = [],
  selectedCategory,
  onCategorySelect,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const categoryIcons = {
    "Politics & Governance": "🏛️",
    "Defense & Security": "🛡️",
    "Economy & Banking": "💰",
    "Science & Technology": "🚀",
    "Environment & Ecology": "🌿",
    "International Relations": "🌍",
    "Government Schemes & Policies": "📜",
    "Judiciary & Legal": "⚖️",
    "Appointments & Resignations": "👤",
  };

  const goHome = () => {
    onCategorySelect(null);
    onHome();
    setMenuOpen(false);
  };

  const selectCategory = (category) => {
    onCategorySelect(category);
    setMenuOpen(false);
  };

  return (
    <>
      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">

        {/* =================================================
            MAIN NAVBAR
        ================================================== */}

        <div className="mx-auto flex h-[88px] max-w-7xl items-center px-5 sm:px-8">

          {/* ================= LOGO ================= */}

          <button
            onClick={goHome}
            className="flex items-center gap-3 text-left"
          >
            {/* Logo icon */}

            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-orange-400 shadow-lg shadow-violet-200">

              {/* document icon */}

              <div className="relative h-7 w-6 rounded-md border-[2px] border-white">
                <div className="absolute left-1 top-2 h-[2px] w-3 rounded-full bg-white" />
                <div className="absolute left-1 top-[13px] h-[2px] w-3 rounded-full bg-white" />
                <div className="absolute left-1 top-[18px] h-[2px] w-2 rounded-full bg-white" />
              </div>

              {/* notification dot */}

              <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-orange-400 ring-2 ring-violet-600" />
            </div>

            {/* Logo text */}

            <div className="hidden sm:block">
              <div className="text-[25px] font-extrabold tracking-tight leading-none">
                <span className="text-slate-900">Samachar</span>
                <span className="text-violet-600">.AI</span>
              </div>

              <p className="mt-1 text-xs font-medium text-slate-400">
                AI-Powered Current Affairs
              </p>
            </div>

            {/* Mobile logo */}

            <div className="sm:hidden">
              <div className="text-xl font-extrabold tracking-tight">
                <span className="text-slate-900">Samachar</span>
                <span className="text-violet-600">.AI</span>
              </div>

              <p className="text-[9px] font-medium text-slate-400">
                AI-Powered Current Affairs
              </p>
            </div>
          </button>

          {/* ================= DESKTOP NAV ================= */}

          <div className="ml-auto hidden items-center gap-2 lg:flex">

            {/* HOME */}

            <button
              onClick={goHome}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                selectedCategory === null
                  ? "bg-violet-50 text-violet-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-violet-600"
              }`}
            >
              <Home className="h-[18px] w-[18px]" />
              Home
            </button>

            {/* DAILY QUIZ */}

            <button
              onClick={onQuiz}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-violet-600"
            >
              <BrainCircuit className="h-[18px] w-[18px]" />
              Daily Quiz
            </button>

            {/* WEEKLY DIGEST */}

            <button
              onClick={onDigest}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-violet-600"
            >
              <Newspaper className="h-[18px] w-[18px]" />
              Weekly Digest
            </button>

            {/* PROFILE */}

            <button
              onClick={onProfile}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-violet-600"
            >
              <User className="h-[18px] w-[18px]" />
              Profile
            </button>

            {/* ================= DESKTOP CATEGORY HAMBURGER ================= */}

            <SignedIn>
              <button
                onClick={() => setMenuOpen(true)}
                className="ml-2 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                aria-label="Open categories"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SignedIn>

            {/* LOGIN */}

            <SignedOut>
              <SignInButton mode="modal">
                <button className="ml-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700">
                  Login
                </button>
              </SignInButton>
            </SignedOut>

            {/* USER */}

            <SignedIn>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox:
                      "w-11 h-11 ring-2 ring-violet-100 hover:ring-violet-300 transition",
                  },
                }}
              />
            </SignedIn>
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <div className="ml-auto flex items-center gap-3 lg:hidden">

            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md">
                  Login
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <button
                onClick={() => setMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SignedIn>
          </div>
        </div>

        {/* =================================================
            SEARCH BAR
        ================================================== */}

        <div className="border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-5 py-3 sm:px-8">

            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search current affairs..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-50"
              />
            </div>

          </div>
        </div>
      </nav>

      {/* =====================================================
          MENU / CATEGORY DRAWER
      ====================================================== */}

      {menuOpen && (
        <>
          {/* ================= OVERLAY ================= */}

          <div
            className="fixed inset-0 z-[60] bg-slate-950/30 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />

          {/* ================= DRAWER ================= */}

          <aside className="fixed right-0 top-0 z-[70] flex h-full w-[360px] max-w-[90vw] flex-col bg-white shadow-2xl">

            {/* ================= DRAWER HEADER ================= */}

            <div className="border-b border-slate-100 bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-5 text-white">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-lg font-extrabold">
                    Samachar<span className="text-orange-300">.AI</span>
                  </p>

                  {/* Desktop */}

                  <p className="mt-1 text-xs text-violet-100">
                    Browse current affairs
                  </p>
                </div>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>

              </div>
            </div>

            {/* ================= DRAWER CONTENT ================= */}

            <div className="flex-1 overflow-y-auto px-4 py-5">

              {/* =================================================
                  MOBILE ONLY NAVIGATION
              ================================================== */}

              <div className="lg:hidden">

                <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Navigation
                </p>

                <div className="mt-2 space-y-1">

                  {/* HOME */}

                  <button
                    onClick={goHome}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                  >
                    <Home className="h-5 w-5" />
                    <span className="flex-1">Home</span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </button>

                  {/* DAILY QUIZ */}

                  <button
                    onClick={() => {
                      onQuiz();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                  >
                    <BrainCircuit className="h-5 w-5" />
                    <span className="flex-1">Daily Quiz</span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </button>

                  {/* WEEKLY DIGEST */}

                  <button
                    onClick={() => {
                      onDigest();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                  >
                    <Newspaper className="h-5 w-5" />
                    <span className="flex-1">Weekly Digest</span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </button>

                  {/* PROFILE */}

                  <button
                    onClick={() => {
                      onProfile();
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                  >
                    <User className="h-5 w-5" />
                    <span className="flex-1">Profile</span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </button>

                </div>

              </div>

              {/* =================================================
                  CATEGORY SECTION
              ================================================== */}

              <div className="my-5 border-t border-slate-200" />

              <div className="px-2">

                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Browse Categories
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Explore current affairs topic-wise
                </p>

              </div>

              <div className="mt-3 space-y-1">

                {/* ALL NEWS */}

                <button
                  onClick={goHome}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all ${
                    selectedCategory === null
                      ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                      : "text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-base ${
                      selectedCategory === null
                        ? "bg-white/15"
                        : "bg-slate-100"
                    }`}
                  >
                    📰
                  </span>

                  <span className="flex-1 text-sm font-medium">
                    All News
                  </span>

                  {selectedCategory === null && (
                    <span className="text-xs font-bold">✓</span>
                  )}
                </button>

                {/* CATEGORIES */}

                {categories.map((cat) => {
                  const isSelected =
                    selectedCategory === cat.name;

                  return (
                    <button
                      key={cat.name}
                      onClick={() => selectCategory(cat.name)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                        isSelected
                          ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                          : "text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                      }`}
                    >

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base ${
                          isSelected
                            ? "bg-white/15"
                            : "bg-slate-100"
                        }`}
                      >
                        {categoryIcons[cat.name] || "📌"}
                      </span>

                      <span className="flex-1 text-sm font-medium">
                        {cat.name}
                      </span>

                      {isSelected && (
                        <span className="text-xs font-bold">
                          ✓
                        </span>
                      )}

                    </button>
                  );
                })}

              </div>

              {/* =================================================
                  ACCOUNT — MOBILE
              ================================================== */}

              <SignedIn>
                <div className="mt-6 border-t border-slate-200 pt-5">

                  <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Account
                  </p>

                  <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 p-3">

                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Your Account
                      </p>

                      <p className="text-xs text-slate-400">
                        Manage your profile
                      </p>
                    </div>

                    <UserButton
                      afterSignOutUrl="/"
                      appearance={{
                        elements: {
                          avatarBox:
                            "w-10 h-10 ring-2 ring-violet-100 hover:ring-violet-300 transition",
                        },
                      }}
                    />

                  </div>

                </div>
              </SignedIn>

            </div>
          </aside>
        </>
      )}
    </>
  );
}