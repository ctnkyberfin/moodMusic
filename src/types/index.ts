// User's profile and preferences
export interface UserProfile {
  personalPreferences: string;
  lastUpdated: string; // ISO string format
}

// Genre with musical parameters
export interface GenreWithParameters {
  name: string;
  parameters: {
    energy: number;
    valence: number;
    tempo: number;
    instrumentalness: number;
  };
}

// LLM's genre analysis and reasoning
export interface GenreAnalysis {
  selectedGenres: GenreWithParameters[];
  reasoning: string;
  moodAnalysis: string;
  preferencesConsideration: string;
}

// Spotify track information
export interface SpotifyTrack {
  id: string;
  name: string;
  artists: string[];
  uri: string;
  previewUrl?: string;
}

// Final recommendation combining everything
export interface MusicRecommendation {
  analysis: GenreAnalysis;
  tracks: {
    genre: string;
    songs: SpotifyTrack[];
    explanation: string;
  }[];
}
