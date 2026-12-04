// Entry program for a make.fun boost-posts bounty (Node 22, standard
// library only). It reads POSTS.json from the repository root, checks
// that it names 1-4 posts from a single X account, copies it to
// /output/POSTS.json, and exits 0. The posts themselves are the entry:
// four quote posts by one X account, each answering a different one of
// make.fun's newest posts and each carrying the play code. Nothing this
// program writes is scored — the house reads POSTS.json from the repo
// and the posts' reposts, quotes and likes from X (score = 2 per repost,
// 2 per quote, 1 per like, summed over the posts).
//
// Exit code is 0 when POSTS.json is valid and copied, 1 with an error
// on stderr when it is not (bad JSON, no posts, more than 4, a post
// that is not an X status URL, a duplicate, or posts from two accounts).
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
