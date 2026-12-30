# JEVG Professional & Research Portfolio

The `cv-next` application is the English-language personal portfolio for
professional experience, education, credentials, projects, and academic
publications. It is a static Next.js export hosted at
<https://joseemmanuelvg.github.io>.

## Architecture and stack

- Next.js 15.5.31 App Router with `output: "export"`.
- React and React DOM 19.1.10.
- Tailwind CSS 4.3.5.
- TypeScript 5.9.2 with strict checking and ESLint 9.33.0.
- `next-mdx-remote` 6.0.0 for maintainer-authored project pages.
- `gray-matter` 4.0.3 and `remark-gfm` 4.0.1 for MDX frontmatter and
  GitHub-Flavored Markdown.
- GitHub Actions currently uses Node.js 20, `npm ci`, `npm run build`, and
  publishes `cv-next/out` to GitHub Pages. Node.js 20 reached end of life on
  2026-03-24; changing the workflow runtime requires an owner-approved decision.

The active site layout and routes are under `app/(site)/`. Content modules in
`content/` are the canonical sources for profile, experience, education,
credentials, publications, and project MDX. Shared UI lives in `components/`;
data parsing, validation, project catalogs, and SEO/structured-data helpers
live in `lib/`. `docs/projects.md` documents the project MDX authoring
workflow.

```text
app/
  (site)/                 Public site layout and pages
  robots.ts               Static robots.txt
  sitemap.ts              Static sitemap.xml
components/
  credentials/            Credential gallery and filters
  home/                   Home hero and professional highlights
  mdx/                    Safe, shared MDX components
  projects/               Project gallery and editorial detail components
  publications/           Small client-side citation clipboard controls
content/
  certifications/         Canonical credential catalog (JSON)
  projects/               Canonical project records (MDX)
  profile.ts              Personal/professional identity, experience, education
  publications.ts         Canonical academic publication records
docs/
  projects.md             Project authoring guide
lib/
  content.ts              MDX loading and validation
  credentials.ts          Credential catalog validation
  publication-catalog.ts  Publication counts, relationships, and citations
  seo.ts                  Canonical URL and Metadata API helpers
  structured-data.ts      JSON-LD builders and safe serialization
public/                   Static assets and historical resources
```

## Development and validation

The deployment workflow is pinned to Node.js 20, which is end-of-life. The
current local environment's Node.js 24 build is not by itself proof of CI
compatibility; the CI-pinned runtime should be reproduced separately until an
owner-approved workflow update. From this directory:

```bash
npm ci
npm run dev
npm run lint
npx --no-install tsc --noEmit
npm run build
```

The build produces the static site in `out/`. To preview that output locally
without adding a package, use Python 3 if available:

```bash
python3 -m http.server 8000 --directory out
```

Then open <http://localhost:8000>. This preview serves the generated files; it
does not simulate external search engines or GitHub Actions. With the current
extensionless export (`trailingSlash` unset), Python's basic server does not
map `/projects` to `projects.html`; validate clean routes with a static server
that maps only an existing `<route>.html` file and returns 404 for missing
routes, without an SPA fallback.

Before publishing, run `npm run lint`, `npx --no-install tsc --noEmit`,
`npm audit`, `npm audit --omit=dev`, and `npm run build`; inspect the exported
routes and metadata in `out/`, including `out/sitemap.xml` and
`out/robots.txt`. The GitHub Actions workflow is the deployment source of truth.

## Maintaining portfolio content

### Identity, work, and education

Edit `content/profile.ts` for the canonical identity, current professional
role/company, academic labels, specializations, public profiles, experience,
and education. Keep dates and responsibilities evidence-based; pending
employment dates are intentionally not inferred. The site is a personal
portfolio, not an employer website. The global footer carries the
personal-views disclaimer.

### Credentials

