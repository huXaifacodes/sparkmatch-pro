import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { dummyProfiles } from '@/data/dummyProfiles';
import { useMatches } from '@/context/MatchContext';
import SwipeCard from '@/components/SwipeCard';
import MatchModal from '@/components/MatchModal';
import type { UserProfile } from '@/types';

const Discover = () => {
  const { seenIds, addMatch, addSeen } = useMatches();
  const [matchedProfile, setMatchedProfile] = useState<UserProfile | null>(null);

  const available = useMemo(
    () => dummyProfiles.filter(p => !seenIds.includes(p.id)),
    [seenIds]
  );

  const current = available[0] || null;

  const handleSwipe = (dir: 'left' | 'right') => {
    if (!current) return;
    addSeen(current.id);
    if (dir === 'right') {
      addMatch(current.id);
      setMatchedProfile(current);
    }
  };

  return (
    <div className="pt-4 animate-fade-in">
      <div className="relative w-full aspect-[3/4] max-h-[70vh]">
        {current ? (
          <AnimatePresence mode="popLayout">
            <SwipeCard
              key={current.id}
              profile={current}
              onSwipe={handleSwipe}
              active
            />
          </AnimatePresence>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-6xl mb-4">💫</div>
            <h2 className="text-xl font-bold mb-2">No more profiles</h2>
            <p className="text-muted-foreground">Check back later for new people!</p>
          </div>
        )}
      </div>

      {current && (
        <div className="flex items-center justify-center gap-6 mt-6">
          <button
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 rounded-full bg-card card-shadow flex items-center justify-center border border-border hover:scale-110 transition-transform"
          >
            <X className="text-destructive" size={28} />
          </button>
          <button
            onClick={() => handleSwipe('right')}
            className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center elevated-shadow hover:scale-110 transition-transform"
          >
            <Heart className="text-primary-foreground" size={32} />
          </button>
        </div>
      )}

      <MatchModal profile={matchedProfile} onClose={() => setMatchedProfile(null)} />
    </div>
  );
};

export default Discover;
