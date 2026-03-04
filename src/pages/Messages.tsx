import { useMatches } from '@/context/MatchContext';
import { dummyProfiles } from '@/data/dummyProfiles';
import { useNavigate } from 'react-router-dom';

const Messages = () => {
  const { matches, chats } = useMatches();
  const navigate = useNavigate();

  const matchedProfiles = matches
    .map(m => {
      const profile = dummyProfiles.find(p => p.id === m.profileId);
      const msgs = chats[m.profileId] || [];
      const lastMsg = msgs[msgs.length - 1];
      return profile ? { profile, lastMsg } : null;
    })
    .filter(Boolean);

  return (
    <div className="py-4 animate-fade-in">
      <h1 className="text-2xl font-bold mb-4">Messages</h1>
      {matchedProfiles.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">💬</div>
          <p className="text-muted-foreground">No conversations yet. Match with someone first!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {matchedProfiles.map(item => item && (
            <button
              key={item.profile.id}
              onClick={() => navigate(`/chat/${item.profile.id}`)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-card card-shadow hover:bg-secondary transition-colors text-left"
            >
              <img src={item.profile.photos[0]} alt={item.profile.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{item.profile.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {item.lastMsg ? item.lastMsg.text : 'Say hello! 👋'}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Messages;
