# GitHub → Projects page: notes

Status: **on hold**. Picked up from a scan on 2026-12-07.

## Plan
- Do a one-time scan with the `gh` CLI, not a live GitHub API fetch. Repo descriptions are too thin for the write-up style, the API has rate limits, and private repos would either be exposed or left out.
- For each repo I pick, read the README, languages and recent commits, then draft an entry in `src/lib/projects.ts` in the existing format (tagline, XYZ highlights, tags, rank, categories).
- Add `links.github` only for public repos.
- Real metrics (accuracy, latency, users, etc.) come from me. Mark them `TODO` in drafts and never make them up.

## Repos found (account: Sheil-ptl)

| Repo | Lang | Visibility | Status |
|---|---|---|---|
| socis-incubator | TypeScript | public | On site; needs `links.github` |
| pyxis | — | private | On site |
| Service-Requests | Java | public | Probably the NYC OpenData Heatmap: confirm, then add `links.github` |
| Portfolio | TypeScript | public | Entry is commented out in `projects.ts` |
| latex | TypeScript | private | Candidate: personal LaTeX editor |
| aurora-tracker | Python | private | Candidate: ArcGIS learning project |
| EXO | Jupyter Notebook | public | Candidate: no description yet |
| Yet-Another-To-Do-List | TypeScript | public | Candidate: to-do app |
| Algebro | Python | public | Candidate: interactive algebra tutor |
| food-survey-prototype | HTML | private | Candidate (maybe) |

Course assignment repos were skipped.

## Next steps
1. Decide which candidate repos go on the site.
2. Confirm whether Service-Requests is the NYC heatmap.
3. Run the scan and drafting for the chosen repos, then fill in the `TODO` metrics.

Re-scan command:

```sh
gh repo list Sheil-ptl --limit 100 --json name,description,primaryLanguage,isPrivate,isFork,pushedAt
```
