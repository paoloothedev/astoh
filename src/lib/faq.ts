export type FaqGroup = {
  slug: string;
  titleKey: string;
  items: { questionKey: string; answerKey: string }[];
};

export const faqGroups: FaqGroup[] = [
  {
    slug: "surfaces",
    titleKey: "g1Title",
    items: [
      { questionKey: "g1q1", answerKey: "g1a1" },
      { questionKey: "g1q2", answerKey: "g1a2" },
      { questionKey: "g1q3", answerKey: "g1a3" },
    ],
  },
  {
    slug: "care",
    titleKey: "g2Title",
    items: [
      { questionKey: "g2q1", answerKey: "g2a1" },
      { questionKey: "g2q2", answerKey: "g2a2" },
    ],
  },
  {
    slug: "orders",
    titleKey: "g3Title",
    items: [
      { questionKey: "g3q1", answerKey: "g3a1" },
      { questionKey: "g3q2", answerKey: "g3a2" },
      { questionKey: "g3q3", answerKey: "g3a3" },
    ],
  },
];
