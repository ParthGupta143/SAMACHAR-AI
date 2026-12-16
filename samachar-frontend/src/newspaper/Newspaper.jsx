import { useEffect, useState } from "react";
import { UserButton } from "@clerk/clerk-react";
import {
  Bookmark, BookOpen, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock3,
  FileText, GraduationCap, LayoutDashboard, Menu, Newspaper, Radio, Search, UserRound,
} from "lucide-react";
import { desks, formatDay, imageFor, indiaDay } from "./model";

export const storyLink = (article) => `#story/${article.id}`;

export function Masthead() {
  return <span className="np-masthead">Samachar<span>.AI</span><small>Current Affairs for Aspirants</small></span>;
}

export function NewspaperHeader({ view, openCategories, wire, currentDesk, onDesk }) {
  const [headline, setHeadline] = useState(0);
  const top = wire[headline % Math.max(1, wire.length)];
  const navClass = (id) => view === id ? "np-nav-link is-active" : "np-nav-link";
  return (
    <header className="np-header">
      <div className="np-mast np-wrap">
        <div className="np-edition-mark">
          <span className="np-kicker"><i /> India Edition</span>
          {formatDay(indiaDay(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
        <a href="#front" aria-label="Samachar.AI front page"><Masthead /></a>
        <div className="np-mast-actions">
          <a className="np-icon" href="#search" aria-label="Search news"><Search size={18} /></a>
          <a className="np-outline np-profile-link" href="#profile" aria-label="My Profile"><UserRound size={17} /> <span>My Profile</span></a>
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
      <div className="np-nav-border">
        <nav className="np-wrap np-nav" aria-label="Newspaper">
          <a href="#front" className={navClass("front")} aria-current={view === "front" ? "page" : undefined}><Newspaper /> Front Page</a>
          <div className={`np-desk-menu ${navClass("exam")}`}>
            <GraduationCap />
            <select aria-label="Exam Desks" value={view === "exam" ? currentDesk : ""} onChange={(event) => onDesk(event.target.value)}>
              <option value="" disabled>Exam Desks</option>
              {desks.map((desk) => <option key={desk.id} value={desk.id}>{desk.name}</option>)}
            </select>
            <ChevronDown size={13} />
          </div>
          <a href="#quiz" className={navClass("quiz")} aria-current={view === "quiz" ? "page" : undefined}><BookOpen /> Daily Quiz</a>
          <a href="#pdf" className={navClass("pdf")} aria-current={view === "pdf" ? "page" : undefined}><FileText /> Daily PDF</a>
          <a href="#saved" className={navClass("saved")} aria-current={view === "saved" ? "page" : undefined}><Bookmark /> Saved</a>
          <button type="button" className={navClass("category")} onClick={openCategories}><Menu /> Categories</button>
          <a href="#dashboard" className={`${navClass("dashboard")} np-dash-nav`} aria-current={view === "dashboard" ? "page" : undefined}><LayoutDashboard /> My Dashboard</a>
        </nav>
      </div>
      {top && (
        <div className="np-wire">
          <div className="np-wrap np-wire-content">
            <strong><Radio size={15} /> News Wire</strong>
            <a href={storyLink(top)}>{top.title}</a>
            <button type="button" aria-label="Previous headline" disabled={wire.length < 2} onClick={() => setHeadline((headline % wire.length + wire.length - 1) % wire.length)}><ChevronLeft size={17} /></button>
            <button type="button" aria-label="Next headline" disabled={wire.length < 2} onClick={() => setHeadline((headline + 1) % wire.length)}><ChevronRight size={17} /></button>
          </div>
        </div>
      )}
    </header>
  );
}

export function PageHead({ kicker, title, description, children }) {
  return <div className="np-page-head">
    <div>{kicker && <p className="np-kicker">{kicker}</p>}<h1>{title}</h1>{description && <p>{description}</p>}</div>
    {children}
  </div>;
}

export function Empty({ children, alert = false }) {
  return <div className="np-empty" role={alert ? "alert" : "status"}><Newspaper size={24} /><div>{children}</div></div>;
}

export function EditionSelect({ editions, value, onChange, latest = false }) {
  return <label className="np-edition-select">
    <CalendarDays size={17} />
    <select aria-label="Choose edition" value={value} disabled={!editions.length} onChange={(event) => onChange(event.target.value)}>
      {latest && <option value="">Latest edition</option>}
      {editions.map(({ date }) => <option key={date} value={date}>{formatDay(date)}</option>)}
    </select>
    <ChevronDown size={14} />
  </label>;
}

export function SaveButton({ article, saved, toggle }) {
  const active = saved.some((item) => item.id === article.id);
  return <button type="button" className="np-save" aria-pressed={active} aria-label={`${active ? "Unsave" : "Save"} ${article.title}`} onClick={() => toggle(article)}>
    <Bookmark size={18} fill={active ? "currentColor" : "none"} />
  </button>;
}

function Relevance({ article }) {
  return article.exam_relevance_score > 0 && <span className="np-relevance">{article.exam_relevance_score}/10 relevance</span>;
}

export function DeskLinks() {
  return <div className="np-desk-grid">
    {desks.map(({ id, name, label, icon: Icon }) => (
      <a key={id} href={`#exam/${id}`}><Icon size={22} /><strong>{name}</strong><small>{label}</small></a>
    ))}
  </div>;
}

export function StoryGrid({ articles, saved, toggle }) {
  return <div className="np-story-grid">{articles.map((article) => (
    <article className="np-card" key={article.id}>
      <a className="np-card-image" tabIndex={-1} aria-hidden="true" href={storyLink(article)}>
        <img src={imageFor(article)} alt="" loading="lazy" />
      </a>
      <div className="np-card-body">
        <div className="np-card-top"><span className="np-kicker">{article.category}</span><SaveButton article={article} saved={saved} toggle={toggle} /></div>
        <h2><a href={storyLink(article)}>{article.title}</a></h2>
        {article.summary && <p>{article.summary}</p>}
        <div className="np-meta"><span>{article.source_name}</span><Relevance article={article} /></div>
      </div>
    </article>
  ))}</div>;
}

export function FrontPage({ editions, selection, select, state, retry, saved, toggle }) {
  const selected = editions.some(({ date }) => date === selection) ? selection : "";
  const edition = editions.find(({ date }) => date === selected) || editions[0];
  const [lead, ...others] = edition?.articles || [];
  let status;
  if (state === "loading") status = <Empty>Loading the latest edition…</Empty>;
  else if (state === "error") status = <Empty alert>Could not load the editions. <button type="button" className="np-text-button" onClick={retry}>Try again</button></Empty>;
  else if (!lead) status = <Empty>No editions are available for the past seven days.</Empty>;
  const readMinutes = Math.max(1, Math.ceil((lead?.summary || "").split(/\s+/).length / 160));
  return (
    <div className="np-wrap np-main">
      <PageHead title="The Daily Brief">
        <EditionSelect editions={editions} latest value={selected} onChange={select} />
      </PageHead>
      {status || <>
        <div className="np-lead-grid">
          <article className="np-lead">
            <img src={imageFor(lead)} alt="" fetchPriority="high" />
            <div className="np-lead-top"><span>Lead Story</span><SaveButton article={lead} saved={saved} toggle={toggle} /></div>
            <div className="np-lead-body">
              <p className="np-kicker">{lead.category}</p>
              <h2><a href={storyLink(lead)}>{lead.title}</a></h2>
              <div className="np-meta"><Relevance article={lead} /><span><Clock3 size={15} /> {readMinutes} min read</span><span>{lead.source_name}</span></div>
            </div>
          </article>
          <aside className="np-headlines">
            <h2>Top Headlines</h2>
            {others.slice(0, 4).map((article) => (
              <a className="np-headline" key={article.id} href={storyLink(article)}>
                <div><span className="np-kicker">{article.category}</span><h3>{article.title}</h3><span className="np-source">{article.source_name}</span></div>
                <img src={imageFor(article)} alt="" loading="lazy" />
              </a>
            ))}
            {!others.length && <p className="np-headline np-source">This edition contains one story.</p>}
          </aside>
        </div>
      </>}
      <section className="np-section">
        <h2 className="np-section-title">Exam Desks</h2>
        <DeskLinks />
      </section>
      {lead && others.length > 0 && <section className="np-section">
        <h2 className="np-section-title">More from this edition</h2>
        <StoryGrid articles={others} saved={saved} toggle={toggle} />
      </section>}
    </div>
  );
}

export function useRoute() {
  const currentRoute = () => window.location.hash.slice(1) || "front";
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const listener = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, []);
  return route;
}
