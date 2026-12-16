import { useEffect, useState } from "react";
import { getWeeklyDigest } from "../api";
import { Empty, PageHead, StoryGrid } from "../newspaper/Newspaper";

export default function WeeklyDigest({ saved, toggle }) {
  const [result, setResult] = useState({ status: "loading", articles: [] });
  useEffect(() => {
    let active = true;
    getWeeklyDigest().then(({ data }) => {
      if (active) setResult({ status: "ready", articles: data.articles || [] });
    }).catch(() => {
      if (active) setResult({ status: "error", articles: [] });
    });
    return () => { active = false; };
  }, []);

  return <div className="np-wrap np-main">
    <PageHead title="Weekly Digest" description="The week’s top stories ranked by exam relevance." />
    {result.status === "loading" ? <Empty>Loading the weekly digest…</Empty> :
      result.status === "error" ? <Empty alert>Could not load the weekly digest.</Empty> :
        result.articles.length ? <StoryGrid articles={result.articles} saved={saved} toggle={toggle} /> :
          <Empty>No stories are available for the weekly digest yet.</Empty>}
  </div>;
}
