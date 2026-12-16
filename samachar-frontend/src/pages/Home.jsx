import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getCategory, searchNews } from "../api";
import { Empty, PageHead, StoryGrid } from "../newspaper/Newspaper";

export default function Home({ selectedCategory, saved, toggle }) {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState({ status: "idle", articles: [] });
  const query = search.trim();

  useEffect(() => {
    if (!selectedCategory && query.length < 2) return;
    let active = true;
    const timer = setTimeout(async () => {
      setResult({ status: "loading", articles: [] });
      try {
        const response = selectedCategory ? await getCategory(selectedCategory) : await searchNews(query);
        if (active) setResult({ status: "ready", articles: response.data.articles || [] });
      } catch (error) {
        if (active) setResult({ status: error.response?.status === 404 ? "ready" : "error", articles: [] });
      }
    }, selectedCategory ? 0 : 300);
    return () => { active = false; clearTimeout(timer); };
  }, [selectedCategory, query]);

  return <div className="np-wrap np-main">
    <PageHead title={selectedCategory || "Search the Newspaper"} />
    {!selectedCategory && <label className="np-search">
      <Search size={19} /><input aria-label="Search current affairs" value={search} placeholder="Search current affairs…" onChange={(event) => {
        setSearch(event.target.value);
        setResult({ status: "idle", articles: [] });
      }} />
    </label>}
    {!selectedCategory && query.length < 2 ? <Empty>Enter at least two characters to search.</Empty> :
      result.status === "idle" || result.status === "loading" ? <Empty>Loading stories…</Empty> :
        result.status === "error" ? <Empty alert>Could not load stories. Please try again.</Empty> :
          result.articles.length ? <StoryGrid articles={result.articles} saved={saved} toggle={toggle} /> :
            <Empty>No stories found.</Empty>}
  </div>;
}
