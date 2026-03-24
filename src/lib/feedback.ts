"use client";

export type FeedbackTarget = "portfolio" | "platform";

export type StoredTargetFeedbackState = {
  rating: number | null;
  updatedAt: string | null;
};

export type StoredFeedbackState = Record<FeedbackTarget, StoredTargetFeedbackState>;

const VISITOR_TOKEN_KEY = "portfolio-feedback-visitor-token";
const STATE_KEY_PREFIX = "portfolio-feedback-state:";
const POPUP_SEEN_KEY_PREFIX = "portfolio-feedback-popup-seen:";

function defaultTargetState(): StoredTargetFeedbackState {
  return {
    rating: null,
    updatedAt: null,
  };
}

export function getDefaultFeedbackState(): StoredFeedbackState {
  return {
    portfolio: defaultTargetState(),
    platform: defaultTargetState(),
  };
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getVisitorFeedbackToken(): string {
  if (!isBrowser()) {
    return "server-render";
  }

  const existing = window.localStorage.getItem(VISITOR_TOKEN_KEY);
  if (existing) {
    return existing;
  }

  const created =
    typeof window.crypto?.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `visitor-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  window.localStorage.setItem(VISITOR_TOKEN_KEY, created);
  return created;
}

export function getStoredFeedbackState(username: string): StoredFeedbackState {
  if (!isBrowser()) {
    return getDefaultFeedbackState();
  }

  const raw = window.localStorage.getItem(`${STATE_KEY_PREFIX}${username}`);
  if (!raw) {
    return getDefaultFeedbackState();
  }

  try {
    const parsed = JSON.parse(raw) as Partial<StoredFeedbackState>;
    return {
      portfolio: { ...defaultTargetState(), ...parsed.portfolio },
      platform: { ...defaultTargetState(), ...parsed.platform },
    };
  } catch {
    return getDefaultFeedbackState();
  }
}

function writeStoredFeedbackState(username: string, state: StoredFeedbackState) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(`${STATE_KEY_PREFIX}${username}`, JSON.stringify(state));
}

export function markFeedbackRated(username: string, target: FeedbackTarget, rating: number) {
  const current = getStoredFeedbackState(username);
  current[target] = {
    ...current[target],
    rating,
    updatedAt: new Date().toISOString(),
  };
  writeStoredFeedbackState(username, current);
}

export function syncFeedbackState(
  username: string,
  target: FeedbackTarget,
  payload: { rating?: number | null; updatedAt?: string | null }
) {
  const current = getStoredFeedbackState(username);
  current[target] = {
    ...current[target],
    rating: payload.rating ?? null,
    updatedAt: payload.updatedAt ?? current[target].updatedAt,
  };
  writeStoredFeedbackState(username, current);
}

export function hasAnySubmittedFeedback(username: string): boolean {
  const state = getStoredFeedbackState(username);
  return !!state.portfolio.rating || !!state.platform.rating;
}

export function hasSeenQuickFeedbackPopup(username: string): boolean {
  if (!isBrowser()) {
    return false;
  }

  return window.sessionStorage.getItem(`${POPUP_SEEN_KEY_PREFIX}${username}`) === "true";
}

export function markQuickFeedbackPopupSeen(username: string) {
  if (!isBrowser()) {
    return;
  }

  window.sessionStorage.setItem(`${POPUP_SEEN_KEY_PREFIX}${username}`, "true");
}
