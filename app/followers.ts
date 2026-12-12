import igStats from "../public/instagram-stats.json";

// Follower count from public/instagram-stats.json, which a scheduled task
// refreshes from the Instagram API. Every follower figure on the site reads
// from here, so nothing else needs editing when the count changes.
export const followers: number = igStats.followers;

// 12532 -> "12.5k" (drops a trailing ".0", so 12000 -> "12k")
export const followersK = `${parseFloat((followers / 1000).toFixed(1))}k`;
