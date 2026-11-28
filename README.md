# Scarlet Vanguard web

Static site for GitHub Pages. No build step is required.

1. Create or select the public GitHub repository for this site.
2. Set `releaseUrl` and `repositoryUrl` in `site.config.js`.
3. Push this directory to the repository root (or `/docs`) and enable GitHub Pages.

The site intentionally does not bundle runtime binaries or game content. Publish
downloadable artifacts through GitHub Releases and point `releaseUrl` to the
corresponding release page.
