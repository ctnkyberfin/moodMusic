"use client";

import { useState } from "react";
import type { MusicRecommendation } from "@/types";

interface MoodInputProps {
  onRecommendationsReceived?: (recommendations: MusicRecommendation) => void;
}

export default function MoodInput({ onRecommendationsReceived }: MoodInputProps) {
  const [currentMood, setCurrentMood] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMood.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const personalPreferences = localStorage.getItem("userProfile");
      const parsedPreferences = personalPreferences ? JSON.parse(personalPreferences).personalPreferences : "";
      
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentMood: currentMood.trim(),
          personalPreferences: parsedPreferences,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get recommendations");
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      onRecommendationsReceived?.(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">How are you feeling?</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <textarea
            value={currentMood}
            onChange={(e) => setCurrentMood(e.target.value)}
            placeholder="Describe your current mood and what you'd like to achieve..."
            className="w-full h-40 px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            disabled={loading}
          />
          <p className="mt-2 text-sm text-gray-400">
            Tip: The more details you provide about your mood and what you want to achieve,
            the better the music recommendations will be.
          </p>
        </div>

        {error && (
          <div className="bg-red-900/50 text-red-200 px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !currentMood.trim()}
          className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
              <span>Finding your perfect tracks...</span>
            </>
          ) : (
            "Get Music Recommendations"
          )}
        </button>
      </form>
    </div>
  );
}