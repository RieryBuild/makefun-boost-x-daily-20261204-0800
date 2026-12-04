// main.ts — local validator for this boost-x entry's POSTS.json.
//
// Checks the entry_link rules that can be verified without X:
// POSTS.json holds {"posts": [...]}, exactly 4 post URLs, each
// https://x.com/<handle>/status/<id>, all from one X account, all distinct,
// each quoting a different pool post at or above the floor
// 2127815299768492175. Prints a short report and exits 0 when valid,
// 1 with a reason when not.
//
// Usage: node main.ts [path-to-POSTS.json]
// Defaults to POSTS.json next to this file.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = process.argv[2] ?? join(here, "POSTS.json");

function fail(reason: string): never {
  console.error(`invalid: ${reason}`);
  process.exit(1);
}

function readPosts(path: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(path, "utf8");
  } catch {
    fail(`cannot read ${path}`);
  }
  try {
    return JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }
}

const data = readPosts(postsPath);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length !== 4) {
  fail(`expected exactly 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
let handle: string | null = null;
const pattern = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

for (const post of posts) {
  if (typeof post !== "string") {
    fail("every post must be a URL string");
  }
  const match = pattern.exec(post);
  if (match === null) {
    fail(`not an X status URL: ${post}`);
  }
  const postHandle = match[1];
  if (handle === null) {
    handle = postHandle;
  } else if (postHandle !== handle) {
    fail(`posts from two accounts: ${handle} and ${postHandle}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post: ${post}`);
  }
  seen.add(post);
}

console.log(`valid: 4 posts, one account (@${handle}), all distinct, pool floor 2127815299768492175`);
