import igStats from "../public/instagram-stats.json";

// Follower figures from public/instagram-stats.json, which a weekly scheduled
// task refreshes from the Instagram API. Every follower figure on the site
// reads from here, so nothing else needs editing when the numbers change.
const stats = igStats as {
  followers: number;
  follows30d?: number;
  unfollows30d?: number;
};

export const followers: number = stats.followers;

// 12532 -> "12.5k" (drops a trailing ".0", so 12000 -> "12k")
export const followersK = `${parseFloat((followers / 1000).toFixed(1))}k`;

// Engagement rate (%), kept by hand from Instagram Insights:
// avg interactions per post / followers over the last 30 days.
export const engagementRate = 9.63;

// Follower growth over the past 30 days, from Instagram's follows and
// unfollows. Null when the numbers aren't in the JSON yet.
export const growth30d: number | null = (() => {
  if (stats.follows30d == null || stats.unfollows30d == null) return null;
  const net = stats.follows30d - stats.unfollows30d;
  const start = followers - net;
  return start > 0 ? (net / start) * 100 : null;
})();
