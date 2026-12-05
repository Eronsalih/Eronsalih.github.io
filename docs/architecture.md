# Architecture

## Application

A single-page React app. `HashRouter` is used so routes look like `/#/skills`: GitHub Pages and Nginx
only ever serve `index.html`, so refresh and direct links work without server rewrite rules.
Content lives in `src/data/*.ts` and is rendered by generic components, so adding a skill or
project does not require changing the UI.

## Local infrastructure

React + TypeScript + Vite -> production build (`dist/`) -> Docker image (multi-stage, Nginx
unprivileged) -> Deployment with 2 replicas on Minikube -> Service (NodePort) -> local browser.

## Public deployment

Local source -> Git -> GitHub repository -> GitHub Actions CI (lint, typecheck, test, build,
Docker build) -> GitHub Actions CD -> GitHub Pages -> public HTTPS site.

GitHub Pages serves static files only. Docker and Kubernetes are not part of the public runtime.

## Decisions

- No backend or database: nothing in the site needs one, and static hosting is free.
- `HashRouter` over `BrowserRouter`: no 404 on refresh on GitHub Pages.
- Port 8080 everywhere (Nginx, Dockerfile, Compose, Kubernetes) to avoid mismatches.
- `base: '/'` in Vite because `Eronsalih.github.io` is a user site served from the domain root.
