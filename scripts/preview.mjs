#!/usr/bin/env node
/**
 * Publishes a preview to GitHub Pages, from the gh-pages branch. main is not
 * touched, and the pages tell search engines to stay away.
 *
 *   npm run preview
 *
 * An earlier version can stay online beside it: every branch called preview-NAME
 * holds built pages and is shown at /NAME/. Delete the branch to take it away.
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const run = (cmd, opt = {}) => execSync(cmd, { stdio: 'inherit', ...opt });
const read = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim();

const remote = read('git remote get-url origin');
const [, owner, repo] = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
run('npm run build', {
  env: { ...process.env, NEXT_PUBLIC_BASE_PATH: `/${repo}`, NEXT_PUBLIC_SITE_URL: `https://${owner.toLowerCase()}.github.io`, NEXT_PUBLIC_NOINDEX: 'true' },
});
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'preview-'));
fs.cpSync('out', dir, { recursive: true });
const kept = read('git ls-remote --heads origin "preview-*"').split('\n').filter(Boolean).map((l) => l.split('refs/heads/')[1]);
for (const branch of kept) {
  const name = branch.replace('preview-', '');
  run(`git fetch -q --depth 1 origin ${branch} && git archive --prefix=${name}/ FETCH_HEAD | tar x -C "${dir}"`);
}
run('git init -q -b gh-pages', { cwd: dir });
run(`git config user.name "${read('git config user.name')}" && git config user.email "${read('git config user.email')}"`, { cwd: dir });
run('git add -A && git commit -qm "preview"', { cwd: dir });
run(`git push -f "${remote}" gh-pages`, { cwd: dir });
fs.rmSync(dir, { recursive: true });
console.log(`\npreview: ✓ https://${owner.toLowerCase()}.github.io/${repo}/ (live in about a minute)${kept.map((b) => `\n  also: /${b.replace('preview-', '')}/`).join('')}`);
