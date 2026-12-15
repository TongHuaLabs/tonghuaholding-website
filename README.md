<div align="center">

<a href="https://tonghuaholding.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/images/tonghua-logo-white.png">
    <img src="src/images/tonghua-holding.png" alt="Tong Hua Holding" width="280">
  </picture>
</a>

# Tong Hua Holding Website

The corporate and investor relations website of **Tong Hua Holding PCL** (SET: TH),<br>
in Thai and English, live at [tonghuaholding.com](https://tonghuaholding.com).

[![Gatsby 5](https://img.shields.io/badge/Gatsby-5-663399?logo=gatsby&logoColor=white)](https://www.gatsbyjs.com/)
[![React 18](https://img.shields.io/badge/React-18-087EA4?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0E7490?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-24292F?logo=githubpages&logoColor=white)](https://tonghuaholding.com)

[**Visit the site**](https://tonghuaholding.com) · [Getting started](#getting-started) · [Updating content](#updating-content) · [Deployment](#deployment)

</div>

<br>

![Home page of tonghuaholding.com](docs/screenshots/home.jpg)

## Features

- **Thai and English.** Thai is the default language (at `/` and `/th/`), and English lives under `/en/`.
- **Investor relations.** Share price summary, investment highlights, SET announcements, and annual reports and other documents as PDFs.
- **Newsroom.** Press releases written in Markdown, with a paginated archive.
- **Company pages.** About, board of directors, organization chart, the group's businesses, careers, contact and privacy policy.
- **Fast pages.** Static HTML, images resized and optimized at build time, and a service worker for repeat and offline visits.
- **Search-friendly.** Page titles, descriptions, Open Graph and Twitter tags are rendered into the HTML at build time.

## Screenshots

|                                 Investor relations                                  |                                 Newsroom                                  |
| :---------------------------------------------------------------------------------: | :-----------------------------------------------------------------------: |
| <img src="docs/screenshots/investor.jpg" alt="Investor relations page" width="380"> | <img src="docs/screenshots/newsroom.jpg" alt="Newsroom page" width="380"> |
|                                      **About**                                      |                                **Careers**                                |
|         <img src="docs/screenshots/about.jpg" alt="About page" width="380">         |  <img src="docs/screenshots/career.jpg" alt="Careers page" width="380">   |

<p align="center">
  <img src="docs/screenshots/mobile-investor.jpg" alt="Investor relations page on a phone" width="240">
  <img src="docs/screenshots/mobile-newsroom.jpg" alt="Newsroom page on a phone" width="240">
  <img src="docs/screenshots/mobile-career.jpg" alt="Careers page on a phone" width="240">
</p>

## Tech stack

| Area         | Tools                                                        |
| ------------ | ------------------------------------------------------------ |
| Framework    | [Gatsby 5](https://www.gatsbyjs.com/), React 18, TypeScript  |
| Styling      | Tailwind CSS 4, Headless UI, Heroicons                       |
| Content      | Markdown and JSON files, queried with GraphQL                |
| Languages    | i18next with `gatsby-plugin-react-i18next`                   |
| Media        | `gatsby-plugin-image` with sharp, Swiper carousels, Chart.js |
| Code quality | ESLint, Prettier, Husky, lint-staged, commitlint             |
| Hosting      | GitHub Pages, published from the `gh-pages` branch           |

## Getting started

You need **Node.js 22.22.1 or newer** (below 26; tested on Node 24) and **[Yarn 1](https://classic.yarnpkg.com/)**.

```bash
git clone https://github.com/TongHuaLabs/tonghuaholding-website.git
cd tonghuaholding-website
yarn install
yarn develop
```

Open <http://localhost:8000>. The GraphQL explorer runs at <http://localhost:8000/___graphql>.

### Scripts

| Command           | What it does                                                                   |
| ----------------- | ------------------------------------------------------------------------------ |
| `yarn develop`    | Start the development server with hot reloading (`yarn start` does the same)   |
| `yarn build`      | Build the production site into `public/`                                       |
| `yarn serve`      | Serve the production build at <http://localhost:9000>                          |
| `yarn clean`      | Delete the `.cache` and `public` folders                                       |
| `yarn type-check` | Check types with `tsc`                                                         |
| `yarn lint`       | Lint with ESLint (`yarn lint:fix` fixes what it can)                           |
| `yarn format`     | Format files with Prettier                                                     |
| `yarn deploy`     | Build from scratch and publish to GitHub Pages (see [Deployment](#deployment)) |

## Project structure

```text
├── gatsby-config.ts     Site metadata and plugins
├── gatsby-node.ts       Creates news, career and archive pages from Markdown
├── gatsby-ssr.ts        Server rendering and <head> tags
├── gatsby-browser.ts    Global styles
├── locales/             Interface text: th/ (source) and en/
├── src/
│   ├── components/      Reusable UI components
│   ├── data/            JSON content: home, about, businesses, career, newsroom
│   ├── hooks/           React hooks
│   ├── icons/           SVG icons
│   ├── images/          Images optimized at build time
│   ├── layouts/         Navbar, mobile sidebar and footer
│   ├── markdown/        Markdown content: news, careers, board, businesses, privacy policy
│   ├── pages/           One file per route
│   ├── styles/          Tailwind CSS entry point
│   ├── templates/       Templates for pages built from Markdown
│   └── types/           Shared TypeScript types
└── static/              Copied as-is: PDFs, images and the CNAME file
```

## Updating content

Most updates only touch content files. Check them with `yarn develop` before you open a pull request.

### SET announcements

1. Copy the PDF into `static/pdf/`, named `YYYY-MM-<title>.pdf`.
2. Add an entry to `src/data/newsRoom/setAnnouncement.json`. The home, investor and newsroom pages show the latest entries by `createdAt`. The full list sorts by `order`, highest first, so give it the next number.

```json
{
  "createdAt": "2025-04",
  "title": "Announcement title",
  "pdf": "2025-04-Announcement title.pdf",
  "order": 56
}
```

### Annual reports and other documents

Copy the PDF into `static/pdf/` and its cover image into `src/images/`, then add an entry to `src/data/newsRoom/document.json`:

```json
{
  "createdAt": "2018",
  "title": "รายงานประจำปี 2561",
  "pdf": "THT1_2018.pdf",
  "cover": "../../images/THT1-cover-2018.png"
}
```

### News articles

Add one Markdown file per language, in `src/markdown/news/th/` and `src/markdown/news/en/`, and put the cover image in `src/images/`. The article appears in the newsroom at `/newsroom/news/blog/<slug>/`.

```markdown
---
category: /newsroom/news/blog/
lang: th
title: Article title
description: Short summary shown on the news cards
slug: article-slug
cover: ../../../images/article-cover.jpeg
date: 2025-04-18
---

Article body in Markdown.
```

### Everything else

| Content                                   | Location                                                        |
| ----------------------------------------- | --------------------------------------------------------------- |
| Interface text (menus, buttons, headings) | `locales/th/translation.json` and `locales/en/translation.json` |
| Careers                                   | `src/markdown/career/`                                          |
| Board of directors                        | `src/markdown/board-of-directors/`                              |
| Businesses                                | `src/markdown/businesses/` and `src/data/businesses/`           |
| Privacy policy                            | `src/markdown/privacy-policy/`                                  |

## Deployment

GitHub Pages serves the site from the `gh-pages` branch, under the custom domain in `static/CNAME`. To publish, deploy from an up-to-date `main`:

```bash
git switch main
git pull
yarn deploy
```

`yarn deploy` runs `gatsby clean && gatsby build --prefix-paths && gh-pages -d public --nojekyll`:

- `gatsby clean` makes it a fresh build, so files you deleted are not published again.
- `gh-pages -d public` pushes the built `public/` folder to the `gh-pages` branch. The live site updates within a few minutes.
- `--nojekyll` turns off GitHub's Jekyll step, which would drop the `_gatsby/` folder that Gatsby creates.

> [!NOTE]
> Merging into `main` does not publish anything. The live site changes only when someone runs `yarn deploy`, which needs push access to this repository. To roll back, check out an earlier commit and run `yarn deploy` again.

## Contributing

1. Create a branch from `main` and open a pull request.
2. Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org/) format, for example `chore: add news 20250418`. commitlint checks every commit.
3. Before each commit, a Git hook runs the type check and ESLint. Fix what they report, then commit again.

## License

The source code is released under the [MIT License](LICENSE).
