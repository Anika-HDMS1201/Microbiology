import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export type ReadingDepth = 'simple' | 'deep';

interface AppContextValue {
  depth: ReadingDepth;
  setDepth: (depth: ReadingDepth) => void;
  toggleDepth: () => void;
  selectedOrganismId: string | null;
  openOrganism: (id: string) => void;
  closeOrganism: () => void;
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  toggleAi: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [depth, setDepth] = useState<ReadingDepth>('simple');
  const [selectedOrganismId, setSelectedOrganismId] = useState<string | null>(null);
  const [aiOpen, setAiOpen] = useState(false);

  const toggleDepth = useCallback(() => {
    setDepth((prev) => (prev === 'simple' ? 'deep' : 'simple'));
  }, []);

  const openOrganism = useCallback((id: string) => {
    setSelectedOrganismId(id);
  }, []);

  const closeOrganism = useCallback(() => {
    setSelectedOrganismId(null);
  }, []);

  const toggleAi = useCallback(() => {
    setAiOpen((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      depth,
      setDepth,
      toggleDepth,
      selectedOrganismId,
      openOrganism,
      closeOrganism,
      aiOpen,
      setAiOpen,
      toggleAi,
    }),
    [depth, toggleDepth, selectedOrganismId, openOrganism, closeOrganism, aiOpen, toggleAi],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
