from datetime import datetime, time, timedelta, timezone

from pipeline.database import Article, SessionLocal


IST = timezone(timedelta(hours=5, minutes=30))
NEWS_RETENTION_DAYS = 7


def archive_window(now=None):
    """Return the half-open UTC bounds for seven Indian calendar dates."""
    today = (now or datetime.now(timezone.utc)).astimezone(IST).date()
    start = today - timedelta(days=NEWS_RETENTION_DAYS - 1)
    end = today + timedelta(days=1)

    def utc_midnight(day):
        return datetime.combine(day, time.min, IST).astimezone(timezone.utc).replace(tzinfo=None)

    return utc_midnight(start), utc_midnight(end)


def prune_old_articles():
    cutoff, _ = archive_window()
    with SessionLocal.begin() as session:
        session.query(Article).filter(Article.created_at < cutoff).delete(synchronize_session=False)
