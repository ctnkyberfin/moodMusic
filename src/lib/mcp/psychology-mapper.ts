import type { PsychologyContext } from "./types";

export function getMusicPsychology(): PsychologyContext {
  return {
    moodToMusic: {
      anxious: {
        tempo: "60-80 BPM (slower tempos reduce anxiety)",
        scale: "Major scales, simple harmonies",
        characteristics: [
          "Predictable rhythms",
          "Minimal dynamic changes",
          "Clear melodic lines",
        ],
      },
      sad: {
        tempo: "70-90 BPM (moderate tempo for emotional processing)",
        scale: "Minor scales, complex harmonies",
        characteristics: [
          "Emotional depth",
          "Lyrical content",
          "Acoustic instruments",
        ],
      },
      energetic: {
        tempo: "120-140 BPM (faster tempos increase energy)",
        scale: "Major scales, upbeat progressions",
        characteristics: ["Strong rhythms", "High energy", "Positive lyrics"],
      },
      focused: {
        tempo: "60-100 BPM (steady tempo aids concentration)",
        scale: "Neutral or minimal harmony",
        characteristics: [
          "Minimal lyrics",
          "Consistent patterns",
          "Ambient elements",
        ],
      },
    },
    research: [
      "Studies show that music between 60-80 BPM aligns with resting heart rate and reduces stress",
      "Minor scales are processed differently in the brain than major scales, often evoking more complex emotions",
      "Instrumental music has been found to improve focus more than music with lyrics",
      "Familiar music can reduce anxiety more effectively than unfamiliar music",
    ],
  };
}
