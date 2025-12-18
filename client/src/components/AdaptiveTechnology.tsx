import { useScenario } from '@/contexts/ScenarioContext';

export default function AdaptiveTechnology() {
  const { selectedScenario } = useScenario();

  const defaultTechnology = [
    { phase: 'Fase 1 (Mês 1)', timeline: '0-30 dias', items: ['Planilhas Excel com macros', 'Coletor RF básico', 'Código de barras'] },
    { phase: 'Fase 2 (Mês 2-3)', timeline: '30-90 dias', items: ['WMS básico', 'Dashboard de KPIs', 'Integração com ERP'] },
    { phase: 'Fase 3 (Mês 4-6)', timeline: '90-180 dias', items: ['Picking por voz/luz', 'Rastreamento em tempo real', 'Mobile app'] },
    { phase: 'Fase 4 (Mês 7+)', timeline: '180+ dias', items: ['Automação parcial', 'IA para previsão', 'Integração omnichannel'] },
  ];

  const technologyPhases = selectedScenario?.technologyRoadmap.map((tech, idx) => ({
    phase: `Tecnologia ${idx + 1}`,
    timeline: 'Conforme prioridade',
    items: [tech],
  })) || defaultTechnology;

  return (
    <div className="space-y-6">
      {selectedScenario && (
        <div className="p-4 bg-cyan-50 dark:bg-cyan-900 dark:bg-opacity-20 rounded-lg border border-cyan-200 dark:border-cyan-700">
          <p className="text-cyan-900 dark:text-cyan-200 font-medium">
            💻 Roadmap de tecnologia para: <strong>{selectedScenario.name}</strong>
          </p>
        </div>
      )}
      <div className="space-y-4">
        {technologyPhases.map((phase, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-lg">{phase.phase}</h4>
              <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900 dark:bg-opacity-30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium">
                {phase.timeline}
              </span>
            </div>

            <div className="space-y-3">
              {phase.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <span className="text-lg flex-shrink-0">⚙️</span>
                  <p className="text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900 dark:from-opacity-20 dark:to-blue-900 dark:to-opacity-20 rounded-lg border border-cyan-200 dark:border-cyan-700">
        <h4 className="font-bold text-slate-900 dark:text-white mb-3">💡 Dica de Implementação</h4>
        <p className="text-slate-700 dark:text-slate-300 text-sm">
          Comece com o básico (planilhas + coletor RF) e evolua gradualmente. Tecnologia sem processo é desperdício. Implemente uma fase por vez, valide resultados e então evolua.
        </p>
      </div>
    </div>
  );
}
