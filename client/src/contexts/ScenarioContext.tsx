import { createContext, useContext, useState, ReactNode } from 'react';
import { ScenarioContext as ScenarioContextType, scenarios } from '@/lib/scenarios';

interface ScenarioContextValue {
  selectedScenario: ScenarioContextType | null;
  setSelectedScenario: (scenario: ScenarioContextType | null) => void;
}

const ScenarioContext = createContext<ScenarioContextValue | undefined>(undefined);

export function ScenarioProvider({ children }: { children: ReactNode }) {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioContextType | null>(null);

  return (
    <ScenarioContext.Provider value={{ selectedScenario, setSelectedScenario }}>
      {children}
    </ScenarioContext.Provider>
  );
}

export function useScenario() {
  const context = useContext(ScenarioContext);
  if (context === undefined) {
    throw new Error('useScenario must be used within ScenarioProvider');
  }
  return context;
}
