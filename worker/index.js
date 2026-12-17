const USER = "Pranav8806";
const QUERY = `query ($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays submissionCalendar }
  }
  userContestRanking(username: $username) {
    rating globalRanking topPercentage attendedContestsCount
  }
}`;

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== "/api/leetcode") {
      return env.ASSETS.fetch(request);
    }
    const key = new Request(new URL("/api/leetcode", request.url));
    const cached = await caches.default.match(key);
    if (cached) return cached;

    try {
      const res = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Referer: `https://leetcode.com/u/${USER}/`,
          "User-Agent": "Mozilla/5.0",
        },
        body: JSON.stringify({ query: QUERY, variables: { username: USER } }),
      });
      const { data } = await res.json();
      if (!data?.matchedUser) throw new Error("No data");

      const out = Response.json(data, {
        headers: { "Cache-Control": "public, max-age=3600" },
      });
      ctx.waitUntil(caches.default.put(key, out.clone()));
      return out;
    } catch {
      return Response.json({ error: "LeetCode unavailable" }, { status: 502 });
    }
  },
};
