// Publishes dist/ to the gh-pages branch, which GitHub Pages serves.
// Uses a temporary index, so your working files and current branch are untouched.
import { execFileSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

if (!existsSync("dist/index.html")) throw new Error("dist/ is missing. Run npm run build first.");

const index = resolve(".git/deploy-index");
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", env: { ...process.env, GIT_INDEX_FILE: index } }).trim();

try {
  rmSync(index, { force: true });
  git("--work-tree=dist", "add", "-A", "-f", ".");
  const tree = git("write-tree");
  const published = git("ls-remote", "origin", "refs/heads/gh-pages").split(/\s/)[0];
  if (published) git("fetch", "-q", "origin", "gh-pages");
  const parent = published ? ["-p", published] : [];
  const commit = git("commit-tree", tree, ...parent, "-m", `Publish ${git("rev-parse", "--short", "HEAD")}`);
  git("push", "origin", `${commit}:refs/heads/gh-pages`);
  console.log("Published. The live site updates in a minute or two.");
} finally {
  rmSync(index, { force: true });
}
