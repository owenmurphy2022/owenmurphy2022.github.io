export interface PublicationAuthor {
  name: string;
  self?: boolean;
}

export interface PublicationEntry {
  id: string;
  title: string;
  authors: readonly PublicationAuthor[];
  venue: string;
  year: number;
  dateSort: string;
  citations: number;
  summary: string;
  status: string;
  categories: readonly string[];
  tags: readonly string[];
  arxivUrl?: string;
  paperUrl?: string;
  codeUrl?: string;
  bibtex?: string;
}

export interface PublicationCategory {
  id: string;
  label: string;
}

export interface PublicationsContent {
  title: string;
  subtitle: string;
  categories: readonly PublicationCategory[];
  published: readonly PublicationEntry[];
  underReview: readonly PublicationEntry[];
  manuscripts: readonly PublicationEntry[];
  inProgress: readonly PublicationEntry[];
  talks: readonly PublicationEntry[];
}

export const PUBLICATIONS_CONTENT: PublicationsContent = {
  title: "Selected Research Papers",
  subtitle:
    "My research spans reliable deep learning, computational biology, and multi-agent systems. Below are selected papers, manuscripts, and works in progress. A full list is available on my",
  categories: [
    { id: "multi-agent", label: "Multi-agent Systems" },
    { id: "game-theory", label: "Game Theory & Mechanism Design" },
    { id: "robustness", label: "Deep Learning & Robustness" },
    { id: "adversarial", label: "Adversarial ML" },
  ],
  published: [],
  underReview: [],
  manuscripts: [
    {
      id: "swarm-governance-2026",
      title: "Multi-agent swarm governance via multi-task peer prediction",
      authors: [
        { name: "Owen Li Murphy", self: true },
        { name: "SIMIS & Fudan/Tsinghua collaborators" },
      ],
      venue: "Manuscript / Preprint",
      year: 2026,
      dateSort: "2026-05",
      citations: 0,
      summary:
        "Governance of AI agent swarms using multi-task peer prediction and Knowledge-Free Correlated Agreement, aligning decentralized agents under asymmetric information and strategic reporting.",
      status: "Manuscript",
      categories: ["multi-agent", "game-theory"],
      tags: ["Game theory", "Mechanism design", "Multi-agent systems"],
      bibtex: `@misc{murphy2026swarm,
  title  = {Multi-agent swarm governance via multi-task peer prediction},
  author = {Murphy, Owen Li and {SIMIS and Fudan/Tsinghua Collaborators}},
  year   = {2026},
  note   = {Manuscript / Preprint}
}`,
    },
    {
      id: "gradient-attacks-2026",
      title: "When Do Gradients Predict Successful Attacks on Images and Text?",
      authors: [
        { name: "Owen Li Murphy", self: true },
        { name: "Abhishek Sharma" },
        { name: "Cody Vollrath" },
        { name: "Kevin" },
      ],
      venue: "Georgia Tech CS 7643 Deep Learning · research paper",
      year: 2026,
      dateSort: "2026-12",
      citations: 0,
      summary:
        "Investigates when first-order gradient signals predict attack success across image and text modalities, implementing score-based Square Attack alongside matched random-search controls on CIFAR-10.",
      status: "Preprint",
      categories: ["robustness", "adversarial"],
      tags: ["Adversarial ML", "Square Attack", "CIFAR-10"],
      codeUrl: "https://github.com/owenmurphy2022/dl-neurips-bound",
      bibtex: `@misc{murphy2026gradients,
  title  = {When Do Gradients Predict Successful Attacks on Images and Text?},
  author = {Murphy, Owen Li and Sharma, Abhishek and Vollrath, Cody and Kevin},
  year   = {2026},
  note   = {Georgia Tech CS 7643 research paper},
  url    = {https://github.com/owenmurphy2022/dl-neurips-bound}
}`,
    },
  ],
  inProgress: [
    {
      id: "cifar10-abstention-2026",
      title:
        "Confidence and abstention of CIFAR-10 Wide ResNets under distribution shift",
      authors: [
        { name: "Owen Li Murphy", self: true },
        { name: "Georgia Tech CS 7643 team" },
      ],
      venue: "Georgia Tech CS 7643 Deep Learning · team project",
      year: 2026,
      dateSort: "2026-10",
      citations: 0,
      summary:
        "Compares standard and AugMix training on Wide ResNets across CIFAR-10-C and CIFAR-10.1, evaluating calibration error, selective risk-coverage curves, and abstention reliability under natural and synthetic distribution shifts.",
      status: "In progress",
      categories: ["robustness"],
      tags: ["Deep learning", "Distribution shift", "Selective prediction"],
      codeUrl: "https://github.com/owenmurphy2022/dl-neurips-bound",
      bibtex: `@unpublished{murphy2026abstention,
  title  = {Confidence and abstention of {CIFAR-10} {Wide ResNets} under distribution shift},
  author = {Murphy, Owen Li},
  year   = {2026},
  note   = {Georgia Tech CS 7643 Deep Learning project, in progress},
  url    = {https://github.com/owenmurphy2022/dl-neurips-bound}
}`,
    },
  ],
  talks: [],
};
