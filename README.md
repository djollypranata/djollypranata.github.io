# Djolly Pranata — Portfolio

A lightweight, responsive static portfolio built with HTML, CSS, and vanilla JavaScript. No framework, build step, database, or paid service is required.

## Run locally
Run a local static server (for example, VS Code Live Server) and open its localhost URL. Because the app loads JSON as a JavaScript module, do not preview it by double-clicking the HTML file with a `file://` URL.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework Preset: **Other**.
4. Build Command: leave empty.
5. Output Directory: `.` (root).
6. Deploy.

You can also use Vercel CLI from this folder: `vercel` and follow the prompts.

## Maintain your content
Edit only `data/portfolio.json` to update:
- Name, role, intro, email, phone, LinkedIn and availability
- Metrics and selected projects
- Experience, capabilities, languages and credentials

Keep the JSON syntax valid (double quotes, commas between items). The CV download is stored at `public/Djolly-Pranata-CV.pdf`; replace that file when you update your CV.

## Notes
- No portrait was supplied, so the hero uses a custom DP monogram rather than a fabricated headshot.
- Project details are presented as case studies; only GATE is linked as a live application because that is the only public URL supplied.
- Motion respects the visitor's reduced-motion accessibility preference.
