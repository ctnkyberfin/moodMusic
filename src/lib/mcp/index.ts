import { analyzeTrends } from "./trend-analyzer";
import { getMusicPsychology } from "./psychology-mapper";
import { getTurkishMusicContext } from "./cultural-context";
import type { MCPContext } from "./types";

export async function getMCPContext(): Promise<MCPContext> {
  try {
    // Get trend analysis
    const trends = await analyzeTrends();

    // Get psychology context
    const psychology = getMusicPsychology();

    // Get cultural context
    const cultural = getTurkishMusicContext();

    return {
      trends: trends.explanation,
      psychology: `Research insights: ${psychology.research.join(". ")}`,
      cultural: `Turkish Music Context: ${cultural.culturalInsights.join(
        ". "
      )}`,
    };
  } catch (error) {
    console.error("Failed to get MCP context:", error);
    return {
      trends: "Current global trends show a mix of genres gaining popularity.",
      psychology:
        "Research shows that music between 60-80 BPM helps reduce anxiety, while upbeat music can increase energy.",
      cultural:
        "Turkish music uses specific modal scales (makams) traditionally associated with emotional states.",
    };
  }
}
