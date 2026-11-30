'use client';
import { useCallback, useEffect, useState } from 'react';
import type { ArchitectSession, ChatMessage } from '@/types/architect';

function generateSessionId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ATX-${num}`;
}

const DEFAULT_SESSION: ArchitectSession = {
  sessionId: '',
  messages: [],
  blueprint: null,
  competitorAudit: null,
  activeTab: 'studio',
};

export function useArchitectSession() {
  const [session, setSession] = useState<ArchitectSession>(DEFAULT_SESSION);

  useEffect(() => {
    const stored = sessionStorage.getItem('architectSession');
    if (stored) {
      setSession(JSON.parse(stored) as ArchitectSession);
    } else {
      const fresh = { ...DEFAULT_SESSION, sessionId: generateSessionId() };
      setSession(fresh);
      sessionStorage.setItem('architectSession', JSON.stringify(fresh));
    }
  }, []);

  const updateSession = useCallback((patch: Partial<ArchitectSession>) => {
    setSession((prev) => {
      const next = { ...prev, ...patch };
      sessionStorage.setItem('architectSession', JSON.stringify(next));
      return next;
    });
  }, []);

  const addMessage = useCallback((msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const full: ChatMessage = { ...msg, id: crypto.randomUUID(), timestamp: Date.now() };
    setSession((prev) => {
      const next = { ...prev, messages: [...prev.messages, full] };
      sessionStorage.setItem('architectSession', JSON.stringify(next));
      return next;
    });
  }, []);

  const resetSession = useCallback(() => {
    const fresh = { ...DEFAULT_SESSION, sessionId: generateSessionId() };
    setSession(fresh);
    sessionStorage.setItem('architectSession', JSON.stringify(fresh));
  }, []);

  return { session, updateSession, addMessage, resetSession };
}
