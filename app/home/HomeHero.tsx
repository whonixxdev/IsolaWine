"use client";

import { useSyncExternalStore } from "react";
import HomeHeroDesktop from "./HomeHeroDesktop";
import HomeHeroMobile from "./HomeHeroMobile";

const DESKTOP_QUERY = "(min-width: 1024px)";

const subscribe = (callback: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const getSnapshot = (): boolean | null =>
  window.matchMedia(DESKTOP_QUERY).matches;

const getServerSnapshot = (): boolean | null => null;

export default function HomeHero() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (isDesktop === null) {
    return (
      <div
        aria-hidden="true"
        className="h-svh w-full bg-[#1E2A21] lg:h-[200svh] lg:bg-[#F4F1EA]"
      />
    );
  }

  return isDesktop ? <HomeHeroDesktop /> : <HomeHeroMobile />;
}