import { useSyncExternalStore } from "react";

const subscribeFinePointer = (callback: () => void): (() => void) => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getFinePointerSnapshot = (): boolean => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
};

const getServerSnapshot = (): boolean => false;

/**
 * Returns true only on desktop devices with a fine mouse/trackpad pointer,
 * ensuring pointer-driven 3D tilt effects are automatically bypassed on mobile/touch.
 */
export const useIsFinePointer = (): boolean =>
  useSyncExternalStore(subscribeFinePointer, getFinePointerSnapshot, getServerSnapshot);
