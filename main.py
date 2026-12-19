from datetime import timedelta

from pipeline.database import Article, SessionLocal, init_db, save_articles
from pipeline.editions import archive_window
from pipeline.fetcher import fetch_headlines, save_raw_articles
from pipeline.processor import process_all


if __name__ == "__main__":
    print("🚀 SAMACHAR.AI Pipeline Starting...")
    init_db()

    articles = fetch_headlines()
    if not articles:
        raise SystemExit("No articles fetched. Check the RSS feed logs.")

    save_raw_articles(articles)

    processed = process_all(articles)
    if not processed:
        raise SystemExit(
            "No exam-relevant articles were processed. Check the RSS and Groq logs."
        )

    save_articles(processed)

    _, tomorrow_start = archive_window()
    today_start = tomorrow_start - timedelta(days=1)

    with SessionLocal() as session:
        today_count = (
            session.query(Article)
            .filter(
                Article.created_at >= today_start,
                Article.created_at < tomorrow_start,
            )
            .count()
        )

    print(f"Articles in today's IST edition: {today_count}")

    if today_count == 0:
        raise SystemExit("Today's IST edition is empty after saving articles.")