"use client";

import { useState, useEffect } from "react";

/**
 * Custom hook for responsive design — listens to a CSS media query.
 * @param query - CSS media query string, e.g. "(min-width: 768px)"
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    
    // Set match state asynchronously to satisfy ESLint rules and prevent synchronous cascading updates
    const timer = setTimeout(() => {
      setMatches(media.matches);
    }, 0);

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    media.addEventListener("change", listener);
    return () => {
      clearTimeout(timer);
      media.removeEventListener("change", listener);
    };
  }, [query]);

  return matches;
}
