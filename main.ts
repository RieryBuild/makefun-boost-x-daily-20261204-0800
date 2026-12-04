// A working entry for a make.fun boost-posts bounty (Node 22, standard
// library only): it copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0, which is all the program has to do. The
// entry is the posts themselves: posts of your own on X, all from one
// account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and
// your play code in each one's own words; the house reads POSTS.json from
// the repository, and their reposts, quotes and likes from X. Nothing this
// program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0) fail('POSTS.json names no posts');
if (posts.length > 4) fail(`POSTS.json names ${posts.length} posts, at most 4 are allowed`);

let handle: string | null = null;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') fail('every post in POSTS.json must be a URL string');
  const m = POST_URL.exec(post);
  if (!m) fail(`not a post URL: ${post}`);
  if (seen.has(post)) fail(`duplicate post: ${post}`);
  seen.add(post);
  if (handle === null) handle = m[2];
  if (m[2] !== handle) fail(`posts are from two accounts: ${handle} and ${m[2]}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
}
