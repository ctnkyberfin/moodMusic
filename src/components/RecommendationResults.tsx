"use client";

import type { MusicRecommendation } from "@/types";

interface RecommendationResultsProps {
  recommendations: MusicRecommendation;
}

export default function RecommendationResults({
  recommendations,
}: RecommendationResultsProps) {
  const { analysis, tracks } = recommendations;

  return (
    <div className="space-y-8">
      {/* Analysis Section */}
      <div className="bg-gray-800/50 rounded-lg p-6 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Music Analysis</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-purple-400">
              Understanding Your Mood
            </h3>
            <p className="text-gray-300">{analysis.moodAnalysis}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-purple-400">
              Selected Genres
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {analysis.selectedGenres.map((genre) => (
                <span
                  key={genre.name}
                  className="px-3 py-1 bg-purple-900/50 rounded-full text-sm"
                >
                  {genre.name.replace(/-/g, " ")}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-purple-400">
              Why These Genres?
            </h3>
            <p className="text-gray-300">{analysis.reasoning}</p>
          </div>
          {analysis.preferencesConsideration && (
            <div>
              <h3 className="text-lg font-medium text-purple-400">
                How Your Preferences Were Considered
              </h3>
              <p className="text-gray-300">
                {analysis.preferencesConsideration}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tracks Section */}
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
        <h2 className="text-2xl font-semibold mb-6">Recommended Tracks</h2>
        <div className="space-y-8">
          {tracks.map((genreGroup) => (
            <div key={genreGroup.genre} className="space-y-4">
              <h3 className="text-xl font-medium text-purple-400 capitalize">
                {genreGroup.genre.replace(/-/g, " ")}
              </h3>

              <div className="grid gap-4">
                {genreGroup.songs.map((track) => (
                  <div
                    key={track.id}
                    className="bg-gray-700 rounded-lg p-4 flex items-center justify-between hover:bg-gray-600 transition-colors"
                  >
                    <div className="space-y-1">
                      <h4 className="font-medium">{track.name}</h4>
                      <p className="text-gray-400 text-sm">
                        {track.artists.join(", ")}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      {track.previewUrl && (
                        <audio
                          controls
                          className="h-8 w-48"
                          src={track.previewUrl}
                        >
                          Your browser does not support the audio element.
                        </audio>
                      )}
                      <a
                        href={`https://open.spotify.com/track/${track.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors whitespace-nowrap"
                      >
                        Open in Spotify
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
