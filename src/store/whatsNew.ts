import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface WhatsNewState {
  /** The version that was running the last time the app was opened (null: never recorded). */
  lastSeen: string | null;
  setLastSeen(v: string): void;
}

const safeStorage = createJSONStorage(() => {
  try {
    return window.localStorage;
  } catch {
    return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  }
});

export const useWhatsNew = create<WhatsNewState>()(
  persist(
    (set) => ({
      lastSeen: null,
      setLastSeen: (lastSeen) => set({ lastSeen }),
    }),
    { name: "whats-new", storage: safeStorage },
  ),
);
