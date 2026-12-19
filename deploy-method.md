# Deployment Method (`deploy-method.md`)

**Repository:** `netrani_scuba_dive`  
**Remote (`origin`):** `https://github.com/anandgodini/netrani_scuba_dive.git`  
**Default Branch:** `master`  
**Hosting Provider:** **Vercel** (Project: `netrani_scuba_dive`)  
**Deploy Trigger:** **Automatic Git integration on push to `master` (`vercel[bot]`)**

## Files & Configuration Checked

| Check | Result |
| :--- | :--- |
| `vercel.json` | Not present |
| `.vercel/` directory | Not present |
| `.github/workflows/` | Not present (`.github` directory does not exist) |
| `package.json` scripts | `dev`, `build`, `start`, `lint` only (`@vercel/analytics` and `@vercel/speed-insights` installed) |
| `git remote -v` | `origin https://github.com/anandgodini/netrani_scuba_dive.git` |

## Evidence Confirming Automatic Vercel Deployment

1. **Live HTTP headers (`https://www.netraniscubadive.in/` and `https://netraniscubadive.in/`):**
   - `Server: Vercel` (`X-Vercel-Id: bom1::...`).
2. **GitHub Commit Status API on current `master` commit (`fc4c5b41eb98cb2335e2a809c6b01aeb313e814c`):**
   - Status context: `Vercel` (`vercel[bot]`)
   - `"state": "pending"` -> `"Deployment has completed"` (`"state": "success"`)
   - Target URL: `https://vercel.com/anandgodinis-projects/netrani_scuba_dive/EoQqgNLZ3ynWapKUv5igZoQraTvA`

## Action Taken

Because pushing to `origin/master` automatically triggers a Vercel production deployment:

```bash
git checkout master
git tag pre-redirects-backup
git merge add-merge-redirects
git push origin master
git push origin pre-redirects-backup
```
