'use client';

import { BASE_URL } from '@/lib/api/axios';

/**
 * Marketplace visit and session tracking (public, no sign-in):
 * - POST /api/public/marketplace/visits/start     { visitorToken? } → { visitorToken, sessionToken, heartbeatSeconds, idleTimeoutSeconds }
 * - POST /api/public/marketplace/visits/heartbeat { sessionToken }  → { recorded }
 *
 * `startVisitTracking()` starts (or resumes) a session and sends a heartbeat every `heartbeatSeconds` while the
 * page is visible. A session ends after `idleTimeoutSeconds` without a heartbeat; the next heartbeat or the page
 * becoming visible again then starts a new one with the saved visitor token.
 *
 * These calls use plain fetch, not apiClient: no auth header, no error toasts, and a failure can never sign
 * anyone out. Tracking is best effort and fails silently. If the endpoints aren't there (404), tracking stops
 * for the rest of the tab's life.
 */

const VISITOR_KEY = 'hasito_visitor_token';
const SESSION_KEY = 'hasito_visit_session';
const DISABLED_KEY = 'hasito_visits_unavailable';

const DEFAULT_HEARTBEAT_SECONDS = 30;
const DEFAULT_IDLE_TIMEOUT_SECONDS = 1800;

type StartResponse = {
  visitorToken: string;
  sessionToken: string;
  heartbeatSeconds?: number;
  idleTimeoutSeconds?: number;
};

/** The current session, kept in sessionStorage so moving between pages or reloading continues it. */
type StoredSession = {
  sessionToken: string;
  heartbeatSeconds: number;
  idleTimeoutSeconds: number;
  /** When the server last recorded the session (start or heartbeat), in ms. */
  lastSeen: number;
};

class EndpointMissing extends Error {}

function read(storage: 'local' | 'session', key: string): string | null {
  try {
    return (storage === 'local' ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function write(storage: 'local' | 'session', key: string, value: string | null) {
  try {
    const store = storage === 'local' ? localStorage : sessionStorage;
    if (value === null) store.removeItem(key);
    else store.setItem(key, value);
  } catch {
    // Storage blocked: tracking still works for this page, it just can't remember.
  }
}

function readSession(): StoredSession | null {
  const raw = read('session', SESSION_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredSession;
    return parsed.sessionToken ? parsed : null;
  } catch {
    return null;
  }
}

function saveSession(session: StoredSession | null) {
  write('session', SESSION_KEY, session ? JSON.stringify(session) : null);
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
    body: JSON.stringify(body),
    keepalive: true,
  });
  if (response.status === 404 || response.status === 405) throw new EndpointMissing();
  const json = (await response.json().catch(() => null)) as { status?: boolean; data?: T } | null;
  if (!response.ok || !json || json.status === false || !json.data) throw new Error(`Visit tracking ${response.status}`);
  return json.data;
}

async function startSession(): Promise<StoredSession> {
  const visitorToken = read('local', VISITOR_KEY);
  const data = await post<StartResponse>('/api/public/marketplace/visits/start', visitorToken ? { visitorToken } : {});
  if (data.visitorToken) write('local', VISITOR_KEY, data.visitorToken);
  const session: StoredSession = {
    sessionToken: data.sessionToken,
    heartbeatSeconds: data.heartbeatSeconds || DEFAULT_HEARTBEAT_SECONDS,
    idleTimeoutSeconds: data.idleTimeoutSeconds || DEFAULT_IDLE_TIMEOUT_SECONDS,
    lastSeen: Date.now(),
  };
  saveSession(session);
  return session;
}

/** Starts tracking; returns a function that stops it (timers and listeners only, the session stays saved). */
export function startVisitTracking(): () => void {
  if (typeof window === 'undefined' || read('session', DISABLED_KEY)) return () => {};

  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let busy = false;

  const disable = () => {
    write('session', DISABLED_KEY, '1');
    stop();
  };

  const schedule = (seconds: number) => {
    if (timer) clearTimeout(timer);
    if (stopped || document.visibilityState !== 'visible') return;
    timer = setTimeout(tick, seconds * 1000);
  };

  /** Starts a new session when there's none or it has expired, otherwise sends a heartbeat. */
  async function tick() {
    if (stopped || busy || document.visibilityState !== 'visible') return;
    busy = true;
    let session = readSession();
    try {
      const expired = session && Date.now() - session.lastSeen >= session.idleTimeoutSeconds * 1000;
      if (!session || expired) {
        session = await startSession();
      } else {
        const result = await post<{ recorded?: boolean }>('/api/public/marketplace/visits/heartbeat', {
          sessionToken: session.sessionToken,
        });
        if (result.recorded === false) {
          // The server no longer knows this session: start a new one with the saved visitor token.
          session = await startSession();
        } else {
          session = { ...session, lastSeen: Date.now() };
          saveSession(session);
        }
      }
    } catch (error) {
      if (error instanceof EndpointMissing) {
        busy = false;
        disable();
        return;
      }
      // Network or server error: try again at the next beat. A rejected session token (4xx) is dropped, so the
      // next beat starts a fresh session.
      if (error instanceof Error && /Visit tracking 4\d\d/.test(error.message)) saveSession(null);
    }
    busy = false;
    schedule(session?.heartbeatSeconds ?? DEFAULT_HEARTBEAT_SECONDS);
  }

  const onVisibility = () => {
    if (document.visibilityState === 'visible') {
      void tick();
    } else if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  function stop() {
    stopped = true;
    if (timer) clearTimeout(timer);
    document.removeEventListener('visibilitychange', onVisibility);
  }

  document.addEventListener('visibilitychange', onVisibility);
  // Resume a live session on the next beat; otherwise start one now.
  const existing = readSession();
  const live = existing && Date.now() - existing.lastSeen < existing.idleTimeoutSeconds * 1000;
  if (live) schedule(Math.max(1, existing.heartbeatSeconds - (Date.now() - existing.lastSeen) / 1000));
  else void tick();

  return stop;
}
