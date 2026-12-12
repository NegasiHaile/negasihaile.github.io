import React from "react";
import { publications } from "@/data/publications";
import PublicationList, { NOT_SUBMITTED } from "@/components/publication-list";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Publications | Negasi Haile Abadi - Research & Health AI",
  description:
    "Research publications by Negasi Haile Abadi on machine translation for healthcare, Afro Chest X-ray medical imaging datasets, and NLP for low-resource languages.",
  path: "/publications/",
  keywords: [
    "Negasi Haile publications",
    "EMNLP",
    "Afro Chest X-ray",
    "machine translation healthcare",
    "medical imaging research",
  ],
});

const Publications = () => {
  const listed = publications.filter(
    (item) => !NOT_SUBMITTED.includes(item.status)
  );
  return (
    <section className="w-full space-y-5 pb-5">
      <h1 className="uppercase font-bold">Publications ({listed.length})</h1>
      <PublicationList publications={listed} showSummary />
    </section>
  );
};

export default Publications;
