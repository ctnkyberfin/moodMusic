"use client";

import { useState, useEffect } from "react";
import type { UserProfile } from "@/types";

export default function UserProfile() {
  // Initialize with null to prevent hydration mismatch
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Load profile from localStorage only on client side
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      setProfile({
        personalPreferences: "",
        lastUpdated: new Date().toISOString(),
      });
    }
  }, []);

  const handleSave = () => {
    if (!profile) return;

    const updatedProfile = {
      ...profile,
      lastUpdated: new Date().toISOString(),
    };
    localStorage.setItem("userProfile", JSON.stringify(updatedProfile));
    setProfile(updatedProfile);
    setIsEditing(false);
  };

  // Show nothing until client-side initialization
  if (profile === null) {
    return null;
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Your Music Preferences</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-purple-400 hover:text-purple-300"
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Describe your music preferences in different situations
            </label>
            <textarea
              value={profile.personalPreferences}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  personalPreferences: e.target.value,
                })
              }
              placeholder="Examples:
- When I'm anxious, I prefer ambient music with piano
- For working out, I need energetic electronic music
- To focus on work, I like instrumental jazz
- When I'm feeling down, Turkish folk music helps
- For morning commute, I enjoy upbeat pop songs"
              className="w-full h-48 px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button
            onClick={handleSave}
            className="w-full py-2 px-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors"
          >
            Save Preferences
          </button>
        </div>
      ) : (
        <div className="bg-gray-700 rounded-lg p-4">
          {profile.personalPreferences ? (
            <div>
              <p className="text-gray-300 whitespace-pre-line">
                {profile.personalPreferences}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Last updated:{" "}
                {new Intl.DateTimeFormat("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }).format(new Date(profile.lastUpdated))}
              </p>
            </div>
          ) : (
            <p className="text-gray-400 italic">
              No preferences set. Click Edit to add your music preferences for
              different situations.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
