import { useEffect, useState } from "react";
import snapshot from "../data/leetcodeSnapshot.json";
import "./LeetCodeStats.css";

const PROFILE = "https://leetcode.com/u/Pranav8806/";
const USERNAME = "Pranav8806";
const DAY = 86400;

const toList = (all, easy, medium, hard) =>
  [["All", all], ["Easy", easy], ["Medium", medium], ["Hard", hard]].map(([difficulty, count]) => ({ difficulty, count }));

// Longest run of consecutive active days in the last year
function longestStreak(calendar) {
  const today = Math.floor(Date.now() / 1000 / DAY);
  let best = 0, run = 0;
  for (let d = today - 364; d <= today; d++) {
    run = calendar[d * DAY] ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

// 1) my own endpoint (Cloudflare worker or Vercel function), 2) a public LeetCode API, 3) saved numbers
async function loadStats() {
  try {
    const r = await fetch("/api/leetcode");
    const d = await r.json();
    if (d?.matchedUser) return d;
  } catch {}

  const r = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${USERNAME}`);
  const d = await r.json();
  if (typeof d?.totalSolved !== "number") throw new Error("bad data");
  const calendar = d.submissionCalendar || {};
  const lastYear = Object.keys(calendar).filter((t) => Number(t) > Date.now() / 1000 - 365 * DAY).length;
  return {
    allQuestionsCount: toList(d.totalQuestions, d.totalEasy, d.totalMedium, d.totalHard),
    matchedUser: {
      submitStatsGlobal: { acSubmissionNum: toList(d.totalSolved, d.easySolved, d.mediumSolved, d.hardSolved) },
      userCalendar: { streak: longestStreak(calendar), totalActiveDays: lastYear, submissionCalendar: JSON.stringify(calendar) },
    },
    userContestRanking: snapshot.userContestRanking, // this public API has no contest data
  };
}

function Heatmap({ calendar }) {
  const counts = JSON.parse(calendar || "{}");
  const today = Math.floor(Date.now() / 1000 / DAY);
  // start on a Sunday, about one year back (1 Jan 1970 was a Thursday)
  let start = today - 364;
  start -= (start + 4) % 7;

  const days = [];
  for (let d = start; d <= today; d++) {
    const n = counts[d * DAY] || 0;
    const level = n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : 3;
    const date = new Date(d * DAY * 1000).toISOString().slice(0, 10);
    days.push(<span key={d} className={`lc__day lc__day--${level}`} title={`${date}: ${n} submissions`} />);
  }
  return <div className="lc__heatmap">{days}</div>;
}

export default function LeetCodeStats() {
  // starts with the saved numbers, then swaps in fresh ones if the request works
  const [data, setData] = useState(snapshot);

  useEffect(() => {
    loadStats().then(setData).catch(() => {}); // keep the saved numbers
  }, []);

  const find = (list, difficulty) => list.find((x) => x.difficulty === difficulty)?.count ?? 0;

  const solved = data.matchedUser.submitStatsGlobal.acSubmissionNum;
  const total = data.allQuestionsCount;
  const cal = data.matchedUser.userCalendar;
  const contest = data.userContestRanking;
  const boxes = [
    ["Solved", `${find(solved, "All")} / ${find(total, "All")}`],
    ...["Easy", "Medium", "Hard"].map((d) => [d, `${find(solved, d)} / ${find(total, d)}`]),
    ...(contest
      ? [
          ["Contest rating", Math.round(contest.rating)],
          ["Global rank", contest.globalRanking.toLocaleString()],
          ["Top", `${contest.topPercentage}%`],
          ["Contests", contest.attendedContestsCount],
        ]
      : []),
  ];
  return (
    <section id="leetcode" className="section lc">
      <div className="container">
        <h2 className="section-heading">
          LeetCode <span className="gradient-text">activity</span>
        </h2>
      <>
        <div className="lc__stats">
          {boxes.map(([label, value]) => (
            <div key={label} className="lc__box">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        {cal.submissionCalendar !== "{}" && (
          <div className="lc__box">
            <span>
              {cal.totalActiveDays} active days · {cal.streak} day streak
            </span>
            <Heatmap calendar={cal.submissionCalendar} />
          </div>
        )}
      </>
        <a className="btn btn-ghost btn-sm lc__link" href={PROFILE} target="_blank" rel="noreferrer noopener">
          View profile
        </a>
      </div>
    </section>
  );
}