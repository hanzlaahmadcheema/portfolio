"use client";

import React, { createContext, useContext, useState } from "react";
import dynamic from "next/dynamic";

const LazyTerminalModal = dynamic(
  () => import("@/components/terminal-modal").then((mod) => mod.TerminalModal),
  { ssr: false }
);

interface TerminalContextValue {
  openTerminal: () => void;
}

const TerminalContext = createContext<TerminalContextValue | null>(null);

/**
 * Provides lazy-loaded interactive terminal state across Server Component routes.
 */
export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <TerminalContext.Provider value={{ openTerminal: () => setTerminalOpen(true) }}>
      {children}
      {terminalOpen && (
        <LazyTerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      )}
    </TerminalContext.Provider>
  );
}

/**
 * Returns the optional terminal opener handler when wrapped in TerminalProvider.
 */
export function useOptionalTerminal() {
  return useContext(TerminalContext);
}
