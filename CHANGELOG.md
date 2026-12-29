# Changelog

All notable changes to this project are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed

- Recipes without cooking steps no longer show a Start cooking button.
- Ingredients without an amount no longer stop the ingredient list from doubling.

## [0.1.0] - 2026-12-25

### Added

- Recipe site with home page, recipe pages, seasonal produce page and one-pot collection page.
- Static export with base path `/cp-test-next`.
- Continuous Product script line in the root layout, controlled by `NEXT_PUBLIC_CP_KEY`.
- GitHub Pages workflow and Playwright visit script `site/visit.mjs`.
