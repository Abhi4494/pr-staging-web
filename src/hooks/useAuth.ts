import { useState, useEffect, useLayoutEffect } from "react";
import axios from "axios";

// Login-state hook (rewritten 2026-11-24 to stop the Login -> Dashboard flicker).
//
// OLD behaviour: state started as `false`, so every refresh painted "Login" first and
// flipped to "Dashboard" once GET /api/auth answered (and every component that called the
// hook fired its own request).
//
// NEW behaviour:
//   * `useAuthStatus()` returns `null` while unknown, so the header can hide the button
//     instead of showing a wrong label.
//   * The last known answer is kept in sessionStorage and applied in a layout effect
//     (before first paint, hydration-safe), so on refresh the right label is there
//     immediately; the network call then only confirms/corrects it.
//   * One shared in-flight request + module cache for all components on the page.
const STORAGE_KEY = "pr_auth_hint";

let cached: boolean | null = null;
let inFlight: Promise<boolean> | null = null;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function fetchAuth(): Promise<boolean> {
  inFlight ??= axios
    .get("/api/auth")
    .then((res) => !!res?.data?.isLoggedIn)
    .catch(() => false)
    .then((value) => {
      cached = value;
      try {
        sessionStorage.setItem(STORAGE_KEY, value ? "1" : "0");
      } catch {}
      return value;
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

/** `null` = not known yet, otherwise the login state. */
export const useAuthStatus = (): boolean | null => {
  const [status, setStatus] = useState<boolean | null>(null);

  useIsoLayoutEffect(() => {
    if (cached !== null) {
      setStatus(cached);
      return;
    }
    try {
      const hint = sessionStorage.getItem(STORAGE_KEY);
      if (hint !== null) setStatus(hint === "1");
    } catch {}
  }, []);

  useEffect(() => {
    let alive = true;
    fetchAuth().then((value) => alive && setStatus(value));
    return () => {
      alive = false;
    };
  }, []);

  return status;
};

// Custom hook for checking if the user is logged in (boolean; false until known).
const useAuth = (): boolean => useAuthStatus() === true;

export default useAuth;
