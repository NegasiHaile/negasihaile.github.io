import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import StructuredData from "@/components/structured-data";
import {
  SITE_URL,
  createPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";
import {
  getProjectBySlug,
  getProjectDescription,
  getProjectHref,
  getProjectSlug,
} from "@/lib/projects";
import { ProjectFigure, ProjectType } from "@/types";
import { IconGitHub, IconYoutube } from "@/utils/icons";
import IconMoniter from "@/utils/icons/IconMoniter";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: getProjectSlug(project.title) }));
}

/** First figure, else first screenshot: used as the link-preview image. */
const getShareImage = (project: ProjectType) => {
  const figure = project.figures?.[0];
  if (figure) return figure;
  const src = project.images[0];
  return src
    ? { src, alt: `${project.title.trim()} screenshot`, width: undefined, height: undefined }
    : undefined;
};

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const name = project.title.trim();
  const share = getShareImage(project);
  return createPageMetadata({
    title: `${name} | Negasi Haile Abadi`,
    description: getProjectDescription(project),
    path: getProjectHref(project.title),
    type: "article",
    keywords: [
      name,
      project.sub_category,
      project.category,
      ...(project.keywords ?? []),
      ...project.topics,
    ],
    ...(share && {
      image: share.src,
      imageAlt: share.alt,
      imageWidth: share.width,
      imageHeight: share.height,
    }),
  });
}

const formatMonth = (value: string) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  if (!month) return year;
  return new Date(Number(year), Number(month) - 1).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
};

const statusLabel = (status: string) =>
  status === "Done"
    ? "Completed"
    : status === "Paper Writing"
      ? "Paper in preparation"
      : status;

/** schema.org description of the project for search engines. */
const getProjectSchema = (project: ProjectType) => {
  const url = `${SITE_URL}${getProjectHref(project.title)}`;
  const isDataset = project.category === "Data Science";
  const images = [
    ...(project.figures ?? []).map((f) => f.src),
    ...project.images,
  ].map((src) => (src.startsWith("http") ? src : `${SITE_URL}${src}`));
  return {
    "@context": "https://schema.org",
    "@type": isDataset ? "Dataset" : "SoftwareApplication",
    "@id": `${url}#project`,
    name: project.title.trim(),
    description: getProjectDescription(project),
    url,
    ...(images.length > 0 && { image: Array.from(new Set(images)) }),
    keywords: [project.sub_category, project.category, ...project.topics].join(", "),
    [isDataset ? "creator" : "author"]: { "@id": `${SITE_URL}/#person` },
    ...(project.start_at && { dateCreated: project.start_at }),
    ...(project.git && !isDataset && { codeRepository: project.git }),
    ...(project.demo && { sameAs: [project.demo] }),
    ...(!isDataset && {
      applicationCategory:
        project.sub_category === "Health" ? "HealthApplication" : "WebApplication",
      operatingSystem: "Web",
    }),
    ...(project.video && {
      subjectOf: {
        "@type": "VideoObject",
        name: `${project.title.trim()}: ${project.video.title}`,
        description: project.video.caption,
        contentUrl: `${SITE_URL}${project.video.src}`,
        thumbnailUrl: images[0] ?? `${SITE_URL}/profile-pic.png`,
        uploadDate: project.end_at || project.start_at,
      },
    }),
  };
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="uppercase font-bold">{children}</h2>
);

