import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { BookOpen, Flame, Target, Trophy } from "lucide-react";
import { BASE_URL, getProfile } from "../api";
import axios from "axios";
import { Empty, PageHead } from "../newspaper/Newspaper";
import { formatDay } from "../newspaper/model";

export default function ProfilePage() {
  const { user } = useUser();
  const userId = user?.id;
  const [profile, setProfile] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    const controller = new AbortController();
    getProfile(userId).then(({ data }) => {
      if (active) setProfile(data);
    }).catch(() => {
      if (active) setFailed(true);
    });
    axios.get(`${BASE_URL}/api/leaderboard`, { signal: controller.signal }).then(({ data }) => {
      if (active) setLeaderboard(data);
    }).catch(() => {
      if (active) setLeaderboard([]);
    });
    return () => { active = false; controller.abort(); };
  }, [userId]);

  const history = profile?.history || [];
  const best = history.length ? Math.max(...history.map((attempt) => attempt.percentage)) : 0;
  const stats = [
    [BookOpen, "Quizzes taken", profile?.total_attempts],
    [Target, "Average score", profile && `${profile.avg_score}%`],
    [Trophy, "Best score", profile && `${Math.round(best)}%`],
    [Flame, "Current streak", profile && (profile.streak || 0)],
  ];
  return <div className="np-wrap np-main">
    <PageHead kicker="Aspirant Desk" title="My Profile" />
    <section className="np-panel np-account">
      {user?.imageUrl && <img src={user.imageUrl} width="65" height="65" alt="" />}
      <div><h2>{user?.fullName || user?.firstName || "Aspirant"}</h2><p>{user?.primaryEmailAddress?.emailAddress}</p></div>
    </section>
    {failed && <Empty alert>Could not load your quiz history.</Empty>}
    <div className="np-stat-grid">{stats.map(([Icon, label, value]) => (
      <div className="np-panel np-stat" key={label}><Icon size={21} /><strong>{value ?? "—"}</strong><span>{label}</span></div>
    ))}</div>
    <div className="np-dashboard-grid">
      <section className="np-panel">
        <h2>Quiz history</h2>
        {history.map((attempt, index) => (
          <div className="np-dash-row" key={`${attempt.date}-${index}`}>
            <span>{formatDay(attempt.date.slice(0, 10))}</span>
            <strong>{attempt.score} / {attempt.total}</strong>
          </div>
        ))}
        {!history.length && !failed && <p>{profile ? "Complete a daily quiz to start your history." : "Loading your quiz history…"}</p>}
        <a className="np-text-button" href="#quiz">Open daily quiz</a>
      </section>
      <section className="np-panel">
        <h2>Leaderboard</h2>
        {leaderboard?.map((entry, index) => (
          <div className="np-dash-row" key={entry.user_id}>
            <span>#{index + 1} {entry.user_id === userId ? "You" : "Samachar.AI reader"}</span>
            <strong>{entry.avg_score}%</strong>
          </div>
        ))}
        {!leaderboard?.length && <p>{leaderboard ? "No leaderboard results are available." : "Loading the leaderboard…"}</p>}
      </section>
    </div>
  </div>;
}
