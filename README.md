# BudgetTrails

A static travel journal and budget-planning site built with Next.js App Router, TypeScript, and Tailwind CSS. Stories are published from the project source; there are no reader accounts or public submissions.

## Local development

1. Install Node.js 20.9 or later.
2. Install dependencies with `npm install`.
3. Start the app using `npm run dev`.

## Included MVP

- Responsive homepage, destination/story discovery, static travel-story pages, and INR budget calculator.
- Client-side story search and budget/category filters.
- Static article metadata, sitemap, and robots routes.
- Stories are public to read. Only changes committed to the repository are published, so there is no sign-up, reader posting, commenting, or collaboration interface.

## Writing and publishing stories

Edit the `stories` array in `src/lib/stories.ts` to add or update a story. Each story needs a unique URL-safe `slug`, title, excerpt, destination, and content sections with headings and paragraphs. Add a publication date only when you want it displayed.

GitHub Pages is static and has no browser photo-upload service. To publish your own photos, add the image files under `public/images/` and set that story's `image` to a path such as `/images/gokarna-beach.jpg`. The photos will be included in the next GitHub Pages build. Stories without an image show a placeholder until you add one.

The current story photos are local copies from Wikimedia Commons. Their creators, source pages, and Creative Commons licenses are recorded in each story's `imageCredit` and listed on the **Image credits** page, keeping the photos free of overlays. Keep those credits with the files, and check the license before replacing or editing an image.

Push your changes to the repository's `main` branch. The GitHub Actions workflow builds the static site and publishes it to GitHub Pages. Readers can view the published site but cannot submit or edit stories.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

## Deploy to GitHub Pages

1. Push this repository to GitHub and ensure the default branch is named `main`.
2. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
3. Push a commit to `main`. The included workflow builds the static export and deploys it.
4. The workflow supports a project site at `https://OWNER.github.io/REPOSITORY/`; Next.js automatically uses the repository path as its base path.

## MVP boundaries

The site has no server or database; editing the repository is the only way to publish content.
