import { execFileSync } from 'node:child_process';

/**
 * When any of these files last changed, from git, for the "last changed" dates in sitemap.xml. Google only trusts the
 * dates when they are true, so with no git history (a copied folder, a shallow clone) there is no date at all.
 */
const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};
const full = git('rev-parse', '--is-shallow-repository') === 'false';

export function lastModified(files) {
  const date = full && git('log', '-1', '--format=%cI', '--', ...files);
  return date ? new Date(date) : undefined;
}
