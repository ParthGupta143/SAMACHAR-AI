import { useEffect, useState } from "react";
import { Bookmark, BookOpen, Brain, Download, FileText, Target } from "lucide-react";
import { getProfile } from "../api";
import { DeskLinks, EditionSelect, Empty, Masthead, PageHead, StoryGrid, storyLink } from "./Newspaper";
import { desks, formatDay, groupByCategory, lastSevenDays, selectDeskStories } from "./model";

export function ExamDesk({ desk, articles, saved, toggle, state }) {
  const stories = selectDeskStories(desk, articles);
  return <div className="np-wrap np-main">
    <PageHead kicker="Exam Desks" title={`${desk.name} Desk`} description={desk.focus} />
    <DeskLinks />
    <section className="np-section">
      <h2 className="np-section-title">This week’s stories</h2>
      {state === "loading" ? <Empty>Loading stories…</Empty> :
        state === "error" ? <Empty alert>Could not load these stories. Open the Front Page to retry.</Empty> :
          stories.length ? <StoryGrid articles={stories} saved={saved} toggle={toggle} /> :
            <Empty>No stories from the current editions match this desk yet.</Empty>}
    </section>
  </div>;
}

export function SavedStories({ saved, toggle }) {
  return <div className="np-wrap np-main">
    <PageHead kicker="Reading List" title="Saved Stories" description="Keep important stories handy for revision on this device." />
    {saved.length ? <StoryGrid articles={saved} saved={saved} toggle={toggle} /> :
      <Empty>Use the bookmark icon on any story to save it here. <a className="np-text-button" href="#front">Browse the front page</a></Empty>}
  </div>;
}

export function DailyPdf({ editions, state }) {
  const [selection, setSelection] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const edition = editions.find(({ date }) => date === selection) || editions[0];
  const groups = groupByCategory(edition?.articles || []);
  async function download() {
    if (!edition) return;
    setBusy(true);
    setError("");
    try {
      const { createEditionPdf } = await import("./editionPdf");
      const bytes = await createEditionPdf(edition);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `Samachar-AI-${edition.date}.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setError("The PDF could not be created. Try downloading again.");
    } finally {
      setBusy(false);
    }
  }
  return <div className="np-wrap np-main">
    <PageHead kicker="Edition Archive" title="The Daily PDF" description="Download a complete day of current affairs for offline revision." />
    {edition ? <div className="np-study-grid">
      <section className="np-paper" aria-label="Newspaper contents">
        <div className="np-paper-date"><span>India Edition</span><span>{formatDay(edition.date)}</span></div>
        <Masthead />
        <h2>In this edition</h2>
        {groups.map(([category, articles]) => (
          <section className="np-paper-group" key={category}>
            <h3 className="np-kicker">{category}</h3>
            <ul>{articles.map((article) => <li key={article.id}><a href={storyLink(article)}>{article.title}</a></li>)}</ul>
          </section>
        ))}
      </section>
      <aside className="np-panel">
        <FileText className="np-feature-icon" size={24} />
        <h2>Download edition</h2>
        <p>Includes the complete edition, grouped by subject, with summaries, key points, exam facts and source links.</p>
        <EditionSelect editions={editions} value={edition.date} onChange={(day) => { setSelection(day); setError(""); }} />
        <p className="np-help">{edition.articles.length} stories · A4 PDF</p>
        <button type="button" className="np-primary" disabled={busy} onClick={download}><Download size={17} /> {busy ? "Preparing PDF…" : "Download PDF"}</button>
        {error && <p className="np-error" role="alert">{error}</p>}
      </aside>
    </div> : <Empty alert={state === "error"}>{state === "loading" ? "Loading editions…" : state === "error" ? "Could not load editions. Open the Front Page to retry." : "No editions are available to download yet."}</Empty>}
  </div>;
}

export function Dashboard({ user, reader, update }) {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    getProfile(user.id).then(({ data }) => {
      if (active) { setProfile(data); setStatus("ready"); }
    }).catch(() => {
      if (active) setStatus("error");
    });
    return () => { active = false; };
  }, [user.id]);

  const days = lastSevenDays();
  const activity = days.map((day) => reader.reads[day]?.length || 0);
  const history = profile?.history || [];
  const questions = history.reduce((sum, entry) => sum + entry.total, 0);
  const correct = history.reduce((sum, entry) => sum + entry.score, 0);
  const todayReads = activity[activity.length - 1];
  const cards = [
    [BookOpen, "Stories read this week", activity.reduce((sum, count) => sum + count, 0)],
    [Bookmark, "Saved stories", reader.saved.length],
    [Brain, "Quizzes taken", profile?.total_attempts ?? "—"],
    [Target, "Quiz accuracy", questions ? `${Math.round(100 * correct / questions)}%` : "—"],
  ];

  return <div className="np-wrap np-main">
    <PageHead kicker="Aspirant Desk" title="My Dashboard" description={`Your reading and quiz activity, ${user.firstName || "Aspirant"}.`} />
    <div className="np-stat-grid">{cards.map(([Icon, label, value]) => (
      <div className="np-panel np-stat" key={label}><Icon size={22} /><strong>{value}</strong><span>{label}</span></div>
    ))}</div>
    <div className="np-dashboard-grid">
      <section className="np-panel">
        <h2>Reading activity</h2>
        <p className="np-help">Unique stories opened on this device over the past seven days</p>
        <ul className="np-chart" aria-label="Stories read by day">{days.map((day, index) => (
          <li key={day}><b>{activity[index]}</b><span className="np-bar" aria-hidden="true" style={{ height: Math.max(3, 60 * activity[index] / Math.max(1, ...activity)) }} /><span>{formatDay(day, { weekday: "short" })}</span></li>
        ))}</ul>
      </section>
      <section className="np-panel np-goal">
        <h2>Daily reading goal</h2>
        <p><strong>{todayReads}</strong> / {reader.goal} stories</p>
        <progress aria-label="Daily reading goal" value={Math.min(reader.goal, todayReads)} max={reader.goal} />
        <div className="np-preferences">
          <label>Target <select value={reader.goal} onChange={(event) => update((value) => ({ ...value, goal: Number(event.target.value) }))}>
            {[3, 5, 10, 15, 20].map((number) => <option key={number} value={number}>{number} stories</option>)}
          </select></label>
          <label>Exam <select value={reader.desk} onChange={(event) => update((value) => ({ ...value, desk: event.target.value }))}>
            {desks.map((desk) => <option key={desk.id} value={desk.id}>{desk.name}</option>)}
          </select></label>
        </div>
        <a className="np-primary" href={`#exam/${reader.desk}`}>Open my exam desk</a>
      </section>
      <section className="np-panel">
        <h2>Recent quiz results</h2>
        {history.slice(0, 5).map((attempt, index) => <div className="np-dash-row" key={index}>
          <span>{formatDay(attempt.date.slice(0, 10))}</span><strong>{attempt.score} / {attempt.total}</strong>
        </div>)}
        {!history.length && <p>{status === "loading" ? "Loading quiz activity…" : status === "error" ? "Quiz activity is unavailable right now." : "Complete a daily quiz to see your first result here."}</p>}
        <a className="np-text-button" href="#quiz">Open daily quiz</a>
      </section>
      <section className="np-panel">
        <h2>Saved for revision</h2>
        {reader.saved.slice(0, 4).map((article) => <a className="np-dash-row" key={article.id} href={storyLink(article)}>{article.title}</a>)}
        {!reader.saved.length && <p>Bookmark stories you want to revisit.</p>}
        <a className="np-text-button" href="#saved">View saved stories</a>
      </section>
    </div>
  </div>;
}
