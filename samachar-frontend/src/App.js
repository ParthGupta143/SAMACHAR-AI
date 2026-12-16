import { useCallback, useEffect, useState } from "react";
import { SignIn, SignUp, useUser } from "@clerk/clerk-react";
import { getCategories, getEditions } from "./api";
import Navbar from "./components/Navbar";
import ArticleDetail from "./pages/ArticleDetail";
import Home from "./pages/Home";
import ProfilePage from "./pages/ProfilePage";
import QuizPage from "./pages/QuizPage";
import WeeklyDigest from "./pages/WeeklyDigest";
import { FrontPage, Masthead, NewspaperHeader, useRoute } from "./newspaper/Newspaper";
import { DailyPdf, Dashboard, ExamDesk, SavedStories } from "./newspaper/Study";
import { desks, indiaDay, lastSevenDays } from "./newspaper/model";
import "./newspaper/newspaper.css";

const goHome = () => { window.location.hash = "front"; };
const authAppearance = { variables: { colorPrimary: "#9b1736", colorText: "#182a37" } };

function categoryName(param) {
  try {
    return decodeURIComponent(param || "") || null;
  } catch {
    return null;
  }
}

function AccessPage() {
  const register = new URLSearchParams(window.location.search).get("auth") === "register";
  return <main className="np-auth">
    <section className="np-auth-intro">
      <Masthead />
      <h1>The Daily Brief</h1>
      <p>Read the latest edition, prepare with your exam desk and keep your revision in one place.</p>
    </section>
    <section className="np-auth-form" aria-label={register ? "Register" : "Login"}>
      {register
        ? <SignUp routing="hash" signInUrl="/?auth=login" forceRedirectUrl="/" appearance={authAppearance} />
        : <SignIn routing="hash" signUpUrl="/?auth=register" forceRedirectUrl="/" appearance={authAppearance} />}
    </section>
  </main>;
}

function readReader(key) {
  const defaults = { saved: [], reads: {}, goal: 5, desk: "upsc" };
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ? { ...defaults, ...value } : defaults;
  } catch {
    return defaults;
  }
}

function ReaderApp({ user }) {
  const route = useRoute();
  const [view, param] = route.split("/");
  const [categories, setCategories] = useState([]);
  const [frontEdition, setFrontEdition] = useState("");
  const [archive, setArchive] = useState({ state: "loading", editions: [] });
  const [attempt, setAttempt] = useState(0);
  const [storageError, setStorageError] = useState(false);
  const storageKey = `samachar.newspaper.v1.${user.id}`;
  const [reader, update] = useState(() => readReader(storageKey));

  useEffect(() => {
    let active = true;
    getCategories().then(({ data }) => {
      if (active) setCategories(data.categories || []);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setArchive({ state: "loading", editions: [] });
    getEditions(controller.signal).then(({ data }) => {
      if (!controller.signal.aborted) setArchive({ state: "ready", editions: data.editions });
    }).catch(() => {
      if (!controller.signal.aborted) setArchive({ state: "error", editions: [] });
    });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    const sync = (event) => {
      if (event.key === storageKey) update(readReader(storageKey));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [storageKey]);

  useEffect(() => {
    try {
      const next = JSON.stringify(reader);
      if (localStorage.getItem(storageKey) !== next) localStorage.setItem(storageKey, next);
    } catch {
      setStorageError(true);
    }
  }, [reader, storageKey]);

  function toggle(article) {
    update((current) => ({
      ...current,
      saved: current.saved.some((item) => item.id === article.id)
        ? current.saved.filter((item) => item.id !== article.id)
        : [article, ...current.saved],
    }));
  }

  const markRead = useCallback((articleId) => {
    const day = indiaDay();
    const cutoff = lastSevenDays()[0];
    update((current) => {
      const today = current.reads[day] || [];
      if (today.includes(articleId)) return current;
      const recent = Object.fromEntries(Object.entries(current.reads).filter(([date]) => date >= cutoff));
      return { ...current, reads: { ...recent, [day]: [...today, articleId] } };
    });
  }, []);

  const { editions, state } = archive;
  const stories = editions.flatMap(({ articles }) => articles);
  const desk = desks.find((item) => item.id === param) || desks[0];
  const selectedCategory = view === "category" ? categoryName(param) : null;
  const saved = reader.saved;
  const onCategorySelect = (category) => { window.location.hash = category ? `category/${encodeURIComponent(category)}` : "front"; };
  let page;
  switch (view) {
    case "quiz": page = <QuizPage onBack={goHome} />; break;
    case "digest": page = <WeeklyDigest saved={saved} toggle={toggle} />; break;
    case "profile": page = <ProfilePage />; break;
    case "dashboard": page = <Dashboard user={user} reader={reader} update={update} />; break;
    case "exam": page = <ExamDesk desk={desk} articles={stories} saved={saved} toggle={toggle} state={state} />; break;
    case "pdf": page = <DailyPdf editions={editions} state={state} />; break;
    case "saved": page = <SavedStories saved={saved} toggle={toggle} />; break;
    case "story": {
      const cached = [...stories, ...saved].find(({ id }) => String(id) === param);
      page = <ArticleDetail key={param} articleId={param} cached={cached} saved={saved} toggle={toggle} onRead={markRead} />;
      break;
    }
    case "category":
    case "search": page = <Home key={route} selectedCategory={selectedCategory} saved={saved} toggle={toggle} />; break;
    default: page = <FrontPage editions={editions} selection={frontEdition} select={setFrontEdition} state={state} retry={() => setAttempt((count) => count + 1)} saved={saved} toggle={toggle} />;
  }

  return <div className="np-site">
    <a className="np-skip" href="#newspaper-content" onClick={(event) => {
      event.preventDefault();
      document.getElementById("newspaper-content")?.focus();
    }}>Skip to content</a>
    <Navbar
      renderHeader={(openCategories) => <NewspaperHeader view={view} openCategories={openCategories} wire={editions[0]?.articles || []} currentDesk={desk.id}
        onDesk={(id) => { window.location.hash = `exam/${id}`; }} />}
      onQuiz={() => { window.location.hash = "quiz"; }}
      onDigest={() => { window.location.hash = "digest"; }}
      onHome={goHome}
      onProfile={() => { window.location.hash = "profile"; }}
      categories={categories}
      selectedCategory={selectedCategory || null}
      onCategorySelect={onCategorySelect}
    />
    {storageError && <p className="np-wrap np-error" role="alert">This browser could not save your reading progress or bookmarks.</p>}
    <main id="newspaper-content" tabIndex={-1}>{page}</main>
    <footer className="np-footer"><div className="np-wrap"><span>Samachar<span>.AI</span></span><a href="#digest">Weekly Digest</a></div></footer>
  </div>;
}

export default function App() {
  const { isSignedIn, isLoaded, user } = useUser();
  if (!isLoaded) return <p className="np-loading" role="status">Loading Samachar.AI…</p>;
  if (!isSignedIn) return <AccessPage />;
  return <ReaderApp key={user.id} user={user} />;
}
