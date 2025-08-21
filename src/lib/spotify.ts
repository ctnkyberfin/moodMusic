import { SpotifyApi } from "@spotify/web-api-ts-sdk";

interface CachedToken {
  access_token: string;
  expires_at: number;
}

let cachedToken: CachedToken | null = null;

async function getAccessToken(): Promise<string> {
  const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
  const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) {
    throw new Error(
      "Spotify credentials missing. Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET."
    );
  }

  const now = Date.now();
  if (cachedToken && cachedToken.expires_at > now + 30_000) {
    return cachedToken.access_token;
  }

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString(
          "base64"
        ),
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Spotify token error: ${res.status}${detail ? ` - ${detail}` : ""}`
    );
  }

  const data = (await res.json()) as {
    access_token: string;
    expires_in: number;
  };

  cachedToken = {
    access_token: data.access_token,
    expires_at: now + data.expires_in * 1000,
  };

  return cachedToken.access_token;
}

// Function to get tracks by genre with fallback
export async function getTracksByGenre(genre: string, features: any) {
  const token = await getAccessToken();

  // First try recommendations
  try {
    const params = new URLSearchParams({
      limit: "5",
      seed_genres: genre,
      ...features,
    });

    const url = `https://api.spotify.com/v1/recommendations?${params.toString()}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const data = await res.json();
      return data.tracks;
    }

    // If recommendations fail, try search
    console.log(`Falling back to search for genre: ${genre}`);
    const searchParams = new URLSearchParams({
      q: `genre:${genre}`,
      type: "track",
      limit: "5",
    });

    const searchUrl = `https://api.spotify.com/v1/search?${searchParams.toString()}`;
    const searchRes = await fetch(searchUrl, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!searchRes.ok) {
      throw new Error(`Search failed for genre ${genre}`);
    }

    const searchData = await searchRes.json();
    return searchData.tracks?.items || [];
  } catch (error) {
    console.error(`Failed to get tracks for genre ${genre}:`, error);
    return [];
  }
}

// Initialize Spotify API with our token management
export const spotify = SpotifyApi.withClientCredentials(
  process.env.SPOTIFY_CLIENT_ID!,
  process.env.SPOTIFY_CLIENT_SECRET!
);
