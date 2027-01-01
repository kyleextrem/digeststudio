'use client';

import { useSyncExternalStore } from 'react';
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_COOKIE,
  parseConsent,
  type ConsentChoice,
} from '@/lib/consent';

let cachedRaw: string | null | undefined;
let cachedChoice: ConsentChoice | null = null;

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
}

function readRawConsent(): string | null {
  const prefix = `${CONSENT_COOKIE}=`;
  for (const part of document.cookie.split(';')) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) return decodeURIComponent(trimmed.slice(prefix.length));
  }
  return null;
}

function getSnapshot(): ConsentChoice | null {
  const raw = readRawConsent();
  if (raw === cachedRaw) return cachedChoice;
  cachedRaw = raw;
  cachedChoice = parseConsent(raw);
  return cachedChoice;
}

function getServerSnapshot(): ConsentChoice | null {
  return null;
}

/** The visitor's current consent, or null before a choice (and during SSR). */
export function useConsent(): ConsentChoice | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
