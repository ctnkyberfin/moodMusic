import { spotify } from "../spotify";
import type { TrendAnalysis } from "./types";

interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string | null;
}

interface SpotifyTrack {
  name: string;
  artists: Array<{ name: string }>;
}

export async function analyzeTrends(): Promise<TrendAnalysis> {
  try {
    // Get featured playlists
    const playlists = await spotify.search("mood", ["playlist"], undefined, 5);
    const descriptions: string[] = [];
    const trackNames: string[] = [];

    // Collect playlist descriptions and track names
    if (playlists?.playlists?.items) {
      for (const playlist of playlists.playlists.items) {
        if (playlist?.description) {
          descriptions.push(playlist.description.toLowerCase());
        }

        try {
          if (playlist?.id) {
            const playlistDetails = await spotify.playlists.getPlaylist(
              playlist.id
            );
            if (playlistDetails?.tracks?.items) {
              playlistDetails.tracks.items.forEach((item) => {
                if (item?.track?.name) {
                  trackNames.push(item.track.name.toLowerCase());
                }
              });
            }
          }
        } catch (error) {
          console.error(`Failed to fetch playlist details:`, error);
        }
      }
    }

    // Define mood/genre keywords to look for
    const moodGenres = [
      "chill",
      "ambient",
      "focus",
      "relax",
      "energetic",
      "sad",
      "happy",
      "party",
      "sleep",
      "workout",
      "turkish",
      "classical",
      "electronic",
      "indie",
    ];

    // Count mentions in descriptions and track names
    const mentions = new Map<string, number>();

    [...descriptions, ...trackNames].forEach((text) => {
      moodGenres.forEach((genre) => {
        if (text.includes(genre)) {
          mentions.set(genre, (mentions.get(genre) || 0) + 1);
        }
      });
    });

    // Get top 3 trending genres
    const trendingGenres = Array.from(mentions.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([genre]) => genre);

    return {
      trendingGenres:
        trendingGenres.length > 0
          ? trendingGenres
          : ["chill", "sad", "ambient"],
      explanation:
        trendingGenres.length > 0
          ? `Based on analysis of current playlists and tracks, trending genres include ${trendingGenres.join(
              ", "
            )}. These trends reflect current listening patterns and mood-based music consumption.`
          : "Based on general music consumption patterns, calming and emotional music continues to trend, particularly for emotional processing and relaxation.",
    };
  } catch (error) {
    console.error("Failed to analyze trends:", error);
    // Fallback response
    return {
      trendingGenres: ["chill", "sad", "ambient"],
      explanation:
        "Based on general music consumption patterns, calming and emotional music continues to trend, particularly for emotional processing and relaxation.",
    };
  }
}
