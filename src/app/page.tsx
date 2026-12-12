import React from "react";
import Image from "next/image";
import Link from "next/link";
import Dataset from "@/components/dataset";
import PublicationList from "@/components/publication-list";
import { publications } from "@/data/publications";
import { datasets } from "@/data/datasets";
import { projects } from "@/data/projects";
import { getProjectHref } from "@/lib/projects";

const SectionTitle = ({
  title,
  action,
}: {
  title: string;
  action?: { href: string; label: string };
}) => (
  <div className="flex justify-between items-center">
    <p className="uppercase font-bold">{title}</p>
    {action && (
      <Link
        href={action.href}
        className="flex items-center gap-1 text-blue-500 hover:underline"
      >
        {action.label}
        <span aria-hidden="true">→</span>
      </Link>
    )}
  </div>
);

const Home = () => {
  const pinnedDatasets = datasets.filter((item) => item.pinned);
  const highlightedProjects = projects.filter((item) => item.highlight);
  // Selected papers, in the order set by pinned_order in data/publications.
  const selectedPublications = publications
    .filter((item) => item.pinned)
    .sort((a, b) => (a.pinned_order ?? 99) - (b.pinned_order ?? 99));

  return (
    <div className="w-full space-y-14 pb-5">
      {/* OVERVIEW */}
      <section className="space-y-5">
        {/* TITLE HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between items-center pb-2 border-b w-full">
          <p className="text-3xl font-semibold text-center">
            Natural Language Processing | Health AI
          </p>
        </div>

        <p className="md:text-justify leading-relaxed">
          Over the past 5+ years in startups, my work has sat at the
          intersection of{" "}
          <b>research, dataset benchmarking, and software engineering</b> for
          low-resourced languages and healthcare settings.{" "}
          <b>As a data scientist</b>, I have worked across the full data
          lifecycle: coordinating and leading field data collection teams,
          setting up annotation tools, and processing raw data for annotation
          and machine learning. This includes healthcare data, such as
          large-scale{" "}
          <Link href="#afro-chest-x-ray" className="text-blue-500">
            chest X-ray images and clinical reports
          </Link>
          , as well as NLP benchmarks built from text and{" "}
          <Link
            href="https://huggingface.co/datasets/LesanAI/Horn-ASR"
            target="_blank"
            className="text-blue-500"
          >
            speech
          </Link>{" "}
          datasets.
          <br />
          <br />
          <b>As a researcher</b>, I evaluate state-of-the-art language
          technologies, including machine translation (MT), automatic speech
          recognition (ASR), and large language models (LLMs), analyzing their
          capabilities, limitations, and failure modes across domains, with a
          focus on healthcare communication (medical terminology and
          patient–physician communication). I have designed benchmarks, run
          systematic model evaluations, and provided targeted feedback and
          datasets to close the performance gaps we found. I have also designed an evaluation platform and leaderboard that
          regularly benchmarks models on new, uncontaminated datasets across
          multiple domains.
          <br />
          <br />
          <b>As a software engineer</b>, I have built language technology and
          HIPAA-compliant digital healthcare solutions end to end, from
          designing system architectures and implementing frontend and backend
          components to deploying and maintaining production systems (
          <Link
            href="https://beta.lesan.ai/"
            target="_blank"
            className="text-blue-500"
          >
            Lesan AI
          </Link>
          ,{" "}
          <Link
            href="https://eval.lesan.ai/"
            target="_blank"
            className="text-blue-500"
          >
            Horn Eval (model evaluation and leaderboard)
          </Link>
          ,{" "}
          <Link
            href="https://agp.demer.health/"
            target="_blank"
            className="text-blue-500"
          >
            AGP reports
          </Link>
          ).
        </p>
      </section>

      {/* PUBLICATIONS — compact list, each links to its paper */}
      <section className="space-y-5">
        <SectionTitle
          title="Selected Publications"
          action={{ href: "/publications", label: "See all publications" }}
        />
        <PublicationList publications={selectedPublications} keepOrder />
      </section>

      {/* DATASETS */}
      <section className="space-y-3">
        <SectionTitle title="Pinned Datasets" />
        {pinnedDatasets.map((item) => (
          <Dataset key={item.id} dataset={item} />
        ))}
      </section>

      {/* ENGINEERING — highlights, each links to its project page */}
      <section className="space-y-3">
        <SectionTitle
          title="Engineering"
          action={{ href: "/projects", label: "See all projects" }}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {highlightedProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col p-5 rounded border space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={getProjectHref(project.title)}
                  className="text-lg leading-snug text-blue-500 dark:text-blue-400 hover:underline"
                >
                  {project.title}
                </Link>
                <p className="text-xs border px-1 rounded text-nowrap">
                  {project.sub_category}
                </p>
              </div>
              <div className="flex-1">
                <p className="opacity-90 leading-relaxed line-clamp-3">
                  {project.summary ?? project.description}
                </p>
              </div>
              <Link
                href={getProjectHref(project.title)}
                className="text-sm text-blue-500 hover:underline w-fit"
              >
                Read more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <section className="space-y-3">
        <SectionTitle title="GitHub contribution" />
        <Image
          src="https://ghchart.rshah.org/negasihaile"
          alt="GitHub Contributions"
          width={1200}
          height={200}
          className="w-full h-auto border rounded p-2"
        />
      </section>
    </div>
  );
};

export default Home;
