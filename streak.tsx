"use client";

import { useEffect, useState } from 'react';
import { getStreak, getMilestones, incrementStreak } from './GamificationUtils';

/**
 * Alternative zur StreakCounter‑Komponente, um Synchronisationsprobleme zu umgehen.
 */
export default function Streak() {
  const [streak, setStreak] = useState(0);
  const [milestones, setMilestones] = useState<number[]>([]);

  useEffect(() => {
    const { streak: currentStreak } = getStreak();
    setStreak(currentStreak);
    setMilestones(getMilestones());
  }, []);

  const handleClaim = () => {
    const newStreak = incrementStreak();
    setStreak(newStreak);
    setMilestones(getMilestones());
  };

  return (
    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded mb-6">
      <h2 className="font-semibold mb-2">Deine Lern‑Streak</h2>
      <p className="text-lg mb-2">{streak} Tage in Folge</p>
      <div className="flex space-x-2 mb-2">
        {milestones.map((ms) => (
          <span
            key={ms}
            className="px-2 py-1 text-xs rounded-full bg-accent text-white"
            title={`${ms}-Tage‑Streak erreicht`}
          >
            {ms} d
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={handleClaim}
        className="px-3 py-1 bg-primary text-white rounded hover:bg-primary/80"
      >
        Heutigen Tag abschließen
      </button>
    </div>
  );
}