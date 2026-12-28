// Posts without a date get the day (Tokyo time) their slug first appeared in git.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const file = "src/content/posts.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const env = { ...process.env, TZ: "Asia/Tokyo" };

for (const post of data.posts) {
  if (post.date) continue;
  const log = execFileSync(
    "git",
    ["log", "--reverse", "--format=%ad", "--date=format-local:%Y-%m-%d",
      `-S"slug": ${JSON.stringify(post.slug)}`, "--", file],
    { encoding: "utf8", env },
  );
  post.date = log.split("\n")[0] || new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}

writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
