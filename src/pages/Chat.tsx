import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useMatches } from '@/context/MatchContext';
import { dummyProfiles } from '@/data/dummyProfiles';

const REPLIES = [
  "Hey! How's your day going? 😊",
  "That's so cool! Tell me more",
  "Haha I love that! 😄",
  "We should totally hang out sometime!",
  "I'm really enjoying this conversation ❤️",
];

const Chat = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { chats, sendMessage } = useMatches();
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const profile = dummyProfiles.find(p => p.id === id);
  const messages = id ? chats[id] || [] : [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = () => {
    if (!text.trim() || !id) return;
    sendMessage(id, text.trim());
    setText('');

    // Simulate reply
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      // Add reply as a message from the other person
      const msgs = JSON.parse(localStorage.getItem(`spark_chats_${localStorage.getItem('spark_user') ? JSON.parse(localStorage.getItem('spark_user')!).email : 'anon'}`) || '{}');
      const chatMsgs = msgs[id] || [];
      chatMsgs.push({ id: crypto.randomUUID(), senderId: id, text: reply, timestamp: Date.now() });
      msgs[id] = chatMsgs;
      const key = `spark_chats_${localStorage.getItem('spark_user') ? JSON.parse(localStorage.getItem('spark_user')!).email : 'anon'}`;
      localStorage.setItem(key, JSON.stringify(msgs));
      // Force re-render by sending a dummy update — hacky but works for localStorage demo
      window.dispatchEvent(new Event('storage'));
      // Force reload chats
      window.location.reload();
    }, 1500);
  };

  if (!profile) return <div className="py-8 text-center text-muted-foreground">Profile not found</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)] animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 py-3 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-1 hover:bg-secondary rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <img src={profile.photos[0]} alt={profile.name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-sm">{profile.name}</p>
          <p className="text-xs text-muted-foreground">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-center text-muted-foreground text-sm py-8">Say hello to {profile.name}! 👋</p>
        )}
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
              msg.senderId === 'me'
                ? 'gradient-primary text-primary-foreground rounded-br-md'
                : 'bg-secondary text-secondary-foreground rounded-bl-md'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-secondary text-secondary-foreground px-4 py-2.5 rounded-2xl rounded-bl-md text-sm">
              <span className="inline-flex gap-1">
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 py-3 border-t border-border">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2.5 rounded-full bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button onClick={handleSend}
          className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center hover:opacity-90 transition-opacity">
          <Send size={18} className="text-primary-foreground" />
        </button>
      </div>
    </div>
  );
};

export default Chat;
