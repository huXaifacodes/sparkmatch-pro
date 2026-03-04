import { useMatches } from '@/context/MatchContext';
import { dummyProfiles } from '@/data/dummyProfiles';
import { useNavigate } from 'react-router-dom';
import VerifiedBadge from '@/components/VerifiedBadge';

const Matches = () => {
  const { matches } = useMatches();
  const navigate = useNavigate();

  const matchedProfiles = matches
    .map(m => dummyProfiles.find(p => p.id === m.profileId))
    .filter(Boolean);

  return (
    <div className="py-4 animate-fade-in">
      <h1 className="text-2xl font-bold mb-4">Matches</h1>
      {matchedProfiles.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">💘</div>
          <p className="text-muted-foreground">No matches yet. Keep swiping!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {matchedProfiles.map(p => p && (
            <button
              key={p.id}
              onClick={() => navigate(`/chat/${p.id}`)}
              className="bg-card rounded-2xl overflow-hidden card-shadow hover:scale-[1.02] transition-transform text-left"
            >
              <img src={p.photos[0]} alt={p.name} className="w-full aspect-square object-cover" />
              <div className="p-3">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-sm">{p.name}, {p.age}</span>
                  {p.verified && <VerifiedBadge size={14} />}
                </div>
                <p className="text-xs text-muted-foreground truncate">{p.bio}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Matches;
