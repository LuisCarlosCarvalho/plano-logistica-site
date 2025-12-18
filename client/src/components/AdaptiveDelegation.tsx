import { useScenario } from '@/contexts/ScenarioContext';

export default function AdaptiveDelegation() {
  const { selectedScenario } = useScenario();

  const defaultDelegation = [
    { role: 'Líder de Turno 1', responsibilities: ['Separação', 'Conferência', 'Qualidade'], kpis: ['Acuracidade >99.8%', 'OTD >98%'], frequency: 'Diária' },
    { role: 'Líder de Turno 2', responsibilities: ['Recebimento', 'Armazenagem', 'Inventário'], kpis: ['Tempo de Ciclo <2h', 'Acuracidade >99.5%'], frequency: 'Diária' },
    { role: 'Operador Sênior', responsibilities: ['Treinamento', 'Auditoria', '5S'], kpis: ['Conformidade >95%', 'Eficiência +10%'], frequency: 'Semanal' },
  ];

  const delegationItems = selectedScenario?.delegationFocus.map((focus, idx) => ({
    role: `Responsável ${idx + 1}`,
    responsibilities: [focus],
    kpis: ['Acompanhar performance', 'Feedback semanal'],
    frequency: 'Diária',
  })) || defaultDelegation;

  return (
    <div className="space-y-6">
      {selectedScenario && (
        <div className="p-4 bg-purple-50 dark:bg-purple-900 dark:bg-opacity-20 rounded-lg border border-purple-200 dark:border-purple-700">
          <p className="text-purple-900 dark:text-purple-200 font-medium">
            👥 Foco de delegação para: <strong>{selectedScenario.name}</strong>
          </p>
        </div>
      )}
      <div className="space-y-4">
        {delegationItems.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-lg">{item.role}</h4>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 dark:bg-opacity-30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                {item.frequency}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Responsabilidades</p>
                <div className="flex flex-wrap gap-2">
                  {item.responsibilities.map((resp, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 dark:bg-opacity-30 text-blue-700 dark:text-blue-300 rounded-lg text-sm">
                      {resp}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">KPIs de Acompanhamento</p>
                <ul className="space-y-1">
                  {item.kpis.map((kpi, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {kpi}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
