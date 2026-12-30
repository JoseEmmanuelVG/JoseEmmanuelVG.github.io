# Adding a project

Projects are discovered from `content/projects/*.mdx`; the MDX frontmatter is
the only project catalog. No project array or slug registration needs to be
updated in code.

## Workflow

1. Create `content/projects/<lowercase-project-slug>.mdx`. Keep existing public
   slugs unchanged.
2. Add the required frontmatter fields from the template below. Preserve
   documented dates, technologies, roles, status, and links; omit anything
   that is not supported by the project record.
3. Write the editorial content in English. The frontmatter `title` becomes the
   page's single H1, so begin the body with an H2. GitHub Flavored Markdown is
   enabled.
4. Put real project images and other local media under
   `public/images/projects/<project-slug>/`. A `plannedCoverImage` is displayed
   only after that file exists; otherwise the gallery uses its built-in
   fallback. Supply meaningful `coverAlt` text when a cover is available.
5. Run `npm run build` from `cv-next` to check MDX compilation and static export.
6. Confirm the new project appears in `/projects` and its detail page is
   exported at `/projects/<project-slug>/`.

The frontmatter below is a template, not an active project. Replace its
descriptive values with verified project information and omit unknown optional
fields.
Use `projectType` only when the project content provides evidence for the
classification; add `role`, `status`, and dates only when they are documented.
`repo` and `links` are optional and must contain only verified public HTTPS
URLs; each `links` entry has `label` and `href`. `coverImage` and `gallery`
entries must reference files already present under `public/`; a gallery entry
also requires meaningful `alt` text.

```mdx
---
title: "Verified project title"
slug: "lowercase-project-slug"
summary: "A concise description of the documented project."
category: ["Verified technology area"]
tech: ["Verified technology"]
highlight: false
plannedCoverImage: "/images/projects/lowercase-project-slug/cover.webp"
# date: "YYYY or YYYY-YYYY"
# projectType: ["Scientific Research"]
# role: "Documented role"
# status: "Documented status"
# relatedPublications: ["canonical-publication-group-id"]
# gallery:
#   - src: "/images/projects/lowercase-project-slug/detail.png"
#     alt: "Describe the real project image"
---

## Project overview

Describe the approach, implementation, and outcomes that are supported by
project records.
```

Use `relatedPublications` only with an existing group ID from
`content/publications.ts`; publication titles, DOI data, contributors, and
references belong in that centralized module. Keep MDX authored and
maintainer-controlled. Use the existing `Callout`, `LinkGrid`, and `Video`
components rather than adding executable MDX expressions or remotely supplied
content.
