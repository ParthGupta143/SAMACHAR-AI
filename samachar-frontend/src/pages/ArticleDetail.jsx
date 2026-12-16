import { useEffect, useState } from "react";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { getArticle } from "../api";
import { Empty, SaveButton } from "../newspaper/Newspaper";
import { facts, imageFor, sourceUrl } from "../newspaper/model";

export default function ArticleDetail({ articleId, cached, saved, toggle, onRead }) {
  const [story, setStory] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (cached) return;
    if (!/^\d+$/.test(articleId || "")) {
      setError("Story not found.");
      return;
    }
    let active = true;
    getArticle(articleId).then(({ data }) => {
      if (active) setStory(data);
    }).catch((reason) => {
      if (active) setError(reason.response?.status === 404 ? "This story is no longer in the news archive." : "Could not load this story.");
    });
    return () => { active = false; };
  }, [articleId, cached]);

  const article = cached || story;
  const readId = article?.id;
  useEffect(() => {
    if (readId !== undefined) onRead(readId);
  }, [onRead, readId]);

  return <div className="np-wrap np-main">
    <article className="np-detail">
      <a className="np-text-button" href="#front"><ChevronLeft size={16} /> Front Page</a>
      {article ? <>
        <div className="np-card-top"><span className="np-kicker">{article.category}</span><SaveButton article={article} saved={saved} toggle={toggle} /></div>
        <h1>{article.title}</h1>
        <div className="np-meta">
          <span>{article.source_name}</span>
          {article.exam_relevance_score > 0 && <span>{article.exam_relevance_score}/10 relevance</span>}
          {article.verification_status && <span>{article.verification_status}</span>}
        </div>
        <img className="np-detail-image" src={imageFor(article)} alt="" />
        {article.summary && <p className="np-detail-summary">{article.summary}</p>}
        {[["Key Points", facts(article.key_points)], ["Important for Exams", facts(article.important_facts)]].map(([heading, items]) => (
          items.length > 0 && <section className="np-panel" key={heading}><h2>{heading}</h2><ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul></section>
        ))}
        {sourceUrl(article) && <a className="np-text-button" href={sourceUrl(article)} target="_blank" rel="noreferrer">Read the original story <ExternalLink size={16} /></a>}
      </> : <Empty alert={!!error}>{error || "Loading story…"}</Empty>}
    </article>
  </div>;
}
