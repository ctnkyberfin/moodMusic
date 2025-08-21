import type { CulturalContext } from "./types";

export function getTurkishMusicContext(): CulturalContext {
  return {
    turkishGenres: [
      {
        name: "Turkish Folk",
        emotionalContext:
          "Deep emotional expression, often used for processing complex feelings",
        traditionalUse:
          "Community gatherings, emotional storytelling, cultural preservation",
      },
      {
        name: "Turkish Classical",
        emotionalContext:
          "Sophisticated emotional range, from contemplative to joyous",
        traditionalUse:
          "Formal occasions, spiritual practices, artistic expression",
      },
      {
        name: "Arabesque",
        emotionalContext:
          "Intense emotional expression, particularly melancholy and longing",
        traditionalUse:
          "Personal emotional processing, shared experiences of hardship",
      },
      {
        name: "Turkish Pop",
        emotionalContext:
          "Modern emotional expression, blend of traditional and contemporary",
        traditionalUse:
          "Contemporary entertainment, social connection, cultural fusion",
      },
    ],
    culturalInsights: [
      "Turkish music often uses makams (modal scales) that are traditionally associated with specific emotional states",
      "The concept of 'hüzün' (melancholy) is deeply embedded in Turkish musical expression",
      "Traditional Turkish music often features microtonal expressions that add emotional depth",
      "Modern Turkish music often blends traditional emotional expressions with contemporary forms",
    ],
  };
}
