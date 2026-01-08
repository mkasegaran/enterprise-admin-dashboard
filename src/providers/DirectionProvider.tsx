"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Direction = "rtl" | "ltr";

interface DirectionContextType {
  direction: Direction;
  toggleDirection: () => void;
  setDirection: (dir: Direction) => void;
}

const DirectionContext = createContext<DirectionContextType | undefined>(
  undefined
);

export function DirectionProvider({ children }: { children: React.ReactNode }) {
  const [direction, setDirectionState] = useState<Direction>("rtl");

  useEffect(() => {
    const saved = localStorage.getItem("direction") as Direction | null;
    if (saved) {
      setDirectionState(saved);
      document.documentElement.dir = saved;
    }
  }, []);

  const setDirection = (dir: Direction) => {
    setDirectionState(dir);
    localStorage.setItem("direction", dir);
    document.documentElement.dir = dir;
  };

  const toggleDirection = () => {
    setDirection(direction === "rtl" ? "ltr" : "rtl");
  };

  return (
    <DirectionContext.Provider
      value={{ direction, toggleDirection, setDirection }}
    >
      {children}
    </DirectionContext.Provider>
  );
}

export function useDirection() {
  const ctx = useContext(DirectionContext);
  if (!ctx) {
    throw new Error("useDirection must be used within DirectionProvider");
  }
  return ctx;
}
