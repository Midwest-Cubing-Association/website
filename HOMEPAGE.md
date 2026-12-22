# Midwest Cubing Association website

## Apply this update on Windows

This update goes into your existing website repository with the cinematic homepage already installed. Keep the .git folder. It contains the Git history and the connection to GitHub.

In the website folder, run `git status`. Commit or back up local edits before extracting the update. Keep both the existing project folder and the GitHub Actions workflow.

```powershell
Expand-Archive -LiteralPath "$HOME\Downloads\MCA-Pages-Update.zip" -DestinationPath . -Force
npm ci
npm run lint
npm run build
npm run dev
```

Open the local address shown by Vite. Stop the server with Ctrl+C. The repository uses the /website/ base path and hash routes for GitHub Pages. A push to main starts the existing deployment workflow.

## Content and maintenance

- Change the header and footer destinations in src/components/menu.ts. The pages live in src/pages. The responsive styles live in src/index.css and src/pages.css.
- The homepage animation uses Three.js. It runs for 11.5 seconds on load and replays after scrolling more than 48 pixels down and returning to the top. Reduced motion and unavailable WebGL show the MCA mark immediately. The other pages use stills rendered from that sequence.
- The text, profiles, photographs, records, FAQ answers and gallery captions were migrated from the MCA website. Original wording and spelling are preserved. Shared copy and links live in src/data/copy.json. Edit competition FAQ answers in src/data/questions.json. Update delegate profiles in src/data/delegates.json and their portraits in src/assets/portraits. Match the zero-based index of each slide in src/data/gallery.json to the filename in src/assets/gallery.
- Upcoming.tsx gets competition listings from the WCA API. If the API is unavailable, the page filters the dated copy in src/data/schedule.json and hides past entries. Refresh that file periodically for offline use.
- Midwest records are a snapshot of the MCA table taken on December 21, 2026. To update a record, edit src/data/records.json and the date in src/pages/Records.tsx. Each row begins with the event, followed by the single result's name, state, score and distinction, then the same four fields for the average.
- Contact.tsx opens a draft in the visitor's email app. The visitor must send it there. The confirmation is shown only after the visitor indicates they sent the email. GitHub Pages does not process contact submissions.
- Donate.tsx links to MCA's existing Wix donation page so the original PayPal button handles the payment. Before moving www.midwestcubing.org off Wix, replace this URL with MCA's verified PayPal donation link. The shop uses Bonfire. Public documents remain on Google Drive.
