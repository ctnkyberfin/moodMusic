"use client";

import { useState } from "react";
import MoodInput from "@/components/MoodInput";
import UserProfile from "@/components/UserProfile";
import RecommendationResults from "@/components/RecommendationResults";
import ClientOnly from "@/components/ClientOnly";
import type { MusicRecommendation } from "@/types";

export default function Home() {
  const [recommendations, setRecommendations] =
    useState<MusicRecommendation | null>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Mood Music
        </h1>
        <p className="text-gray-300">
          Get personalized music recommendations based on your emotional state
        </p>
      </header>

      <div className="grid gap-8">
        <ClientOnly>
          <UserProfile />
          <MoodInput onRecommendationsReceived={setRecommendations} />
          {recommendations && (
            <RecommendationResults recommendations={recommendations} />
          )}
        </ClientOnly>
      </div>
    </div>
  );
}
