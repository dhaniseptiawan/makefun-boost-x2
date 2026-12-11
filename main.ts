// Entry for make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261210-2000).
//
// The entry is the posts themselves: 4 quote posts from X account
// @Azkaawy9l, each quoting a different @makefunai pool post (pool floor:
// https://x.com/makefunai/status/2130517402744131860), each carrying
// make.fun / @makefunai and the play code makefun-sundae-wharf-shrub
// in its own words. This program only validates POSTS.json and copies
// it to the output directory; the house reads POSTS.json from the
// repository and the posts' counts from X. Nothing this program writes
// is scored.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

// POSTS.json lives next to this file in the repository, so resolve it
// from this file's own location (the grader runs with cwd /, never /bot).
const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "POSTS.json");

// The output directory: the grader sets MAKEFUN_OUTPUT_DIR to "/output".
// Note: join() does NOT reset on an absolute second argument, so a
// join(botDir, outDir) would wrongly become "/bot/output" — and /bot is
// read-only in the grader. Use the output dir as-is when absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetDir = isAbsolute(outDir) ? outDir : join(HERE, outDir);
const targetPath = join(targetDir, "POSTS.json");

// Validate the parsed POSTS.json: an object with key "posts", 1-4
// URLs of the form https://x.com/<handle>/status/<numeric id>.
// Returns the validated list of post URLs.
function validatePosts(data: unknown): string[] {
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    console.error('POSTS.json must be an object with a "posts" key.');
    process.exit(1);
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    console.error("POSTS.json must list 1 to 4 posts.");
    process.exit(1);
  }
  const urlPattern =
    /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
  for (const url of posts) {
    if (typeof url !== "string" || !urlPattern.test(url)) {
      console.error(`Invalid post URL in POSTS.json: ${String(url)}`);
      process.exit(1);
    }
  }
  return posts as string[];
}

const raw = readFileSync(SOURCE, "utf8");
const posts = validatePosts(JSON.parse(raw) as unknown);

mkdirSync(targetDir, { recursive: true });
copyFileSync(SOURCE, targetPath);
console.log(`Copied POSTS.json (${posts.length} post(s)) to ${targetPath}`);
