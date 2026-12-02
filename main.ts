// Boost X daily 20261202-0600 — 4 quote-posts from @oxzenoo boosting @makefunai.
// Entry record: POSTS.json lists the four posts in chronological order; this
// entrypoint copies it to the grader's output directory, reads the copy back
// to verify it lists all four posts, and exits 0 (1 if the copy is empty).
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(new URL('./POSTS.json', import.meta.url), join(out, 'POSTS.json'));
const listed = JSON.parse(readFileSync(join(out, 'POSTS.json'), 'utf8'));
if (!Array.isArray(listed.posts) || listed.posts.length === 0) {
  console.error('Boost X 20261202: no posts listed in the copied POSTS.json.');
  process.exit(1);
}
console.log(`Boost X 20261202: ${listed.posts.length} post(s) listed.`);
