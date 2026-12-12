import { PublicationTypes } from "@/types";
import Link from "next/link";

type PublicationListProps = {
  publications: PublicationTypes[];
  /** Keep the given order instead of sorting by status and year. */
  keepOrder?: boolean;
  /** Show each paper's short abstract summary under the venue line. */
  showSummary?: boolean;
};

/** Name to highlight in author lists. */
const SELF = "Negasi Haile Abadi";

/** Still being written: left out of the publication list. */
export const NOT_SUBMITTED = ["Paper Writing", "In Preparation"];

/** Submitted but not yet published: listed first, with their status. */
const UNDER_REVIEW = ["Under Review", "Submitted"];

/** Year of a paper: publication_date, else a year in the venue. */
const getYear = (p: PublicationTypes) => {
  if (p.publication_date) return p.publication_date;
  const venue = typeof p.conference === "string" ? p.conference : "";
  return venue.match(/(19|20)\d{2}/)?.[0] ?? "";
};

/** Venue without a trailing year (the year is appended separately). */
const getVenue = (p: PublicationTypes) =>
  typeof p.conference === "string"
    ? p.conference.replace(/,?\s*(19|20)\d{2}$/, "").trim()
    : p.conference;

/** Author list with my own name in bold. */
const Authors = ({ authors }: { authors: string }) => (
  <>
    {authors.split(SELF).map((part, i, parts) => (
      <span key={i}>
        {part}
        {i < parts.length - 1 && <b className="font-semibold">{SELF}</b>}
      </span>
    ))}
  </>
);

/**
 * CV-style publication list: title (links to the paper), authors, venue and
 * year. Papers under review first, then newest first; papers from the same
 * year keep their id order.
 */
const PublicationList = ({
  publications,
  keepOrder,
  showSummary,
}: PublicationListProps) => {
  const reviewRank = (p: PublicationTypes) =>
    UNDER_REVIEW.includes(p.status) ? 0 : 1;
  const listed = publications.filter((p) => !NOT_SUBMITTED.includes(p.status));
  const published = keepOrder
    ? listed
    : listed.sort(
        (a, b) =>
          reviewRank(a) - reviewRank(b) ||
          Number(getYear(b) || 0) - Number(getYear(a) || 0) ||
          a.id - b.id
      );

  return (
    <ol className="divide-y">
      {published.map((p) => {
        const year = getYear(p);
        const venue = getVenue(p);
        return (
          <li key={p.id} className="py-4 first:pt-0 space-y-1">
            <Link
              href={p.paper_link}
              target="_blank"
              rel="noopener noreferrer"
              className="block font-medium leading-snug text-blue-600 dark:text-blue-400 hover:underline"
            >
              {p.title}
            </Link>
            {p.authors && (
              <p
                className={
                  showSummary
                    ? "text-xs italic leading-relaxed opacity-75"
                    : "text-sm leading-relaxed opacity-80"
                }
              >
                <Authors authors={p.authors} />
              </p>
            )}
            {/* Publications page: summary before the venue/status line. */}
            {showSummary && p.summary && (
              <p className="py-1 leading-relaxed opacity-90">{p.summary}</p>
            )}
            <div className="flex items-center justify-between gap-3 text-sm">
              <p>
                <span className="italic">
                  {venue}
                  {venue && year && ", "}
                  {year}.
                </span>
                {p.other_links.map((l) => (
                  <Link
                    key={l.id}
                    href={l.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {l.title}
                  </Link>
                ))}
              </p>
              {p.status && (
                <span className="shrink-0 italic font-light opacity-70 text-nowrap">
                  {p.status}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default PublicationList;
