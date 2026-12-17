import { useEffect, useState } from "react";
import snapshot from "../data/leetcodeSnapshot.json";
import "./LeetCodeStats.css";

const PROFILE = "https://leetcode.com/u/Pranav8806/";
const DAY = 86400;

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
    fetch("/api/leetcode")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => {}); // keep the saved numbers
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