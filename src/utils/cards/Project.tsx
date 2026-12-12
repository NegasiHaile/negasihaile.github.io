import { ProjectType } from "@/types";
import Link from "next/link";
import React from "react";
import TopicTags from "./TopicTags";
import IconMoniter from "../icons/IconMoniter";
import { getProjectHref } from "@/lib/projects";

interface ProjectProps {
  project: ProjectType;
}

/**
 * Project card. Everything links to the project's own detail page; external
 * links (website, repository, video) live on that page, not on the card.
 */
const Project = ({ project }: ProjectProps) => {
  const href = getProjectHref(project.title);
  return (
    <div className="flex flex-col w-full border rounded-md p-3 space-y-4 min-h-24">
      {/* Card Header */}
      <div className="flex justify-between items-center gap-3 border-b pb-2">
        <Link
          href={href}
          className="flex items-center text-blue-500 dark:text-blue-400 hover:underline"
        >
          <IconMoniter className=" size-5 mt-1" />
          {project.title}
        </Link>

        <p className=" border rounded-md px-2 opacity-85 text-xs text-nowrap">
          {project.sub_category}
        </p>
      </div>

      {/* CARD BODY */}
      <div className="flex-1">
        <div className="line-clamp-4 dark:font-thin tracking-wider">
          {project.summary ?? project.description}
        </div>
      </div>

      {/* CARD FOOTER */}
      <div className="flex items-center gap-3">
        <TopicTags topics={project.topics} />
        <Link
          href={href}
          className="shrink-0 text-sm text-blue-500 hover:underline text-nowrap"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
};

export default Project;
