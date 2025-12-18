import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scenarios, getAllCategories, getScenariosByCategory, ScenarioContext } from '@/lib/scenarios';

interface ScenarioSelectorProps {
  onSelect: (scenario: ScenarioContext | null) => void;
  selectedScenario?: ScenarioContext | null;
}

export default function ScenarioSelector({ onSelect, selectedScenario }: ScenarioSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const categories = getAllCategories();

  const categoryLabels: Record<string, string> = {
    environment: 'Ambientes de Operação',
    flow: 'Tipos de Fluxo',
    strategy: 'Estratégias de Atendimento',
    network: 'Rede e Distribuição',
    product: 'Características do Produto',
  };

  const handleSelectScenario = (scenario: ScenarioContext) => {
    onSelect(scenario);
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      {/* Botão de Abertura */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full p-4 rounded-lg border-2 transition text-left ${
          selectedScenario
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20'
            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:border-blue-400'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">Cenário Selecionado</div>
            <div className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-1">
              <span>{selectedScenario?.icon}</span>
              {selectedScenario?.name || 'Selecione um cenário'}
            </div>
            {selectedScenario && (
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{selectedScenario.description}</div>
            )}
          </div>
          <ChevronRight
            size={24}
            className={`text-slate-600 dark:text-slate-400 transition ${isOpen ? 'rotate-90' : ''}`}
          />
        </div>
      </button>

      {/* Modal de Seleção */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-96 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Selecione seu Cenário Logístico</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Conteúdo */}
            <div className="p-6 space-y-6">
              {categories.map((category) => (
                <div key={category}>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                    {categoryLabels[category] || category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getScenariosByCategory(category).map((scenario) => (
                      <button
                        key={scenario.id}
                        onClick={() => handleSelectScenario(scenario)}
                        className={`p-4 rounded-lg border-2 transition text-left ${
                          selectedScenario?.id === scenario.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400'
                        }`}
                      >
                        <div className="text-3xl mb-2">{scenario.icon}</div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{scenario.name}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{scenario.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 p-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setIsOpen(false)} disabled={!selectedScenario}>
                Confirmar Seleção
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
