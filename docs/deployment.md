# Deployment

## CI vs CD

- **Continuous Integration** checks every change: lint, typecheck, tests, build, Docker build.
- **Continuous Deployment** publishes a change automatically once those checks passed.

`pipeline.yml` has two jobs. `build-and-push` validates the code and builds the Docker image, pushing it to GHCR only on `main`. `deploy-pages` has `needs: build-and-push`, so a failing first job never reaches production. Pull requests run only the checks.

## One-time GitHub setup (needs the owner's approval before anything is pushed)

1. Create a public repository named `Eronsalih.github.io` (the name must match the GitHub username).
2. Add it as `origin`, then push `main`.
3. Settings -> Pages -> Build and deployment -> Source: **GitHub Actions**.
4. Watch the `CI/CD Pipeline` run: first `build-and-push`, then `deploy-pages`; check the logs in the Actions tab.
5. Open `https://eronsalih.github.io/`, test navigation, refresh, mobile view and HTTPS.

## Before the first push

Check the repository for credentials, `.env` files, tokens, unapproved CV files and the profile
photo (`public/assets/eron-profile.webp` is currently git-ignored).

## Notes

- Action versions in the workflows (`checkout@v4`, `setup-node@v4`, `docker/*-action` v3-v6, `configure-pages@v5`,
  `upload-pages-artifact@v3`, `deploy-pages@v4`) were written from memory and have not yet been
  checked against the official documentation or run on GitHub.
