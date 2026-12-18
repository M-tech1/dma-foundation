"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Audience } from "@/lib/rehab.content";

/** Shares the hero's "I'm looking for help for" choice with the call-back form further down the page. */
const AudienceContext = createContext<{ audience: Audience; setAudience: (a: Audience) => void } | null>(null);

export function AudienceProvider({ children }: { children: ReactNode }) {
  const [audience, setAudience] = useState<Audience>("self");
  return <AudienceContext.Provider value={{ audience, setAudience }}>{children}</AudienceContext.Provider>;
}

export function useAudience() {
  const ctx = useContext(AudienceContext);
  if (!ctx) throw new Error("useAudience must be used inside <AudienceProvider>");
  return ctx;
}
