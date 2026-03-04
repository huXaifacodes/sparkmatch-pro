import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Match, ChatMessage } from '@/types';
import { useAuth } from './AuthContext';

interface MatchContextType {
  matches: Match[];
  seenIds: string[];
  chats: Record<string, ChatMessage[]>;
  addMatch: (profileId: string) => void;
  addSeen: (profileId: string) => void;
  sendMessage: (matchId: string, text: string) => void;
}

const MatchContext = createContext<MatchContextType | null>(null);

export const useMatches = () => {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error('useMatches must be inside MatchProvider');
  return ctx;
};

export const MatchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const key = user?.email || 'anon';

  const [matches, setMatches] = useState<Match[]>([]);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>({});

  useEffect(() => {
    setMatches(JSON.parse(localStorage.getItem(`spark_matches_${key}`) || '[]'));
    setSeenIds(JSON.parse(localStorage.getItem(`spark_seen_${key}`) || '[]'));
    setChats(JSON.parse(localStorage.getItem(`spark_chats_${key}`) || '{}'));
  }, [key]);

  const persist = useCallback((m: Match[], s: string[], c: Record<string, ChatMessage[]>) => {
    localStorage.setItem(`spark_matches_${key}`, JSON.stringify(m));
    localStorage.setItem(`spark_seen_${key}`, JSON.stringify(s));
    localStorage.setItem(`spark_chats_${key}`, JSON.stringify(c));
  }, [key]);

  const addMatch = useCallback((profileId: string) => {
    setMatches(prev => {
      const next = [...prev, { profileId, timestamp: Date.now() }];
      persist(next, seenIds, chats);
      return next;
    });
  }, [persist, seenIds, chats]);

  const addSeen = useCallback((profileId: string) => {
    setSeenIds(prev => {
      const next = [...prev, profileId];
      persist(matches, next, chats);
      return next;
    });
  }, [persist, matches, chats]);

  const sendMessage = useCallback((matchId: string, text: string) => {
    const msg: ChatMessage = { id: crypto.randomUUID(), senderId: 'me', text, timestamp: Date.now() };
    setChats(prev => {
      const next = { ...prev, [matchId]: [...(prev[matchId] || []), msg] };
      persist(matches, seenIds, next);
      return next;
    });
  }, [persist, matches, seenIds]);

  return (
    <MatchContext.Provider value={{ matches, seenIds, chats, addMatch, addSeen, sendMessage }}>
      {children}
    </MatchContext.Provider>
  );
};
