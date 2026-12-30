import { socialLinks } from "./profile";

type Link = { label: string; href: string };

type Contributor = { name: string; role?: string };

export type Publication = {
  id: string;
  kind: "Conference paper" | "Journal article";
  title: string;
  date: string;
  year: number;
  venue?: string;
  publisher?: string;
  location?: string;
  eventStartDate?: string;
  eventEndDate?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  publicationUrl?: string;
  venueNote?: string;
  country?: string;
  issn?: string;
  doi?: string;
  doiUrl?: string;
  pdfUrl?: string;
  links?: Link[];
  relatedProject?: string;
  contributors: Contributor[];
};

export type ProjectGroup = {
  id: string;
  projectSlug: string;
  projectTitle: string;
  projectUrl: string;
  intro?: string;
  explainer?: string;
  pubs: Publication[];
};

const orcidUrl = socialLinks.orcid.href;

export const publicationGroups: ProjectGroup[] = [
  {
    id: "synthetic-eeg-generator",
    projectSlug: "eeg-generator",
    projectTitle:
      "Synthetic EEG Signal Generator of Morphologies Associated with Epileptogenic Events",
    projectUrl:
      "https://joseemmanuelvg.github.io/Synthetic_EEG_Generator_With_Epileptogenic_Events-JEVG/#",
    intro:
      "Methodology and tooling to synthesize EEG signals, emulate specific morphologies, and support analysis workflows.",
    explainer:
      "This project originated as a conference work (presentation and publication under IEEE at CCE 2024) and later evolved into a journal article in RCS, consolidating results for broader academic dissemination.",
    pubs: [
      {
        id: "synthetic-eeg-cce-2024",
        kind: "Conference paper",
        title:
          "Synthetic EEG Signal Generator of Morphologies Associated with Epileptogenic Events",
        date: "2024-10-23",
        year: 2024,
        venue:
          "2024 21st International Conference on Electrical Engineering, Computing Science and Automatic Control (CCE)",
        publisher: "IEEE",
        location: "Mexico City, Mexico",
        eventStartDate: "2024-10-23",
        eventEndDate: "2024-10-25",
        pages: "1–6",
        relatedProject: "eeg-generator",
        venueNote:
          "International IEEE conference held in Mexico City (Oct 23–25, 2024), where the work was presented and published via IEEE.",
        doi: "10.1109/CCE62852.2024.10770922",
        doiUrl: "https://doi.org/10.1109/CCE62852.2024.10770922",
        links: [
          { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/10770922" },
          { label: "ORCID record", href: orcidUrl },
        ],
        contributors: [
          { name: "José-Emmanuel Vázquez-Galán", role: "Main Author" },
          { name: "Blanca Tovar-Corona", role: "Author" },
          { name: "Laura-Ivoone Garay-Jiménez", role: "Author" },
          { name: "Martín-Arturo Silva-Ramírez", role: "Author" },
        ],
      },
      {
        id: "synthetic-eeg-rcs-2024",
        kind: "Journal article",
        title:
          "Synthetic EEG Signal Generator of Morphologies Associated with Epileptogenic Events",
        date: "2023-11-10",
        year: 2024,
        venue: "Research in Computing Science",
        publisher: "CIC-IPN",
        volume: "153",
        issue: "5",
        pages: "35–53",
        relatedProject: "eeg-generator",
        venueNote:
          "Open-access scientific journal published by CIC-IPN. Focused on computer science and computing engineering research.",
        country: "Mexico",
        issn: "1870-4069",
        pdfUrl:
          "https://www.rcs.cic.ipn.mx/2024_153_5/Synthetic%20EEG%20Signal%20Generator%20of%20Morphologies%20Associated%20with%20Epileptogenic%20Events.pdf",
        links: [
          { label: "Journal page", href: "https://www.rcs.cic.ipn.mx/2024_153_5/" },
          { label: "ORCID record", href: orcidUrl },
        ],
        contributors: [
          {
            name: "José-Emmanuel Vázquez-Galán",
            role: "Investigation, Software, Writing — review & editing",
          },
          { name: "Blanca Tovar-Corona", role: "Supervision, Investigation" },
          { name: "Laura-Ivoone Garay-Jiménez", role: "Supervision, Investigation" },
        ],
      },
    ],
  },
];

export const publicationCount = publicationGroups.reduce(
  (count, group) => count + group.pubs.length,
  0,
);
