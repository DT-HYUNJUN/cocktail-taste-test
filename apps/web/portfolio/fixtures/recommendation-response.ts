export const PORTFOLIO_RECOMMENDATION_RESPONSE = {
  profile: {
    dimensions: [
      { dimension: "sweet", score: 3 },
      { dimension: "sour", score: 4 },
      { dimension: "bitter", score: 2 },
      { dimension: "alcoholIntensity", score: 2 },
      { dimension: "refreshing", score: 5 },
    ],
    preferredFlavors: ["citrus", "herbal"],
    avoidedFlavors: ["smoky"],
    preferredBaseSpirits: ["rum", "gin"],
  },
  recommendations: [
    {
      rank: 1,
      cocktail: {
        id: "mojito",
        name: "Mojito",
        imageUrl: null,
        dimensions: {
          sweet: 3,
          sour: 4,
          bitter: 1,
          alcoholIntensity: 2,
          refreshing: 5,
        },
        flavors: ["citrus", "herbal"],
        baseSpirits: ["rum"],
      },
      reasons: [
        { type: "core-match", dimensions: ["sour", "refreshing"] },
        { type: "flavor-match", flavors: ["citrus", "herbal"] },
        { type: "base-spirit-match", baseSpirits: ["rum"] },
      ],
    },
  ],
} as const;

export const PORTFOLIO_SHARED_RESULT_RESPONSE = {
  result: PORTFOLIO_RECOMMENDATION_RESPONSE,
  createdAt: "2026-12-01T00:00:00.000Z",
  expiresAt: "2026-12-31T00:00:00.000Z",
};
