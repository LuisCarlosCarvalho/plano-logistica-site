import { useScenario } from '@/contexts/ScenarioContext';

export default function AdaptiveKPIs() {
  const { selectedScenario } = useScenario();

  const defaultKPIs = [
    { name: 'Acuracidade de Separação', formula: '(Pedidos Corretos / Total de Pedidos) × 100', frequency: 'Diária', meta: '>99.8%' },
    { name: 'On-Time Delivery (OTD)', formula: '(Entregas no Prazo / Total de Entregas) × 100', frequency: 'Diária', meta: '>98%' },
    { name: 'Tempo de Ciclo', formula: 'Tempo Total / Número de Pedidos', frequency: 'Diária', meta: '<4 horas' },
    { name: 'Produtividade', formula: 'Pedidos Processados / Horas Trabalhadas', frequency: 'Diária', meta: '>100 pedidos/hora' },
    { name: 'Taxa de Erro', formula: '(Erros / Total de Operações) × 100', frequency: 'Diária', meta: '<0.5%' },
    { name: 'Custo por Pedido', formula: 'Custo Total / Número de Pedidos', frequency: 'Semanal', meta: 'Reduzir 10%' },
  ];

  const kpis = selectedScenario?.keyKPIs.map((kpi, idx) => ({
    name: kpi.split('(')[0].trim(),
    formula: kpi,
    frequency: 'Diária',
    meta: 'Acompanhar',
  })) || defaultKPIs;

  return (
    <div className="space-y-6">
      {selectedScenario && (
        <div className="p-4 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg border border-green-200 dark:border-green-700">
          <p className="text-green-900 dark:text-green-200 font-medium">
            📊 KPIs essenciais para: <strong>{selectedScenario.name}</strong>
          </p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-3">
              <h4 className="font-bold text-slate-900 dark:text-white text-lg">{kpi.name}</h4>
              <div className="text-2xl">📈</div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Fórmula</p>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{kpi.formula}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Frequência</p>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{kpi.frequency}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Meta</p>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">{kpi.meta}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
