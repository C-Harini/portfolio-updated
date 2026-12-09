# Harini C Portfolio

React and Vite portfolio for Harini C. The original public site is available at <https://c-harini.github.io/portfolio/>.

## Run locally

Install Node.js 20.19+ or 22.12+ (a current LTS release is recommended). Open PowerShell in this folder, then run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the Local URL printed by Vite, normally <http://localhost:5173/>. Use Ctrl+C to stop Vite. The GitHub Pages URL opens directly in a browser and requires no local commands.

## Preview the production build

```powershell
npm.cmd run build
npm.cmd run preview
```

Open the printed URL, normally <http://localhost:4173/>.

## Publish to the existing GitHub Pages URL

Build the project and publish the contents of `dist` as the Pages artifact in the `C-Harini/portfolio` repository. In GitHub, select **Settings → Pages → Source → GitHub Actions** for an Actions deployment, and configure the workflow to install with `npm ci`, build with `npm run build`, and upload `dist`. The relative Vite base supports the existing `/portfolio/` path. The live portfolio remains a separate publication until the new build is deployed.

## Content inventory

| Section | Source used | Editable gaps |
| --- | --- | --- |
| Profile and education | Original portfolio and GitHub profile README. Name, portrait, CSE degree at National Engineering College, 9.44 CGPA. | Resume PDF, attendance dates and school history. |
| Technical skills | Original portfolio, GitHub profile README and project documentation. | Project associations for tools without documented examples. |
| Projects | Seven original project entries and their images, plus Nilam Pesum from its repository. | Individual contributions, challenges, demos and architecture where undocumented. NEC CBCS is listed as ongoing in the original portfolio, and its original repository URL was absent from the public repository inventory. The AI Incident Response Agent repository only exposed an image. Niti-Setu and the Printer Management System were not verified in the supplied sources. |
| Internships | Two entries from the original site, plus Hinelix Technologies from the GitHub profile README. | Certificate files, internship identifiers, and organization logos. |
| Credentials and activities | Four original course credentials and five competition records from the GitHub profile README. | Original certificate links, grades, and event photos. |
| Coding and contact | Original portfolio’s profile links and reported problem count. | Dated platform-level statistics. |

Update profile information, internships, skills and links in `src/portfolio.js`. Edit projects and course credentials in `src/work.js`. To enable the resume controls, place the PDF in `public/media/` and set `personal.resume` to `asset('resume.pdf')`, or supply a public download URL. Set `certificate` on an internship or credential when an original link is available.



