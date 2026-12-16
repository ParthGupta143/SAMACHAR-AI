import { Banknote, Building2, ClipboardList, Landmark, Shield, TrainFront } from "lucide-react";

const polity = "Politics & Governance";
const economy = "Economy & Banking";
const world = "International Relations";
const science = "Science & Technology";
const environment = "Environment & Ecology";
const defence = "Defense & Security";
const schemes = "Government Schemes & Policies";
const reports = "Reports & Indexes";
const awards = "Awards & Honors";
const appointments = "Appointments & Resignations";
const summits = "Summits & Conferences";
const judiciary = "Judiciary & Legal";
const agriculture = "Agriculture & Rural Development";

export const desks = [
  {
    id: "upsc", name: "UPSC", label: "Civil Services", icon: Landmark,
    focus: "Governance, economy, environment, science and international affairs for General Studies.",
    topics: [polity, economy, world, environment, science, schemes, judiciary, reports, defence, summits, agriculture],
  },
  {
    id: "state-psc", name: "State PSC", label: "State Services", icon: Building2,
    focus: "State policy, local governance and rural development. State-specific stories appear first when available.",
    topics: [polity, schemes, agriculture, judiciary, environment, economy, world, science, "Sports"],
    priority: /\b(?:state government|state cabinet|state assembly|chief minister|panchayat|municipality|district|uttar pradesh|lucknow)\b/i,
  },
  {
    id: "ssc", name: "SSC", label: "Staff Selection", icon: ClipboardList,
    focus: "General Awareness with an emphasis on names, dates, awards, appointments, sports and major schemes.",
    topics: [awards, appointments, "Sports", "Important Days", "Books & Authors", schemes, science, polity, economy, world, reports],
  },
  {
    id: "banking", name: "Banking", label: "Banking & Finance", icon: Banknote,
    focus: "Banking awareness, RBI decisions, economic indicators, financial inclusion and regulation.",
    topics: [economy],
    match: /\b(?:rbi|sebi|bank(?:s|ing)?|repo rate|inflation|gdp|monetary policy|fiscal deficit|financial inclusion|upi|insurance|fintech)\b/i,
  },
  {
    id: "railways", name: "Railways", label: "Railway Recruitment", icon: TrainFront,
    focus: "Rail and transport updates alongside Railway Recruitment General Awareness topics.",
    topics: [science, polity, schemes, environment, economy, world, "Sports", awards],
    match: /\b(?:railways?|rail\s|vande bharat|kavach|railway board|metro rail|freight corridors?)\b/i,
  },
  {
    id: "defence", name: "Defence", label: "NDA & CDS", icon: Shield,
    focus: "Defence exercises, strategic affairs, military technology and General Knowledge.",
    topics: [defence, world, science],
    match: /\b(?:armed forces|military|indian navy|indian army|air force|defence|defense|drdo|naval|missile)\b/i,
  },
];

export function selectDeskStories(desk, stories) {
  const ranked = stories.flatMap((article) => {
    const body = [article.title, article.summary, ...facts(article.key_points)].join(" ");
    const topic = desk.topics.indexOf(article.category);
    const strongMatch = desk.match?.test(body) || desk.priority?.test(body);
    return strongMatch || topic >= 0 ? [{ article, rank: strongMatch ? -1 : topic }] : [];
  });
  return ranked.sort((a, b) => a.rank - b.rank ||
    Number(b.article.exam_relevance_score || 0) - Number(a.article.exam_relevance_score || 0))
    .map(({ article }) => article);
}

const imageNames = {
  [polity]: "parliament",
  [judiciary]: "parliament",
  [economy]: "economy",
  [environment]: "environment",
  [agriculture]: "environment",
  [science]: "space",
  [schemes]: "infrastructure",
};

export function imageFor(article) {
  const railStory = /\b(?:railways?|vande bharat|kavach)\b/i.test(article.title);
  return `${process.env.PUBLIC_URL || ""}/newspaper/images/${railStory ? "infrastructure" : imageNames[article.category] || "world"}.webp`;
}

export function facts(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string" && item.trim()) : [];
}

export function groupByCategory(articles) {
  const groups = new Map();
  for (const article of articles) {
    const name = article.category || "Current Affairs";
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(article);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}

export const indiaDay = (date = new Date()) => new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
}).format(date);

export function formatDay(day, options = { day: "numeric", month: "long", year: "numeric" }) {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { ...options, timeZone: "Asia/Kolkata" });
}

export function lastSevenDays() {
  const date = new Date(`${indiaDay()}T12:00:00Z`);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(date);
    day.setUTCDate(day.getUTCDate() - 6 + index);
    return day.toISOString().slice(0, 10);
  });
}

export function sourceUrl(article) {
  try {
    const url = new URL(article.source_url);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}
