# SAMACHAR.AI 🗞️

### AI-Powered Current Affairs Platform for Government Exam Aspirants

SAMACHAR.AI collects, filters, and summarizes exam-relevant news for UPSC, SSC, Banking, and other government exam aspirants. The newspaper edition brings daily current affairs, short summaries, and key insights into one place for reading and revision.

[Open the live site](https://samachar-ai-beta.vercel.app)

## Features

- **Newspaper Front Page** with exam-relevant headlines, short summaries, and key insights
- **Latest Edition selector** for browsing available editions from the past seven Indian calendar dates
- **Six Exam Desks** for browsing stories by exam focus
- **Daily A4 PDF** for downloading and printing the selected edition
- **16 news categories** with counts from the existing category API
- **Saved Stories and reading progress** stored in the current browser for each signed-in Clerk account
- **Dashboard and profile** with reading activity and access to saved stories
- **Daily Quiz and quiz history** through the existing quiz system
- **Clerk sign-in and registration** on separate screens
- **Article verification status, exam relevance scores, full-text search, and a mobile-friendly layout**

## Tech Stack

| Layer | Technology |
|---|---|
| News Sources | RSS feeds from 10+ sources |
| AI Processing | Groq API with LLaMA 3.3 70B |
| Backend | Python and FastAPI |
| Database | PostgreSQL on Supabase |
| Frontend | React and Tailwind CSS |
| Authentication | Clerk |
| Deployment | Vercel for the frontend and Render for the API |
| Scheduled Updates | GitHub Actions |

## Architecture

**RSS feeds → Python pipeline → Groq AI → PostgreSQL → FastAPI → React**

The Python pipeline fetches RSS headlines, selects and processes relevant stories, and saves them to PostgreSQL. FastAPI groups the stored articles into editions using their database insertion time in IST. The React frontend uses those editions for the Front Page, archive, and PDF download.

The archive covers the current Indian calendar date and the preceding six dates. The edition selector shows dates with available stories. Stories deleted before this update will only appear again if reimported.

## Run Locally

Use Python 3.12 and Node.js 20 or later.

### Backend

From the repository root, create a local `.env` file with your `DATABASE_URL` and `GROQ_API_KEY`. Use a development database for local testing.

```sh
python -m pip install -r requirements.txt
python -m uvicorn api.main:app --port 8000
```

### Frontend

Create `samachar-frontend/.env.local` with the following variables. Replace the Clerk placeholder with your publishable key.

```dotenv
REACT_APP_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
REACT_APP_API_URL=http://localhost:8000
```

In a second terminal, run:

```sh
cd samachar-frontend
npm ci
npm start
```

[Open the local app](http://localhost:3000)

To create a production build, run `npm run build` from `samachar-frontend`.

## Deployment and Scheduled Updates

The React frontend deploys to the existing **Vercel** project. Keep its production API URL pointed at the **Render** backend and use the existing Clerk publishable key.

The FastAPI backend deploys to the existing **Render** service and connects to **Supabase PostgreSQL**. Keep `DATABASE_URL` and `GROQ_API_KEY` in the Render service environment.

The **SAMACHAR.AI Auto Pipeline** GitHub Actions workflow calls the Render endpoint for news processing, then calls the quiz generation endpoint. You can also trigger the workflow manually from the **Actions** tab. The news pipeline prunes articles outside the seven-edition archive window.

| Scheduled time in IST | Cron in UTC |
|---|---|
| 11:30 AM | `0 6 * * *` |
| 7:30 PM | `0 14 * * *` |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/editions` | Available newspaper editions and their articles |
| GET | `/api/news/today` | Today's articles |
| GET | `/api/news/recent` | Recent articles |
| GET | `/api/news/category/{name}` | Articles in a category |
| GET | `/api/news/{id}` | Details for a single article |
| GET | `/api/categories` | News categories with article counts |
| GET | `/api/news/search/query?q=...` | Search articles |
| GET | `/api/stats` | Dashboard statistics |

## Roadmap

- [ ] Weekly digest email
- [ ] Mobile app

Built by [Parth Gupta](https://github.com/ParthGupta143) · B.Tech AI & Data Science, 2026