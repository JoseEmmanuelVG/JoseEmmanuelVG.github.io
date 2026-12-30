import type { Metadata } from "next";
import remarkGfm from "remark-gfm";
import { compileMDX } from "next-mdx-remote/rsc";
import JsonLd from "../../../../components/JsonLd";
import { MDXComponents } from "../../../../components/mdx";
import ProjectHeader from "../../../../components/projects/ProjectHeader";
import ProjectMediaGallery from "../../../../components/projects/ProjectMediaGallery";
import ProjectPublications from "../../../../components/projects/ProjectPublications";
import { professionalProfile } from "../../../../content/profile";
import editorialStyles from "../../../../components/projects/ProjectEditorial.module.css";
import Video from "../../../../components/mdx/Video";
import {
  createProjectHeadingPlugin,
  type ProjectHeading,
} from "../../../../lib/mdx-headings";
import { getProjectSlugs, getProjectSource } from "../../../../lib/content";
import { createPageMetadata } from "../../../../lib/seo";
import { getProjectStructuredData } from "../../../../lib/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data } = getProjectSource(slug);
  return createPageMetadata({
    title: data.title,
    description:
      data.summary ??
      `${data.title} — a research, engineering, and portfolio project by ${professionalProfile.name}.`,
    pathname: `/projects/${slug}`,
    imagePath: data.coverImage,
    imageAlt: data.coverAlt,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const { source, data } = getProjectSource(slug);
  const headings: ProjectHeading[] = [];

  const { content } = await compileMDX({
    source,
    options: {
      parseFrontmatter: false,
      blockJS: false,
      blockDangerousJS: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm, createProjectHeadingPlugin(headings)],
      },
    },
    components: {
      ...MDXComponents,
      Video,
    },
  });

  return (
    <article className={editorialStyles.page}>
      <ProjectHeader project={data} />

      {headings.length >= 3 ? (
        <nav
          aria-label="On this page"
          className={editorialStyles.toc}
        >
          <details>
            <summary className={editorialStyles.tocSummary}>
              On this page
            </summary>
            <ol className={editorialStyles.tocList}>
              {headings.map((heading) => (
                <li
                  className={`${editorialStyles.tocItem} ${
                    heading.depth === 3 ? editorialStyles.tocItemLevel3 : ""
                  }`}
                  key={heading.id}
                >
                  <a
                    className={editorialStyles.tocLink}
                    href={`#${heading.id}`}
                  >
                    {heading.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </nav>
      ) : null}

      <div className={editorialStyles.content}>{content}</div>
      <ProjectMediaGallery
        coverImage={data.coverImage}
        images={data.gallery}
      />
      <ProjectPublications relatedPublications={data.relatedPublications} />
      <JsonLd data={getProjectStructuredData(data)} />
    </article>
  );
}
