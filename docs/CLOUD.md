# Private Cloud operations

Use the managed Codex Cloud checkout at /workspace/Notibra. Never infer the latest GitHub checkpoint from a VM snapshot. No personal setup. Check the following before each milestone.

```sh
cd /workspace/Notibra
git status --short --branch
git rev-parse --show-toplevel HEAD
git ls-remote --symref origin HEAD refs/heads/main
gh repo view ibrahem0alhaj/Notibra --json visibility,defaultBranchRef
node --version
npm --version
git --version
chromium --version
```

Use Git over HTTPS via managed GitHub access. If listing remote refs returns HTTP 503, retry with `git -c protocol.version=0 ls-remote --symref origin HEAD refs/heads/main`. The same per-command option works with fetch. At M06-01 GitHub reported public visibility for ibrahem0alhaj/Notibra, as specified by the user. Verify visibility each time and keep it unchanged. Treat every branch, PR and CI log as public. Keep the Cloud session private. If main moved, fetch and compare with local history and review the intended checkpoint. Preserve edits and local commits. Resume the original task for unsaved changes. Start a milestone branch from the verified base. Do not push directly to main, rewrite history, merge PRs or deploy.

M01, M02, M03-01a, M03-01b, M03-01c, M03-01d, M03-02a, M03-02b, M03-02c, M03-03a/b, M03-03c–e, M03-03f–h, M03-03i–k, M03-03l–n, M04-01, M03-04 and M06-01 ran on Node 24.22.3 LTS, npm 11.19.1, Git 2.56.1 and Chromium 156.0.8078.79. The environment supplies an npm cache outside the repository. Use `npm ci --prefer-offline` if inputs changed or dependencies are absent. Follow master §0A for implementation checks and prose-only reviews. Use the README scripts for application work. Playwright 1.62.1 uses /usr/bin/chromium in this VM. If absent, use the project's Playwright browser installation with required Linux libraries. No background process is presumed restored.

For internal verification use the README dev command on port 3000, or the production preview on 4173 in Cloud. Stop a previous preview before running the browser suite. For an explicitly requested private preview inspect the authenticated HTTP ports in Cloud settings. If available bind Vite to 0.0.0.0 on that exact port with --strictPort and allow only the specific preview hostname if needed. Use the Cloud restart-on-wake launcher when available. Confirm the rendered production workspace on the configured port before sharing the authenticated URL privately. Verify the owner access boundary separately and keep temporary addresses out of Git. Never make a public tunnel or expose unrestricted hosts.

Build access needs registry.npmjs.org and authorized GitHub Git/API access. Browser downloads may require Playwright's official CDN and Linux packages. Reference research used www.nice.org.uk, www.nhs.uk, www.msdmanuals.com, dermnetnz.org, www.moh.gov.sa, www.aafp.org, www.nhlbi.nih.gov, pmc.ncbi.nlm.nih.gov, www.resus.org.uk, www.mayoclinic.org, medlineplus.gov, www.niddk.nih.gov and www.cancer.gov. Limit requests to development needs and never include encounter data. No app secrets or external runtime dependencies.

The checked-in GitHub workflow handles PRs targeting main and pushes to main with one read-only job, cancellation of superseded runs, an eight-minute timeout, Node 24, npm ci, the same checks, and Chromium headless shell. No deployment. Included minutes depend on account settings. Do not enable paid overages. The VM suite cannot certify Actions status.

Review `git diff --cached --stat`, `git diff --cached --check` and the staged patch. Commit, push the selected branch with `git push -u origin HEAD`, verify its full SHA via `git ls-remote origin refs/heads/BRANCH`, then use the GitHub connection or `gh pr create --base main --head BRANCH`. Verify the PR head SHA and inspect its pull_request workflow run. Check the push workflow on main separately after user merge. Replace BRANCH with the actual milestone branch. If the connection rejects an operation, keep the local branch, request only the missing integration permission, and retry from the same Cloud task. If only PR creation is unavailable after a verified push, select Compare & pull request on GitHub with main as base. User reviews and merges. Confirm merged contents before proceeding.
