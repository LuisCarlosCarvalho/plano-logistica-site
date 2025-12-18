import { useScenario } from '@/contexts/ScenarioContext';

export default function AdaptiveLosses() {
  const { selectedScenario } = useScenario();

  const defaultLosses = [
    'Paradas não programadas (máquinas, pessoas)',
    'Movimentações desnecessárias (layout inadequado)',
    'Retrabalho (erros de processo)',
    'Esperas (fila, conferência, autorização)',
    'Estoque excessivo (previsão imprecisa)',
    'Falta de sincronismo (departamentos)',
    'Falta de informação (dados desatualizados)',
    'Não conformidade (regulamentação, qualidade)',
    'Perda de produto (avaria, validade)',
    'Falta de delegação (gargalo em você)',
  ];

  const losses = selectedScenario?.desperdicesSpecific || defaultLosses;

  return (
    <div className="space-y-4">
      {selectedScenario && (
        <div className="p-4 bg-amber-50 dark:bg-amber-900 dark:bg-opacity-20 rounded-lg border border-amber-200 dark:border-amber-700">
          <p className="text-amber-900 dark:text-amber-200 font-medium">
            ⚠️ Desperdícios específicos para: <strong>{selectedScenario.name}</strong>
          </p>
        </div>
      )}
      <div className="space-y-3">
        {losses.map((loss, idx) => (
          <div
            key={idx}
            className="p-4 bg-white dark:bg-slate-800 rounded-lg border-l-4 border-red-500 flex items-start gap-3 hover:shadow-md transition"
          >
            <div className="text-2xl flex-shrink-0">🚫</div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Desperdício {idx + 1}</div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">{loss}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
