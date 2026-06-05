"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Returns a stable function identity that always invokes the latest callback.
 * Lets us pass a loader to useEffect deps without re-running on every render.
 */
export function useCallbackRef<A extends unknown[], R>(
  fn: (...args: A) => R,
): (...args: A) => R {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  return useCallback((...args: A) => ref.current(...args), []);
}
