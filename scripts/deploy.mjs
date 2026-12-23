import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
if (args.length && (args.length !== 1 || args[0] !== '--dry-run')) {
  throw new Error('Usage: npm run deploy [-- --dry-run]');
}
const dry = args.includes('--dry-run');
const target = 'git@github.com:ArtemSergiienko/portfolio.git';
const dist = resolve('dist');
if (!existsSync(join(dist, 'index.html')) || existsSync(join(dist, '.git'))) {
  throw new Error('Invalid dist directory');
}

const temp = mkdtempSync(join(tmpdir(), 'portfolio-pages-'));
const git = (...params) => execFileSync('git', params, { cwd: temp, stdio: 'inherit' });
try {
  git('clone', '--single-branch', '--branch', 'master', target, '.');
  // Replace only generated files in the temporary checkout. Keep Pages settings.
  git('rm', '-qr', '--', '.', ':(exclude)CNAME', ':(exclude).github/**');
  git('--work-tree=' + dist, 'add', '-f', '--', '.');
  writeFileSync(join(temp, '.nojekyll'), '');
  git('add', '.nojekyll');
  git('diff', '--cached', '--shortstat');
  let changed = false;
  try {
    git('diff', '--cached', '--quiet');
  } catch (error) {
    if (error.status !== 1) throw error;
    changed = true;
  }
  if (changed) git('commit', '-qm', 'Update portfolio build');
  if (changed || dry) git('push', ...args, 'origin', 'HEAD:master');
  console.log(dry ? 'Dry run complete. Nothing published.' : changed ? 'Pushed to portfolio/master.' : 'Already up to date.');
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 3 });
}
