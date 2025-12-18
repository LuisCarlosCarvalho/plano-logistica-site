import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const sections = [
  { id: 'inicio', label: 'Início', icon: '🎯' },
  { id: 'cenario', label: 'Cenário Base', icon: '📊' },
  { id: 'rotina', label: 'Rotina Ideal', icon: '⏰' },
  { id: 'desperdicio', label: 'Desperdícios', icon: '⚠️' },
  { id: 'plano-90', label: 'Plano 30-60-90', icon: '📈' },
  { id: 'delegacao', label: 'Delegação', icon: '👥' },
  { id: 'lideranca', label: 'Liderança', icon: '🎓' },
  { id: 'ritos', label: 'Ritos de Gestão', icon: '📋' },
  { id: 'kpis', label: 'KPIs', icon: '📉' },
  { id: 'tecnologia', label: 'Tecnologia', icon: '💻' },
  { id: 'templates', label: 'Templates', icon: '📄' },
  { id: 'primeiros-7', label: 'Primeiros 7 Dias', icon: '🚀' },
  { id: 'conclusao', label: 'Conclusão', icon: '✅' },
];

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">L</div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Plano de Excelência</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Logística Operacional</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed lg:relative w-64 h-[calc(100vh-64px)] bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 overflow-y-auto transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <nav className="p-4 space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700 transition text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium text-sm"
              >
                <span className="mr-2">{section.icon}</span>
                {section.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="container py-12 max-w-4xl">
            {/* Seção Início */}
            <section id="inicio" className="mb-16">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-4xl font-bold mb-4">Plano de Ação para Excelência Operacional em Logística</h2>
                <p className="text-blue-100 text-lg mb-6">Um guia completo para transformar sua operação logística em um sistema previsível, eficiente e autônomo.</p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-500 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl font-bold">90</div>
                    <div className="text-sm text-blue-100">Dias para transformação</div>
                  </div>
                  <div className="bg-blue-500 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl font-bold">6</div>
                    <div className="text-sm text-blue-100">KPIs essenciais</div>
                  </div>
                  <div className="bg-blue-500 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl font-bold">∞</div>
                    <div className="text-sm text-blue-100">Potencial de melhoria</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Seção Cenário Base */}
            <section id="cenario" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Cenário Base (Contexto Assumido)</h2>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-8 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-600 dark:text-slate-300 mb-6">Para entregar um plano prático e acionável, assumi o seguinte cenário para sua operação:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tipo de Operação</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Armazém de Distribuição B2B/B2C</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Volume</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">~300 pedidos/dia, ~1.500 SKUs</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Time</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">20 pessoas (1 supervisor, 2 líderes, 17 operadores)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Maturidade</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Média/Baixa - dependente de supervisão</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Processos Críticos</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Separação, Expedição, Inventário</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Meta 90 dias</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Erros &lt;0,5%, OTD &gt;98%, Acuracidade &gt;99%</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Seção Rotina Ideal */}
            <section id="rotina" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Rotina Ideal do Líder de Logística</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Seu objetivo é sair do modo "bombeiro" e se tornar um gestor estratégico. Esta rotina é a base para isso.</p>
              <div className="space-y-4">
                {[
                  { time: 'Diário (Manhã)', focus: 'Planejamento e Alinhamento', activities: ['Daily com líderes (10 min)', 'Análise de Indicadores (30 min)', 'Gemba Walk (15 min)'] },
                  { time: 'Diário (Tarde)', focus: 'Acompanhamento e Melhoria', activities: ['Resolver 1 problema (30 min)', 'Delegação/Desenvolvimento (45 min)', 'Planejamento do dia seguinte (15 min)'] },
                  { time: 'Semanal', focus: 'Performance e Tática', activities: ['Reunião de Performance (45 min)', 'Auditoria de Processo (60 min)', 'Feedback Estruturado (30 min)'] },
                  { time: 'Mensal', focus: 'Estratégia e Resultados', activities: ['Fechamento Mensal (60 min)', 'Revisão do Plano 30-60-90 (90 min)'] },
                ].map((item, idx) => (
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
            </section>

            {/* Seção Desperdícios */}
            <section id="desperdicio" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Os 10 Maiores Desperdícios/Gargalos</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Estes são os "ralos" por onde a eficiência da sua operação está escoando.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { num: 1, title: 'Excesso de Movimentação', signal: 'Operadores andando longas distâncias' },
                  { num: 2, title: 'Espera', signal: 'Pessoal parado aguardando recursos' },
                  { num: 3, title: 'Erros e Retrabalho', signal: 'Pedidos separados errados' },
                  { num: 4, title: 'Superprodução', signal: 'Separar pedidos antes da hora' },
                  { num: 5, title: 'Excesso de Processamento', signal: 'Múltiplas conferências manuais' },
                  { num: 6, title: 'Excesso de Estoque', signal: 'SKUs com baixo giro' },
                  { num: 7, title: 'Transporte Ineficiente', signal: 'Baixa ocupação de veículos' },
                  { num: 8, title: 'Conhecimento Centralizado', signal: 'Dependência de uma pessoa' },
                  { num: 9, title: 'Falta de Padrão', signal: 'Variabilidade na execução' },
                  { num: 10, title: 'Falha na Comunicação', signal: 'Informação perdida ou atrasada' },
                ].map((item) => (
                  <div key={item.num} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{item.num}</div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                        <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">{item.signal}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Plano 30-60-90 */}
            <section id="plano-90" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Plano 30-60-90 Dias</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Foco em fundações e tração com ações de alto impacto e baixo esforço.</p>
              <div className="space-y-4">
                {[
                  { period: 'Primeiros 30 Dias', focus: 'Estabilização e Visibilidade', actions: ['Implementar Daily Huddle', 'Criar SOP do Processo Crítico', 'Definir 3 KPIs Essenciais', 'Mapear Curva ABC'], gains: 'Visibilidade dos problemas, alinhamento diário, redução de variabilidade' },
                  { period: '31 a 60 Dias', focus: 'Otimização e Delegação', actions: ['Reorganizar Layout do Armazém', 'Reunião Semanal de Performance', 'Iniciar Delegação Segura', 'Treinar time no SOP'], gains: 'Redução de movimentação, cadência de melhoria, desenvolvimento de liderança' },
                  { period: '61 a 90 Dias', focus: 'Consolidação e Autonomia', actions: ['Inventário Rotativo', 'Desenvolver 2º Líder', 'Fechamento Mensal', 'Checklist de Turno'], gains: 'Acuracidade >99%, supervisor estratégico, time com visão de resultados' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.period}</h4>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">{item.focus}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">Ações Chave:</h5>
                        <ul className="space-y-1">
                          {item.actions.map((action, i) => (
                            <li key={i} className="text-slate-600 dark:text-slate-300 text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg p-4 border-l-4 border-green-500">
                        <h5 className="font-semibold text-green-900 dark:text-green-300 mb-2 text-sm">Ganhos Esperados:</h5>
                        <p className="text-green-800 dark:text-green-200 text-sm">{item.gains}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Delegação */}
            <section id="delegacao" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Matriz de Delegação</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Construindo autonomia com controle. Comece com o mais simples e seguro.</p>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 mb-6">
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">O que delegar primeiro (Alto Impacto / Baixa Complexidade):</h4>
                <ul className="space-y-3">
                  {[
                    'Contagem Cíclica Diária - Tarefa repetitiva, fácil de padronizar e auditar',
                    'Checklist de 5S da área - Responsabiliza o time pela organização',
                    'Preenchimento do Diário de Bordo - Registro de ocorrências e volumes',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                      <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">✓</span>
                      <span className="text-slate-700 dark:text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">Critérios de "Delegação Segura":</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { icon: '📋', label: 'Padrão Claro (SOP)', desc: 'Tarefa documentada com passo a passo' },
                    { icon: '🎓', label: 'Treinamento', desc: 'Pessoa treinada e supervisionada' },
                    { icon: '✅', label: 'Evidência', desc: 'Como você saberá que foi feito?' },
                    { icon: '📊', label: 'KPI', desc: 'Indicador que mede o sucesso' },
                    { icon: '🔍', label: 'Auditoria', desc: 'Como checar em 5 minutos?' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h5 className="font-semibold text-slate-900 dark:text-white text-sm">{item.label}</h5>
                        <p className="text-slate-600 dark:text-slate-300 text-xs mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Seção Liderança */}
            <section id="lideranca" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Sistema de Liderança e Confiança</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Confiança não é um sentimento, é um sistema baseado em clareza, consistência e responsabilidade.</p>
              <div className="space-y-4">
                {[
                  { rito: '1-on-1', freq: 'Quinzenal (30 min)', foco: 'Conexão pessoal, desafios, vitórias, feedback' },
                  { rito: 'Feedback', freq: 'Contínuo/Semanal', foco: 'Modelo SCI: Situação, Comportamento, Impacto' },
                  { rito: 'Reconhecimento', freq: 'Diário/Semanal', foco: 'Específico e público, reforça comportamentos' },
                  { rito: 'Cobrança', freq: 'Quando necessário', foco: 'Foco no processo, não na culpa' },
                ].map((item, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-slate-900 dark:text-white">{item.rito}</h4>
                      <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">{item.freq}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">{item.foco}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Ritos */}
            <section id="ritos" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Ritos de Gestão (Cadência)</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">O coração da melhoria contínua. Criam o ritmo que mantém o time alinhado.</p>
              <div className="space-y-4">
                {[
                  { rito: 'Daily (10 min)', items: ['Resultados de Ontem', 'Plano para Hoje', 'Impedimentos'] },
                  { rito: 'Semanal (45 min)', items: ['Revisão dos KPIs', 'Análise da Causa Raiz', 'Plano de Ação'] },
                  { rito: 'Mensal (60 min)', items: ['Resultados do Mês', 'Lições Aprendidas', 'Reconhecimento e Prioridades'] },
                ].map((item, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-4">{item.rito}</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {item.items.map((subitem, j) => (
                        <li key={j} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 text-center">
                          <p className="text-slate-700 dark:text-slate-200 font-medium text-sm">{subitem}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção KPIs */}
            <section id="kpis" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">KPIs Essenciais</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">O que não se mede, não se gerencia. Comece com poucos e bons indicadores.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { num: 1, name: 'Acuracidade de Inventário', meta: '> 99,5%', freq: 'Diária' },
                  { num: 2, name: 'Erros de Separação', meta: '< 0,5%', freq: 'Diária' },
                  { num: 3, name: 'On-Time Dispatch', meta: '> 98%', freq: 'Diária' },
                  { num: 4, name: 'Produtividade', meta: '+10% em 90d', freq: 'Diária' },
                  { num: 5, name: 'Custo por Pedido', meta: '-5% em 90d', freq: 'Mensal' },
                  { num: 6, name: 'OTIF (Externo)', meta: '> 95%', freq: 'Semanal' },
                ].map((kpi) => (
                  <div key={kpi.num} className="bg-white dark:bg-slate-800 rounded-lg p-5 border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-bold">{kpi.num}</div>
                      <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded">{kpi.freq}</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{kpi.name}</h4>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{kpi.meta}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Tecnologia */}
            <section id="tecnologia" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Roadmap de Tecnologia</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Evolução gradual, resolvendo problemas reais em cada etapa.</p>
              <div className="space-y-4">
                {[
                  { nivel: 'Nível 1 (0-6 meses)', foco: 'Padronização e Visibilidade Básica', techs: ['Google Forms / Microsoft Forms', 'Etiquetas com Código de Barras/QR', 'Google Sheets/Excel'], custo: 'Baixo', tempo: '1-2 semanas' },
                  { nivel: 'Nível 2 (6-18 meses)', foco: 'Controle e Eficiência de Processos', techs: ['WMS (Warehouse Management System)', 'Coletores de Dados (RF)', 'Integração WMS <> ERP'], custo: 'Médio/Alto', tempo: '3-6 meses' },
                  { nivel: 'Nível 3 (>18 meses)', foco: 'Inteligência e Otimização Avançada', techs: ['Ferramenta de BI (Power BI/Looker)', 'Roteirizador', 'Automações (RPA/Scripts)'], custo: 'Médio', tempo: 'Contínuo' },
                ].map((item, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.nivel}</h4>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">{item.foco}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h5 className="font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">Tecnologias:</h5>
                        <ul className="space-y-1">
                          {item.techs.map((tech, j) => (
                            <li key={j} className="text-slate-600 dark:text-slate-300 text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">Custo:</h5>
                        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{item.custo}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700 dark:text-slate-200 mb-2 text-sm">Implantação:</h5>
                        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{item.tempo}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Templates */}
            <section id="templates" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Templates Prontos para Uso</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Copie e cole para começar a padronização imediatamente.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Checklist de Abertura/Fechamento', desc: 'Via Google Forms com validações', icon: '✓' },
                  { title: 'Passagem de Turno (Handover)', desc: 'Quadro branco ou caderno dedicado', icon: '→' },
                  { title: 'SOP de Processo Crítico', desc: 'Estrutura padrão - Separação de Pedidos', icon: '📋' },
                  { title: 'Checklist de Delegação', desc: 'Com prazos, KPIs e evidências', icon: '👥' },
                ].map((item, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">{item.title}</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Primeiros 7 Dias */}
            <section id="primeiros-7" className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Primeiros 7 Dias: Plano de Ação Imediato</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">Isto é o que você vai fazer a partir de amanhã para colocar o plano em movimento.</p>
              <div className="space-y-3">
                {[
                  { dia: 'Dia 1 (Segunda)', acao1: 'Reúna os 2 líderes e apresente a Rotina Ideal', acao2: 'Crie o quadro branco para Daily Huddle' },
                  { dia: 'Dia 2 (Terça)', acao1: 'Execute a primeira Daily Huddle (10 min)', acao2: 'Comece a escrever o SOP de Separação' },
                  { dia: 'Dia 3 (Quarta)', acao1: 'Execute a Daily Huddle', acao2: 'Crie planilha para 3 KPIs principais' },
                  { dia: 'Dia 4 (Quinta)', acao1: 'Execute a Daily Huddle', acao2: 'Finalize SOP de Separação v1.0' },
                  { dia: 'Dia 5 (Sexta)', acao1: 'Execute a Daily Huddle', acao2: 'Primeira Reunião Semanal de Performance' },
                  { dia: 'Dia 6 (Sábado)', acao1: 'Descanse - consistência é mais importante', acao2: 'Confie no processo' },
                  { dia: 'Dia 7 (Domingo)', acao1: 'Revise seu plano para próxima semana', acao2: 'Defina prioridade de Delegação Segura' },
                ].map((item, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-3">{item.dia}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">{item.acao1}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">→</span>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">{item.acao2}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Seção Conclusão */}
            <section id="conclusao" className="mb-16">
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 text-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold mb-6">De Bombeiro a Arquiteto do Sistema</h2>
                <p className="text-slate-100 mb-6">Este plano foi desenhado para transformar sua rotina e sua operação logística em um sistema previsível, eficiente e autônomo. A mudança não acontece da noite para o dia, mas acontece com consistência.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-blue-300">Princípios Fundamentais:</h4>
                    <ul className="space-y-2">
                      {[
                        '✓ Visibilidade antes de otimização',
                        '✓ Padrão antes de delegação',
                        '✓ Cadência cria cultura',
                        '✓ Confiança é um sistema',
                        '✓ Tecnologia é uma alavanca',
                      ].map((item, i) => (
                        <li key={i} className="text-slate-200 text-sm">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-blue-300">Seu Papel como Líder:</h4>
                    <ul className="space-y-2">
                      {[
                        '→ De executor para facilitador',
                        '→ De bombeiro para prevencionista',
                        '→ De centralizador para multiplicador',
                      ].map((item, i) => (
                        <li key={i} className="text-slate-200 text-sm">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-500 bg-opacity-20 rounded-lg p-6 border border-blue-400 border-opacity-30">
                  <h4 className="font-bold text-lg mb-3">Próximos Passos:</h4>
                  <ol className="space-y-2 text-slate-100">
                    <li className="text-sm"><span className="font-bold">1.</span> Imprima ou salve este plano</li>
                    <li className="text-sm"><span className="font-bold">2.</span> Comece amanhã - não espere o momento perfeito</li>
                    <li className="text-sm"><span className="font-bold">3.</span> Ajuste conforme necessário</li>
                    <li className="text-sm"><span className="font-bold">4.</span> Compartilhe com seu time</li>
                  </ol>
                </div>

                <p className="text-center text-blue-300 font-bold text-lg mt-8">Você tem tudo o que precisa para começar. Agora é executar.</p>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700 text-center text-slate-600 dark:text-slate-400 text-sm">
              <p>Documento elaborado por <span className="font-semibold">Manus AI</span></p>
              <p className="mt-2">18 de dezembro de 2025</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
