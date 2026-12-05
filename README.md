# Eron Portfolio

Portfolio of **Eron Salihu**, Software Developer | Cloud & DevOps Engineer.
A static, multi-page React site that presents projects, skills and DevOps practice, and is itself
built as a DevOps project: containerized with Docker, run locally on Kubernetes (Minikube) and
published for free on GitHub Pages through GitHub Actions.

- Target URL: `https://eronsalih.github.io/` (not yet deployed; this README will be updated once the live site is verified)
- Hosting cost: €0. No backend, no database, no purchased domain.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, React Router (`HashRouter`), Motion, Lucide.
Quality: ESLint, Prettier, Vitest, React Testing Library, axe-core.
DevOps: Docker, Docker Compose, Nginx, Kubernetes (Minikube, kubectl), GitHub Actions, GitHub Pages.

## Pages

Home, About, Skills, Projects, DevOps, Education & Certifications, Contact, and a 404 page.

## Project structure

```
src/
  components/   common, navigation, skills, projects, architecture
  pages/        one file per route
  layouts/      RootLayout (navbar, footer, skip link)
  context/      theme provider (persisted in localStorage)
  data/         ALL website content (profile, skills, projects, learning, education, devops)
  styles/       Tailwind and design tokens
tests/          Vitest + Testing Library + axe
kubernetes/     namespace, deployment, service, ingress
docs/           docker.md, kubernetes.md, quality.md, architecture.md, deployment.md
.github/workflows/  pipeline.yml
Dockerfile, compose.yaml, nginx.conf
```

Content is kept out of the components, so updating the site means editing files in `src/data/`.

## Local development

Prerequisites: Node.js 22.12 or newer, npm.

```powershell
npm ci
npm run dev
```

Other scripts: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run format`.

## Docker

```powershell
docker build -t eron-portfolio:1.0.0 .
docker compose up -d --build
docker compose ps
```

Open http://localhost:8080. See [docs/docker.md](docs/docker.md).

## Kubernetes (Minikube)

```powershell
minikube start --driver=docker
minikube image load eron-portfolio:1.0.0
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
kubectl get all -n eron-portfolio
```

See [docs/kubernetes.md](docs/kubernetes.md). Docker and Kubernetes are used for local development
and practice. GitHub Pages serves only the static build; it does not run containers.

## CI/CD

- One workflow, `pipeline.yml`, with two jobs. **build-and-push** runs lint, typecheck, tests and build, then builds the Docker image and pushes it to GitHub Container Registry (`ghcr.io/eronsalih/eron-portfolio`) on `main`. **deploy-pages** runs only if the first job succeeded and publishes `dist/` to GitHub Pages.
- Pull requests only run the checks and an image build; nothing is pushed or deployed.

See [docs/deployment.md](docs/deployment.md).

## Updating content

| What                    | File                    |
| ----------------------- | ----------------------- |
| Personal info, links    | `src/data/profile.ts`   |
| Skills and statuses     | `src/data/skills.ts`    |
| Currently learning      | `src/data/learning.ts`  |
| Projects                | `src/data/projects.ts`  |
| Education, certificates | `src/data/education.ts` |

Rules: no invented repos, demos, screenshots or achievements; no phone number or private details.

## Quality

See [docs/quality.md](docs/quality.md) for the recorded Lighthouse, contrast and accessibility results.
