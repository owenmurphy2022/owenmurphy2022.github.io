export interface PublicationEntry {
  title: string;
  venue: string;
  coAuthors?: string;
  coAuthorsTodo?: boolean;
  summary: string;
  status: string;
  tags: readonly string[];
  linkLabel?: string;
  linkHref?: string;
  linkTodo?: boolean;
  bibtex?: string;
}

export interface PublicationsContent {
  title: string;
  subtitle: string;
  published: readonly PublicationEntry[];
  underReview: readonly PublicationEntry[];
  manuscripts: readonly PublicationEntry[];
  inProgress: readonly PublicationEntry[];
  talks: readonly PublicationEntry[];
}

export const PUBLICATIONS_CONTENT: PublicationsContent = {
  title: "Publications",
  subtitle: "Papers, preprints, and works in progress.",
  published: [],
  underReview: [],
  manuscripts: [
    {
      title: "Multi-agent swarm governance via multi-task peer prediction",
      venue: "Manuscript",
      coAuthors: "with SIMIS & Fudan/Tsinghua collaborators",
      summary:
        "Governance of AI agent swarms using multi-task peer prediction and Knowledge-Free Correlated Agreement.",
      status: "Manuscript",
      tags: ["Game theory", "Mechanism design", "Multi-agent systems"],
    },
  ] satisfies readonly PublicationEntry[],
  inProgress: [
    {
      title:
        "Confidence and abstention of CIFAR-10 Wide ResNets under distribution shift",
      venue: "Georgia Tech CS 7643 Deep Learning · team project",
      summary:
        "Compares standard and AugMix training on CIFAR-10-C and CIFAR-10.1.",
      status: "In progress",
      tags: ["Deep learning", "Distribution shift", "Selective prediction"],
    },
  ] satisfies readonly PublicationEntry[],
  talks: [],
} as const;
