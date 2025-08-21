import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getTracksByGenre } from "@/lib/spotify";
import { SPOTIFY_GENRES, isValidSpotifyGenre } from "@/lib/spotify-genres";
import { getMCPContext } from "@/lib/mcp";
import type { GenreAnalysis, MusicRecommendation, SpotifyTrack } from "@/types";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

function cleanJsonResponse(text: string): string {
  return text
    .replace(/```json\n?/g, "") // Remove ```json
    .replace(/```\n?/g, "") // Remove closing ```
    .trim(); // Remove extra whitespace
}

export async function POST(req: Request) {
  try {
    // Log environment check
    console.log("Environment check:", {
      hasGeminiKey: !!process.env.GEMINI_API_KEY,
      hasSpotifyId: !!process.env.SPOTIFY_CLIENT_ID,
      hasSpotifySecret: !!process.env.SPOTIFY_CLIENT_SECRET,
    });

    const { currentMood, personalPreferences } = await req.json();
    console.log("Received input:", { currentMood, personalPreferences });

    // Get MCP context
    console.log("Fetching MCP context...");
    const mcpContext = await getMCPContext();

    // 1. Use Gemini for intelligent music analysis
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        temperature: 0.7,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
      },
    });

    const prompt = `You are a highly empathetic music recommendation expert who understands how music affects emotions and mental states.

USER'S PERSONAL MUSIC PREFERENCES:
"""
${personalPreferences || "No specific preferences provided"}
"""

USER'S CURRENT SITUATION:
"""
${currentMood}
"""

AVAILABLE GENRES:
${JSON.stringify(SPOTIFY_GENRES, null, 2)}

MUSIC PSYCHOLOGY INSIGHTS:
${mcpContext.psychology}

CULTURAL CONTEXT:
${mcpContext.cultural}

CURRENT TRENDS:
${mcpContext.trends}

TASK:
1. Analyze the user's current mood/situation in detail
2. Consider their personal music preferences
3. Consider the provided psychological and cultural insights
4. Select exactly 3 most appropriate genres from the available list
5. For each genre, determine appropriate musical characteristics:
   - energy (0.0 to 1.0): How energetic the music should be
   - valence (0.0 to 1.0): How positive/happy the music should be
   - tempo (60-180 BPM): Suggested tempo range
   - instrumentalness (0.0 to 1.0): How instrumental vs vocal the music should be
6. Explain your reasoning, incorporating insights from psychology and cultural context

IMPORTANT: Return ONLY the JSON response without any markdown formatting or additional text.

{
  "selectedGenres": [
    {
      "name": "genre1",
      "parameters": {
        "energy": 0.7,
        "valence": 0.6,
        "tempo": 120,
        "instrumentalness": 0.2
      }
    },
    {
      "name": "genre2",
      "parameters": {
        "energy": 0.5,
        "valence": 0.5,
        "tempo": 100,
        "instrumentalness": 0.8
      }
    },
    {
      "name": "genre3",
      "parameters": {
        "energy": 0.3,
        "valence": 0.4,
        "tempo": 80,
        "instrumentalness": 0.6
      }
    }
  ],
  "reasoning": "Overall explanation of your choices, incorporating psychological and cultural insights",
  "moodAnalysis": "Your understanding of their current state",
  "preferencesConsideration": "How you considered their preferences and cultural context"
}`;

    console.log("Sending prompt to Gemini...");
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const rawText = response.text();
      console.log("Raw Gemini response:", rawText);

      // Clean and parse the response
      const cleanedText = cleanJsonResponse(rawText);
      console.log("Cleaned response:", cleanedText);

      // Parse and validate the LLM response
      let analysis: GenreAnalysis;
      try {
        analysis = JSON.parse(cleanedText);

        // Validate genre selection
        if (
          !Array.isArray(analysis.selectedGenres) ||
          analysis.selectedGenres.length !== 3 ||
          !analysis.selectedGenres.every(
            (g: { name: string; parameters: any }) =>
              isValidSpotifyGenre(g.name) &&
              typeof g.parameters === "object" &&
              typeof g.parameters.energy === "number" &&
              typeof g.parameters.valence === "number" &&
              typeof g.parameters.tempo === "number" &&
              typeof g.parameters.instrumentalness === "number"
          )
        ) {
          throw new Error("Invalid genre selection or parameters from LLM");
        }
      } catch (error) {
        console.error("Failed to parse LLM response:", error);
        throw new Error("Failed to get valid genre recommendations");
      }

      console.log("Getting Spotify recommendations...");
      // 2. Get track recommendations from Spotify using LLM's parameters
      const recommendations: MusicRecommendation = {
        analysis,
        tracks: [],
      };

      for (const genre of analysis.selectedGenres) {
        console.log(`Fetching tracks for genre: ${genre.name}`);

        const features = {
          target_energy: genre.parameters.energy,
          target_valence: genre.parameters.valence,
          target_tempo: genre.parameters.tempo,
          target_instrumentalness: genre.parameters.instrumentalness,
          min_popularity: 30,
        };

        const tracks = await getTracksByGenre(genre.name, features);

        if (tracks.length > 0) {
          const formattedTracks: SpotifyTrack[] = tracks.map((track: any) => ({
            id: track.id,
            name: track.name,
            artists: track.artists.map((artist: any) => artist.name),
            uri: track.external_urls?.spotify || track.uri,
            previewUrl: track.preview_url || undefined,
          }));

          recommendations.tracks.push({
            genre: genre.name,
            songs: formattedTracks,
            explanation: `These ${
              genre.name
            } tracks were selected with specific musical characteristics (energy: ${genre.parameters.energy.toFixed(
              1
            )}, mood: ${genre.parameters.valence.toFixed(
              1
            )}, tempo: ${Math.round(
              genre.parameters.tempo
            )} BPM) to match your current state.`,
          });
        }
      }

      console.log("Successfully generated recommendations");
      return NextResponse.json(recommendations);
    } catch (geminiError) {
      console.error("Gemini API Error:", geminiError);
      throw new Error("Failed to generate recommendations from Gemini");
    }
  } catch (error) {
    // Enhanced error logging
    console.error("Detailed error in recommendations:", {
      error,
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    });

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to get recommendations",
      },
      { status: 500 }
    );
  }
}