const Figure = ({ figure }: { figure: ProjectFigure }) => (
  <figure className="space-y-3">
    <a
      href={figure.src}
      target="_blank"
      rel="noopener noreferrer"
      title="Open full size"
      className="block rounded border p-2 bg-white hover:opacity-90"
    >
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        className="w-full h-auto rounded-sm"
        loading="lazy"
      />
    </a>
    <figcaption className="space-y-1">
      <h3 className="font-semibold">{figure.title}</h3>
      <p className="leading-relaxed opacity-90">{figure.caption}</p>
    </figcaption>
  </figure>
);

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const name = project.title.trim();
  // Ongoing projects (no end date) read "Dec 2026 – Present".
  const end = formatMonth(project.end_at) || (project.start_at ? "Present" : "");
  const period = [formatMonth(project.start_at), end]
    .filter(Boolean)
    .join(" – ");

  const links = [
    project.demo && { href: project.demo, label: "Visit project", icon: <IconMoniter className="size-4" /> },
    project.git && { href: project.git, label: "Source code", icon: <IconGitHub className="size-4" /> },
    project.youtube && { href: project.youtube, label: "Video", icon: <IconYoutube className="size-4" /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  const figures = project.figures ?? [];
  // A figure can set its own section heading; the rest use figures_heading.
  const figureSections: { heading: string; items: typeof figures }[] = [];
  for (const figure of figures) {
    const heading = figure.section ?? project.figures_heading ?? "Report";
    const group = figureSections.find((g) => g.heading === heading);
    if (group) group.items.push(figure);
    else figureSections.push({ heading, items: [figure] });
  }
  // Projects without written-up figures show their screenshots stacked.
  const plainScreenshots = figures.length === 0 ? project.images : [];

  return (
    <article className="w-full space-y-12 pb-5">
      <StructuredData
        data={[
          getProjectSchema(project),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects/" },
            { name, path: getProjectHref(project.title) },
          ]),
        ]}
      />

      {/* HEADER */}
      <header className="space-y-4">
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link href="/projects" className="text-blue-500 hover:underline">
            ← All projects
          </Link>
        </nav>

        <div className="border-b pb-4 space-y-3">
          <h1 className="text-3xl font-semibold">{name}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="border px-2 rounded">{project.sub_category}</span>
            <span className="border px-2 rounded">{project.category}</span>
            {project.status && (
              <span className="border px-2 rounded">{statusLabel(project.status)}</span>
            )}
            {period && <span className="opacity-65">{period}</span>}
          </div>
        </div>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm px-3 py-1 rounded bg-slate-200 dark:bg-slate-800/70 hover:opacity-70"
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* OVERVIEW */}
      <section aria-labelledby="overview" className="space-y-3">
        <SectionTitle>
          <span id="overview">Overview</span>
        </SectionTitle>
        <div className="leading-relaxed space-y-2">{project.description}</div>
      </section>

      {/* REPOSITORY HIGHLIGHT */}
      {project.repository_preview && (
        <aside
          aria-label={project.repository_preview.title}
          className="rounded border border-blue-500/40 bg-blue-500/5 p-4 sm:flex sm:items-center sm:gap-5 space-y-3 sm:space-y-0"
        >
          <a
            href={project.git || project.repository_preview.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block sm:w-56 shrink-0 rounded border bg-white p-1 hover:opacity-90"
          >
            <Image
              src={project.repository_preview.src}
              alt={project.repository_preview.alt}
              width={project.repository_preview.width}
              height={project.repository_preview.height}
              className="w-full h-auto rounded-sm"
              loading="lazy"
            />
          </a>
          <div className="space-y-1">
            <p className="font-semibold">{project.repository_preview.title}</p>
            <p className="text-sm leading-relaxed opacity-90">
              {project.repository_preview.caption}
            </p>
          </div>
        </aside>
      )}

      {/* VIDEO */}
      {project.video && (
        <section aria-labelledby="video" className="space-y-3">
          <SectionTitle>
            <span id="video">{project.video.title}</span>
          </SectionTitle>
          <video
            className="w-full aspect-video rounded border bg-black"
            controls
            playsInline
            preload="metadata"
            aria-label={`${name}: ${project.video.title}`}
          >
            <source src={project.video.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <p className="leading-relaxed opacity-90">{project.video.caption}</p>
        </section>
      )}

      {/* REPORT FIGURES, grouped into sections by heading */}
      {figureSections.map(({ heading, items }, i) => (
        <section key={heading} aria-labelledby={`figures-${i}`} className="space-y-5">
          <SectionTitle>
            <span id={`figures-${i}`}>{heading}</span>
          </SectionTitle>
          <div className="space-y-12">
            {items.map((figure) => (
              <Figure key={figure.src} figure={figure} />
            ))}
          </div>
        </section>
      ))}

      {/* PLAIN SCREENSHOTS (projects without figure write-ups) */}
      {plainScreenshots.length > 0 && (
        <section aria-labelledby="screenshots" className="space-y-5">
          <SectionTitle>
            <span id="screenshots">Screenshots</span>
          </SectionTitle>
          <div className="space-y-5">
            {plainScreenshots.map((src, i) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded border p-2 hover:opacity-90"
              >
                <Image
                  src={src}
                  alt={`${name} screenshot ${i + 1}`}
                  width={1200}
                  height={700}
                  className="w-full h-auto rounded-sm"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* TOPICS */}
      {project.topics.length > 0 && (
        <section aria-labelledby="topics" className="space-y-3">
          <SectionTitle>
            <span id="topics">Topics</span>
          </SectionTitle>
          <ul className="flex flex-wrap gap-2">
            {project.topics.map((topic) => (
              <li key={topic} className="text-sm border rounded px-2 py-0.5">
                {topic}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
};

export default ProjectPage;
