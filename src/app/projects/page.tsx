import React from "react";
import ProjectsList from "@/components/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projects | Negasi Haile Abadi - Natural Language Processing | Health AI",
  description:
    "Projects by Negasi Haile Abadi: ELENA AI (a blind human-evaluation leaderboard for African-language MT, ASR and TTS), the Afro Chest X-ray dataset, EthioAI Hub (a catalog of Ethiopian datasets and models), Tigrinya–English machine translation error analysis, Ambulatory Glucose Profile (AGP) reports, and HornChat.",
  path: "/projects/",
  keywords: [
    "Negasi Haile projects",
    "Health AI projects",
    "Afro Chest X-ray",
    "digital healthcare software",
  ],
});

const Projects = () => {
  return (
    <div className="w-full space-y-5">
      <ProjectsList display="all" />
    </div>
  );
};

export default Projects;
