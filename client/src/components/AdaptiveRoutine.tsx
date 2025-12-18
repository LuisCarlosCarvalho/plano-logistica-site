import { useScenario } from '@/contexts/ScenarioContext';

export default function AdaptiveRoutine() {
  const { selectedScenario } = useScenario();

  const defaultRoutine = [
    { time: 'Diário (Manhã)', focus: 'Planejamento e Alinhamento', activities: ['Daily com líderes (10 min)', 'Análise de Indicadores (30 min)', 'Gemba Walk (15 min)'] },
    { time: 'Diário (Tarde)', focus: 'Acompanhamento e Melhoria', activities: ['Resolver 1 problema (30 min)', 'Delegação/Desenvolvimento (45 min)', 'Planejamento do dia seguinte (15 min)'] },
    { time: 'Semanal', focus: 'Performance e Tática', activities: ['Reunião de Performance (45 min)', 'Auditoria de Processo (60 min)', 'Feedback Estruturado (30 min)'] },
    { time: 'Mensal', focus: 'Estratégia e Resultados', activities: ['Fechamento Mensal (60 min)', 'Revisão do Plano 30-60-90 (90 min)'] },
  ];

  const routineData = selectedScenario ? [
    {
      time: 'Diário (Manhã)',
      focus: 'Planejamento e Alinhamento',
      activities: selectedScenario.rotineAdjustments.morning,
    },
    {
      time: 'Diário (Tarde)',
      focus: 'Acompanhamento e Melhoria',
      activities: selectedScenario.rotineAdjustments.afternoon,
    },
    {
      time: 'Semanal',
      focus: 'Performance e Tática',
      activities: ['Reunião de Performance (45 min)', 'Auditoria de Processo (60 min)', 'Feedback Estruturado (30 min)'],
    },
    {
      time: 'Mensal',
      focus: 'Estratégia e Resultados',
      activities: ['Fechamento Mensal (60 min)', 'Revisão do Plano 30-60-90 (90 min)'],
    },
  ] : defaultRoutine;

  return (
    <div className="space-y-4">
      {selectedScenario && (
        <div className="p-4 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700">
          <p className="text-blue-900 dark:text-blue-200 font-medium">
            📌 Rotina adaptada para: <strong>{selectedScenario.name}</strong>
          </p>
        </div>
      )}
      {routineData.map((item, idx) => (
        <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-lg">{item.time}</h4>
              <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">{item.focus}</p>
            </div>
          </div>
          <ul className="space-y-2">
            {item.activities.map((activity, i) => (
              <li key={i} className="text-slate-600 dark:text-slate-300 text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                {activity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
