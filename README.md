# TaskFlow — React + Material UI + GitHub Actions CI/CD

A small, production-style learning project. It demonstrates a React frontend, unit tests, a GitHub Actions CI pipeline, and automated Vercel production deployment.

> Scope: this is a frontend-only learning app. Tasks are saved in browser `localStorage`; there is no authentication, shared database, or backend API. Do not use it for sensitive or multi-user data.

## Tech stack

- React 18 + JavaScript
- Vite
- Material UI (MUI)
- Vitest + Testing Library
- GitHub Actions
- Vercel

## 1. Run locally

Requirements: Node.js 22 (or a compatible current LTS release), npm, and Git.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Run tests and production build:

```bash
npm test
npm run build
npm run preview
```

On Windows PowerShell, if `npm` is blocked because PowerShell resolves `npm.ps1`, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd test
npm.cmd run build
```

## 2. Create a GitHub repository

Create an empty repository on GitHub, for example `task-management-ci-cd`. Do not initialize it with a README if you already have this project locally.

From this project folder:

```bash
git init
git add .
git commit -m "Initial TaskFlow application"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/task-management-ci-cd.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

## 3. Connect the project to Vercel

1. Sign in to Vercel and create a new project.
2. Import the GitHub repository.
3. Confirm the framework is Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy once from the Vercel dashboard. This creates the Vercel project and links the repository.
5. In the Vercel project settings, find the project identifiers (Project ID and Team/Owner ID). You can also run `npx vercel link` locally and inspect the generated `.vercel/project.json` file.
6. Create a Vercel access token in your Vercel account settings.

## 4. Add GitHub Actions secrets

In GitHub, open your repository:

**Settings → Secrets and variables → Actions → New repository secret**

Add these three secrets:

| Secret name | Value |
|---|---|
| `VERCEL_TOKEN` | Vercel access token |
| `VERCEL_ORG_ID` | Vercel team/owner ID |
| `VERCEL_PROJECT_ID` | Vercel project ID |

Never commit these values to source control. Do not put deployment tokens in frontend `.env` files or variables prefixed with `VITE_`.

## 5. Understand the workflow

File: `.github/workflows/ci-cd.yml`

- Pull request targeting `main`: installs dependencies, runs tests, and builds. It does **not** deploy production.
- Push to `main`: runs the same validation, then deploys to Vercel production only if validation succeeds.
- Manual run: `workflow_dispatch` is available in the GitHub Actions tab. A manual run on a branch other than `main` validates but does not deploy.

The deploy job uses `needs: validate`, which makes it wait for the CI job to succeed. The `if` condition restricts production deployment to pushes to `main`.

## 6. Practice a real pull-request flow

Create a feature branch:

```bash
git checkout -b feature/add-task-improvements
```

Make a small change, then:

```bash
git add .
git commit -m "Improve task dashboard"
git push -u origin feature/add-task-improvements
```

Open a pull request on GitHub targeting `main`. Watch the **Actions** tab: the validation job should run. Review the changes and merge the pull request. The merge creates a push to `main`, which runs validation and then production deployment.

## 7. Verify production

After the workflow succeeds:

1. Open the deployment step in GitHub Actions.
2. Open your Vercel project and inspect the production deployment.
3. Visit the production domain.
4. Create a task, refresh the page, and confirm it remains in that browser.

## Troubleshooting

- **Tests fail locally:** run `npm install`, then `npm test`; read the first failing assertion.
- **GitHub says no lockfile for npm cache:** this starter intentionally omits a lockfile. Run `npm install` locally and commit the generated `package-lock.json`; then the workflow can use `npm ci` for reproducible installs.
- **Vercel says project not linked or IDs are missing:** verify all three GitHub secrets and that the IDs belong to the imported Vercel project.
- **Deployment succeeds but page routes return 404:** this project includes `vercel.json` with a single-page-app rewrite.
- **PowerShell blocks npm:** use `npm.cmd` commands on Windows PowerShell.

## Next production-hardening steps

This is a learning deployment, not a complete enterprise release system. A real multi-user app would add a backend API, PostgreSQL, authentication/authorization, server-side validation, monitoring, dependency/security scanning, and separate preview/staging and production environments. Protect `main` with required pull-request reviews and required CI checks before using this workflow with a team.