Edit `content/certifications/credentials.json`. `lib/credentials.ts` validates
credential IDs, dates, URLs, image paths, and duplicate records during the
build. The gallery currently contains 19 records. Keep issuer, verification,
and credential data supported by the source record.

### Publications

Edit `content/publications.ts`; it is the only publication catalog. Preserve
author order and bibliographic source data, and omit unknown fields rather than
filling gaps. Stable publication IDs and `relatedProject` use the project slug;
publication group IDs are referenced from project MDX `relatedPublications`.
The build checks both directions of this relationship and rejects duplicate
publication IDs or DOIs. Publication totals and category indicators are
derived from these records. IEEE and BibTeX references are generated from
available catalog fields; clipboard access is only used after an explicit
button action.

The Research in Computing Science record retains its existing `date` value
(`2023-11-10`) while its verified journal issue metadata identifies 2024.
The interface presents both values separately; do not reconcile or reinterpret
them without a verified bibliographic source.

### Projects and MDX

Projects are discovered from `content/projects/*.mdx`; preserve existing
public slugs. Keep MDX authored and maintainer-controlled, and use only local,
trusted sources. The build validates frontmatter, project relationships, and
local image references. See [docs/projects.md](./docs/projects.md) for the
frontmatter template and authoring rules.

Shared MDX components include `Callout`, `LinkGrid`, `Video`, and the generated
table of contents. Do not introduce remotely supplied MDX or server-dependent
features. `next-mdx-remote` is maintained upstream and remains a dependency
whose security and maintenance status should be reviewed during future
dependency reviews; current MDX is local, maintainer-authored, and trusted.

## Optional image and icon paths

Optional resources do not block the build when absent; absent files are not
emitted as metadata image references.

- Professional portrait: `public/images/profile/portrait.webp`.
- Project covers and galleries:
  `public/images/projects/<project-slug>/cover.webp` and related local files.
- Credential artwork: use the paths recorded in the catalog under
  `public/certs/`; use `plannedImageSrc` only for planned assets.
- Open Graph image: `public/images/social/og-portfolio.png` (recommended
  1200 × 630 pixels).
- Optional JEVG favicon: `app/icon.png` or `public/favicon.ico`. No custom
  favicon is currently present or referenced.

Only real, rights-cleared portfolio imagery should be added. Do not use
corporate logos as the site's primary identity. The optional Open Graph image
is used only when the file exists; projects may use a real local cover image.

## Metadata, discovery, and static-export constraints

`lib/seo.ts` builds Next.js Metadata API fields from the canonical profile,
using `https://joseemmanuelvg.github.io` as the site URL. Page routes provide
their own title, description, canonical, Open Graph, and Twitter metadata.
`lib/structured-data.ts` provides safely serialized JSON-LD for the person,
website, profile, publication collection/articles, and project records.
`app/sitemap.ts` derives project paths from MDX, while `app/robots.ts` allows
public crawling and identifies the sitemap. The legacy `/rpa` route remains
available with `noindex` and a canonical to `/automation`.

Static export means:

- Every public route must be renderable at build time.
- Dynamic project routes must keep `generateStaticParams`.
- Do not add API routes, runtime server rendering, server-only mutations, or
  features that require a Next.js server in production.
- Do not make external metric requests during the build.
- GitHub Pages serves the prebuilt `out/` files; robots directives do not
  protect confidential information.

## Deployment and maintenance risks

The workflow in `../.github/workflows/pages.yml` deploys `out/` to GitHub
Pages. Do not change the export/deployment configuration without an explicit
architecture decision. The site build does not verify that external links,
publisher records, or third-party image URLs remain available. Optional local
assets can be missing without blocking export. The current workflow's Node.js
20 runtime is EOL; use a supported LTS runtime only after an owner-approved
workflow update.

No analytics, trackers, external SEO scripts, or runtime publication metrics
are used. Rich-result eligibility, search indexing, and browser behavior must
be tested with their respective external tools; a successful static build does
not guarantee them.
