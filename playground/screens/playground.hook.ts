import { useSyncExternalStore } from "react";

export const usePlaygroundTab = () => {
  return useSyncExternalStore(subscribe, read);
};

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);

  return () => window.removeEventListener("hashchange", notify);
};

const read = () => {
  return window.location.hash.slice(1) || "accordion";
};
