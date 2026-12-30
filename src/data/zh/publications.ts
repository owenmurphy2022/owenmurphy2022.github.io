import type { PublicationsContent } from "../en/publications";

export const PUBLICATIONS_CONTENT: PublicationsContent = {
  title: "精选研究论文",
  subtitle:
    "我的研究涵盖可靠深度学习、计算生物学与多智能体系统。以下为精选论文、手稿与进行中的研究工作，完整列表见我的",
  categories: [
    { id: "multi-agent", label: "多智能体系统" },
    { id: "game-theory", label: "博弈论与机制设计" },
    { id: "robustness", label: "深度学习与鲁棒性" },
    { id: "adversarial", label: "对抗机器学习" },
  ],
  published: [],
  underReview: [],
  manuscripts: [
    {
      id: "swarm-governance-2026",
      title: "Multi-agent swarm governance via multi-task peer prediction",
      authors: [
        { name: "Owen Li Murphy", self: true },
        { name: "与 SIMIS 及复旦大学、清华大学的合作者" },
      ],
      venue: "手稿 / 预印本",
      year: 2026,
      dateSort: "2026-05",
      citations: 0,
      summary:
        "运用多任务同伴预测与无知识相关一致性机制研究 AI 智能体群体的治理问题，在信息不对称与策略性汇报下实现去中心化智能体对齐。",
      status: "手稿",
      categories: ["multi-agent", "game-theory"],
      tags: ["博弈论", "机制设计", "多智能体系统"],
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
      venue: "佐治亚理工学院 CS 7643 深度学习课程 · 研究论文",
      year: 2026,
      dateSort: "2026-12",
      citations: 0,
      summary:
        "研究一阶梯度信号在图像与文本模态下何时能够预测攻击成功，并在 CIFAR-10 上实现了基于分数的 Square Attack 与对照随机搜索实验。",
      status: "预印本",
      categories: ["robustness", "adversarial"],
      tags: ["对抗机器学习", "Square Attack", "CIFAR-10"],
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
        { name: "佐治亚理工学院 CS 7643 团队" },
      ],
      venue: "佐治亚理工学院 CS 7643 深度学习课程 · 团队项目",
      year: 2026,
      dateSort: "2026-10",
      citations: 0,
      summary:
        "比较标准训练与 AugMix 训练的 Wide ResNet 在 CIFAR-10-C 与 CIFAR-10.1 上的表现，评估模型在自然与合成分布偏移下的置信度校准误差、风险-覆盖率曲线及选择性弃权可靠性。",
      status: "进行中",
      categories: ["robustness"],
      tags: ["深度学习", "分布偏移", "选择性预测"],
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
