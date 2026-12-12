/** A screenshot/figure on a project detail page, with a short write-up. */
export interface ProjectFigure {
  src: string;
  title: string;
  caption: string;
  /** Descriptive alt text for screen readers and image search. */
  alt: string;
  /** Section heading for this figure; defaults to the project's figures_heading. */
  section?: string;
  width: number;
  height: number;
}

export interface ProjectType {
  id: number;
  category: string;
  sub_category: string;
  title: string;
  description: string | JSX.Element;
  pinned: boolean;
  /** Shown in the Engineering section of the home page. */
  highlight?: boolean;
  /** Short plain-text summary for the home page highlight card and SEO. */
  summary?: string;
  /** Screenshots shown one by one with a write-up (instead of a slider). */
  figures?: ProjectFigure[];
  /** Heading above the figures on the detail page; defaults to "Report". */
  figures_heading?: string;
  /** Extra search keywords for the detail page. */
  keywords?: string[];
  /** Screenshot of the code repository, shown as a small highlight. */
  repository_preview?: ProjectFigure;
  /** Video shown on the project detail page. */
  video?: { src: string; title: string; caption: string };
  /** Research topics shown as tags on cards and the detail page. */
  topics: string[];
  demo: string;
  git: string;
  youtube?: string;
  status: string;
  start_at: string;
  end_at: string;
  images: string[] | [];
}

export interface SocialAccountsTypes {
  id: number;
  title: string;
  link: string;
  icon: React.JSX.Element;
}

export interface IconProps {
  className?: string;
}

type other_linksType = {
  id: number;
  title: string;
  link: string;
};

export interface PublicationTypes {
  id: number;
  title: JSX.Element | string;
  abstract: JSX.Element | string;
  /** Author list as written in the paper, e.g. "A, B, and C" or "A, B, et al." */
  authors?: string;
  /** One- or two-sentence summary of the abstract (Publications page). */
  summary?: string;
  conference: JSX.Element | string;
  status: string;
  start_at: string;
  end_at: string;
  publication_date: string;
  paper_link: string;
  other_links: other_linksType[] | [];
  pinned?: boolean;
  /** Position among the pinned papers on the home page (1 = first). */
  pinned_order?: number;
}

export interface DatasetTypes {
  id: number;
  title: JSX.Element | string;
  description: JSX.Element | string;
  video?: string;
  link: string;
  anchor?: string;
  pinned?: boolean;
}

export interface PostSectionTypes {
  id: number;
  title: string | JSX.Element;
  description: string | JSX.Element;
  list?: string[] | JSX.Element[];
  images?: string[];
}
export interface PostTypes {
  id: number;
  date: string;
  category: string;
  display: boolean;
  title: string;
  thumbnail: string;
  sub_title: string;
  sections: PostSectionTypes[] | [];
}
