const fs = require('fs');
const path = require('path');

const topics = [
  { name: "Social Anxiety", subtopics: ["Crowd Distress", "Networking Dread", "Phone Call Phobia", "Workplace Small Talk"] },
  { name: "Academic Burnout", subtopics: ["Thesis Exhaustion", "Exam Cramming", "All-Nighter Syndrome", "Grade Obsession"] },
  { name: "Career Imposter Syndrome", subtopics: ["First Job Insecurity", "Promotion Guilt", "Code Review Anxiety", "Salary Negotiation Hesitation"] },
  { name: "Dating & Relationships", subtopics: ["Modern Texting Etiquette", "Ghosting Recovery", "First Date Awkwardness", "Attachment Styles"] },
  { name: "Procrastination & Focus", subtopics: ["Task Paralysis", "Revenge Bedtime Procrastination", "Pomodoro Failure", "Dopamine Detox"] },
  { name: "Work-Life Balance", subtopics: ["After-Hours Slack Fatigue", "Weekend Work Creep", "Remote Boundary Decay", "Vacation Guilt"] },
];

const formats = ["Short-form Reel", "Carousel", "Long-form Video", "Single Image Post"];
const hookTypes = ["Relatable Pain Point", "Question-based", "Shock / Contrarian", "Data / Fact", "Storytelling"];
const captionTypes = ["Deep Vulnerability", "Educational Framework", "Punchy One-Liner", "Step-by-Step Breakdown"];
const ctaTypes = ["Save for Later", "Share with a Friend", "Comment Your Experience", "Follow for Part 2", "None / Subtle"];
const postingDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const postingPeriods = ["Morning (08:00)", "Afternoon (13:00)", "Evening (18:00)", "Night (22:00)"];
const visualStyles = ["Talking Head (Authentic)", "Minimal Aesthetic Graphic", "B-Roll + Voiceover", "Whiteboard / Hand-drawn"];

let seed = 42;
const rnd = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const records = [];

for (let i = 1; i <= 300; i++) {
  const topicObj = topics[Math.floor(rnd() * topics.length)];
  const topic = topicObj.name;
  const subtopic = topicObj.subtopics[Math.floor(rnd() * topicObj.subtopics.length)];
  const format = formats[Math.floor(rnd() * formats.length)];
  const hook = hookTypes[Math.floor(rnd() * hookTypes.length)];
  const caption = captionTypes[Math.floor(rnd() * captionTypes.length)];
  const cta = ctaTypes[Math.floor(rnd() * ctaTypes.length)];
  const day = postingDays[Math.floor(rnd() * postingDays.length)];
  const period = postingPeriods[Math.floor(rnd() * postingPeriods.length)];
  const style = visualStyles[Math.floor(rnd() * visualStyles.length)];

  const videoLength = format === "Short-form Reel" 
    ? Math.floor(15 + rnd() * 45) 
    : format === "Long-form Video" 
    ? Math.floor(120 + rnd() * 300) 
    : Math.floor(5 + rnd() * 25);

  let relatability = Number((0.35 + rnd() * 0.6).toFixed(2));
  let problemAwareness = Number((0.30 + rnd() * 0.65).toFixed(2));
  let sentiment = Number((-0.2 + rnd() * 0.9).toFixed(2));

  if (hook === "Relatable Pain Point") relatability = Math.min(0.98, relatability + 0.15);
  if (topic === "Social Anxiety" || topic === "Academic Burnout") problemAwareness = Math.min(0.99, problemAwareness + 0.12);
  if (format === "Short-form Reel" && period === "Night (22:00)") relatability = Math.min(0.97, relatability + 0.1);

  const baseViews = Math.floor(1200 + rnd() * 45000 + (relatability * 65000) + (problemAwareness * 40000));
  const views = (hook === "Relatable Pain Point" && (topic === "Social Anxiety" || topic === "Career Imposter Syndrome"))
    ? Math.floor(baseViews * (1.5 + rnd() * 1.2))
    : baseViews;

  const likes = Math.floor(views * (0.04 + rnd() * 0.08 * relatability));
  const comments = Math.floor(views * (0.008 + rnd() * 0.03 * problemAwareness));
  const shares = Math.floor(views * (0.012 + rnd() * 0.065 * relatability * (cta === "Share with a Friend" ? 1.4 : 1.0)));
  const saves = Math.floor(views * (0.015 + rnd() * 0.075 * problemAwareness * (cta === "Save for Later" ? 1.5 : 1.0)));

  const engagementRate = Number((((likes + comments + shares + saves) / Math.max(views, 1)) * 100).toFixed(2));
  const retentionRate = Number((Math.min(96, Math.max(22, 45 + (relatability * 35) - (videoLength > 60 ? 15 : 0) + (hook === "Relatable Pain Point" ? 12 : 0) + (rnd() * 10)))).toFixed(1));

  const viralRaw = (shares * 3.5 + saves * 3.0 + comments * 1.5 + likes * 0.5) / (views / 100);
  const normalizedViral = Math.min(99.5, Math.max(12.0, Number((viralRaw * 0.85 + (retentionRate * 0.45) + (relatability * 20)).toFixed(1))));

  const highPerformer = (normalizedViral >= 72.0 || (engagementRate >= 9.5 && retentionRate >= 68.0)) ? 1 : 0;

  records.push({
    video_id: `VID-${String(i).padStart(4, '0')}`,
    topic,
    subtopic,
    content_format: format,
    hook_type: hook,
    caption_type: caption,
    cta_type: cta,
    posting_day: day,
    posting_period: period,
    visual_style: style,
    video_length_seconds: videoLength,
    avg_sentiment_score: sentiment,
    relatability_score: relatability,
    problem_awareness_score: problemAwareness,
    views,
    likes,
    comments_count: comments,
    shares,
    saves,
    engagement_rate: engagementRate,
    retention_rate: retentionRate,
    viral_score: normalizedViral,
    high_performer: highPerformer
  });
}

const headers = Object.keys(records[0]);
const csvRows = [
  headers.join(','),
  ...records.map(row => headers.map(h => {
    const val = row[h];
    if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  }).join(','))
];

const outDir = path.join(__dirname, '../public/data');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'social_engagement_dataset_eda.csv'), csvRows.join('\n'), 'utf-8');
console.log('Successfully wrote public/data/social_engagement_dataset_eda.csv with 300 rows.');
