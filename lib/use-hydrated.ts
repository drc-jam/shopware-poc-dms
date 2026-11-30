"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * false in the server render and during hydration, true once React has hydrated this component.
 * Buttons use it as `disabled={!hydrated || …}`: a click on server-rendered HTML before hydration has no
 * handler and is silently lost (seen on Vercel, where client JS arrives after the HTML: 2 of 3 early persona
 * clicks did nothing). Disabled until hydrated, the click is visibly not ready instead of dropped.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
