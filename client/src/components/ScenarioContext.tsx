import { ScenarioContext } from '@/lib/scenarios';

interface ScenarioContextDisplayProps {
  scenario: ScenarioContext;
}

export default function ScenarioContextDisplay({ scenario }: ScenarioContextDisplayProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`bg-gradient-to-r ${scenario.color} rounded-lg p-6 text-white`}>
        <div className="flex items-center gap-4">
          <div className="text-5xl">{scenario.icon}</div>
          <div>
            <h2 className="text-3xl font-bold">{scenario.name}</h2>
            <p className="text-white/90 mt-1">{scenario.description}</p>
          </div>
        </div>
      </div>

      {/* Volume de Operação */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Volume de Operação</h3>
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{scenario.operationVolume}</div>
      </div>

      {/* Processos Críticos */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Processos Críticos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.criticalProcesses.map((process, idx) => (
            <div
              key={idx}
              className="p-3 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                <span className="font-medium text-slate-900 dark:text-white">{process}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Principais Desafios */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Principais Desafios</h3>
        <div className="space-y-2">
          {scenario.mainChallenges.map((challenge, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900 dark:bg-opacity-20 rounded-lg">
              <div className="text-lg">⚠️</div>
              <span className="text-slate-900 dark:text-white">{challenge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs Essenciais */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">KPIs Essenciais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.keyKPIs.map((kpi, idx) => (
            <div
              key={idx}
              className="p-3 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg border border-green-200 dark:border-green-700"
            >
              <div className="flex items-center gap-2">
                <div className="text-lg">📊</div>
                <span className="font-medium text-slate-900 dark:text-white">{kpi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rotina Ideal Adaptada */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Rotina Ideal Adaptada</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Manhã */}
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border border-yellow-200 dark:border-yellow-700">
            <h4 className="font-bold text-yellow-900 dark:text-yellow-200 mb-3 flex items-center gap-2">
              <span>🌅</span> Manhã
            </h4>
            <ul className="space-y-2">
              {scenario.rotineAdjustments.morning.map((item, idx) => (
                <li key={idx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400 font-bold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tarde */}
          <div className="p-4 bg-orange-50 dark:bg-orange-900 dark:bg-opacity-20 rounded-lg border border-orange-200 dark:border-orange-700">
            <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-3 flex items-center gap-2">
              <span>☀️</span> Tarde
            </h4>
            <ul className="space-y-2">
              {scenario.rotineAdjustments.afternoon.map((item, idx) => (
                <li key={idx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Noite */}
          <div className="p-4 bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-20 rounded-lg border border-indigo-200 dark:border-indigo-700">
            <h4 className="font-bold text-indigo-900 dark:text-indigo-200 mb-3 flex items-center gap-2">
              <span>🌙</span> Noite
            </h4>
            <ul className="space-y-2">
              {scenario.rotineAdjustments.evening.map((item, idx) => (
                <li key={idx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Desperdícios Específicos */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">10 Maiores Desperdícios (Adaptados)</h3>
        <div className="space-y-2">
          {scenario.desperdicesSpecific.map((desperdicio, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-lg">
              <div className="text-lg">🚫</div>
              <span className="text-slate-900 dark:text-white">{desperdicio}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Foco de Delegação */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Foco de Delegação Segura</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.delegationFocus.map((item, idx) => (
            <div
              key={idx}
              className="p-3 bg-purple-50 dark:bg-purple-900 dark:bg-opacity-20 rounded-lg border border-purple-200 dark:border-purple-700"
            >
              <div className="flex items-center gap-2">
                <div className="text-lg">👥</div>
                <span className="font-medium text-slate-900 dark:text-white">{item}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap de Tecnologia */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Roadmap de Tecnologia</h3>
        <div className="space-y-2">
          {scenario.technologyRoadmap.map((tech, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-cyan-50 dark:bg-cyan-900 dark:bg-opacity-20 rounded-lg">
              <div className="text-lg">💻</div>
              <span className="text-slate-900 dark:text-white">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SOPs Prioritários */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">SOPs Prioritários</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scenario.sopPriority.map((sop, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600"
            >
              <div className="flex items-center gap-2">
                <div className="text-lg">📋</div>
                <span className="font-medium text-slate-900 dark:text-white">{sop}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
