export interface ScenarioContext {
  id: string;
  name: string;
  description: string;
  category: 'environment' | 'flow' | 'strategy' | 'network' | 'product';
  icon: string;
  operationVolume: string;
  criticalProcesses: string[];
  mainChallenges: string[];
  keyKPIs: string[];
  rotineAdjustments: {
    morning: string[];
    afternoon: string[];
    evening: string[];
  };
  desperdicesSpecific: string[];
  delegationFocus: string[];
  technologyRoadmap: string[];
  sopPriority: string[];
  color: string;
}

export const scenarios: ScenarioContext[] = [
  // AMBIENTES DE OPERAÇÃO
  {
    id: 'industria-inbound',
    name: 'Indústria (Inbound + Produção)',
    description: 'Abastecimento de linha, MRP, Kanban, milk run, gestão de materiais e estoque.',
    category: 'environment',
    icon: '🏭',
    operationVolume: '~500-2000 movimentações/dia',
    criticalProcesses: ['Recebimento de MP', 'Armazenagem', 'Separação por Kanban', 'Abastecimento de Linha', 'Controle de Estoque'],
    mainChallenges: ['Sincronismo com produção', 'Minimizar paradas de linha', 'Gestão de variabilidade de demanda', 'Controle de qualidade na entrada'],
    keyKPIs: ['Taxa de Abastecimento (>99%)', 'Tempo de Ciclo de Picking', 'Acuracidade de Estoque (>99.5%)', 'Custo por Movimentação'],
    rotineAdjustments: {
      morning: ['Reunião de alinhamento com produção', 'Validação de plano de produção', 'Preparação de kits Kanban', 'Verificação de estoque crítico'],
      afternoon: ['Reabastecimento de linha', 'Recebimento de matérias-primas', 'Contagem cíclica de itens críticos', 'Ajustes de estoque'],
      evening: ['Preparação para turno noturno', 'Consolidação de dados de movimentação', 'Planejamento do dia seguinte', 'Limpeza e organização'],
    },
    desperdicesSpecific: [
      'Paradas de linha por falta de material',
      'Movimentações desnecessárias por desorganização',
      'Reprocessamento por erro na separação',
      'Estoque em excesso de itens lentos',
      'Falta de sincronismo entre recebimento e armazenagem',
      'Espera por conferência de qualidade',
      'Retrabalho por não conformidade',
      'Conhecimento centralizado em uma pessoa',
      'Falta de padronização nos processos',
      'Comunicação falha entre turnos',
    ],
    delegationFocus: ['Separação Kanban', 'Contagem Cíclica', 'Inspeção de Qualidade na Entrada', 'Limpeza e 5S'],
    technologyRoadmap: ['WMS básico', 'Coletor de dados RF', 'Código de barras/QR', 'Dashboard de estoque em tempo real'],
    sopPriority: ['Recebimento de MP', 'Separação Kanban', 'Abastecimento de Linha', 'Contagem Cíclica'],
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'cd-distribuicao',
    name: 'Centro de Distribuição (CD)',
    description: 'Recebimento, armazenagem, endereçamento, separação, conferência, expedição, inventário.',
    category: 'environment',
    icon: '📦',
    operationVolume: '~1000-5000 movimentações/dia',
    criticalProcesses: ['Recebimento', 'Armazenagem', 'Endereçamento', 'Separação', 'Conferência', 'Expedição'],
    mainChallenges: ['Velocidade de processamento', 'Acuracidade de separação', 'Otimização de espaço', 'Gestão de picos de demanda'],
    keyKPIs: ['Acuracidade de Separação (>99.8%)', 'Tempo de Ciclo (horas)', 'Produtividade (pedidos/hora)', 'Custo por Pedido'],
    rotineAdjustments: {
      morning: ['Briefing de recebimento', 'Validação de espaço em armazém', 'Planejamento de separação', 'Alinhamento com expedição'],
      afternoon: ['Separação de pedidos', 'Conferência de expedição', 'Recebimento de devoluções', 'Contagem cíclica'],
      evening: ['Limpeza de áreas', 'Preparação para próximo dia', 'Relatórios de performance', 'Planejamento de estoque'],
    },
    desperdicesSpecific: [
'Erros na separação gerando retrabalho',
'Movimentações desnecessárias por layout inadequado',
'Espera por conferência',
'Estoque desorganizado',
'Falta de rastreabilidade de produtos',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Separação', 'Conferência', 'Recebimento', 'Contagem Cíclica', 'Endereçamento'],
    technologyRoadmap: ['WMS completo', 'Coletor RF com voz', 'Picking por luz', 'Conveyor automático'],
    sopPriority: ['Recebimento', 'Separação', 'Conferência', 'Expedição'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'varejo-atacado',
    name: 'Varejo e Atacado',
    description: 'Reposição de loja, ruptura, planograma, distribuição regional, sazonalidade.',
    category: 'environment',
    icon: '🛒',
    operationVolume: '~200-1000 movimentações/dia por loja',
    criticalProcesses: ['Reposição de Loja', 'Gestão de Ruptura', 'Planograma', 'Distribuição Regional', 'Gestão de Sazonalidade'],
    mainChallenges: ['Evitar ruptura de produtos', 'Gestão de sazonalidade', 'Sincronismo com campanhas', 'Controle de validade'],
    keyKPIs: ['Taxa de Disponibilidade (>98%)', 'Índice de Ruptura (<2%)', 'Tempo de Reposição', 'Giro de Estoque'],
    rotineAdjustments: {
      morning: ['Análise de ruptura do dia anterior', 'Planejamento de reposição', 'Alinhamento com vendas', 'Verificação de campanhas'],
      afternoon: ['Separação de pedidos de reposição', 'Conferência de qualidade', 'Expedição para lojas', 'Atualização de planograma'],
      evening: ['Análise de vendas do dia', 'Previsão de demanda', 'Planejamento de compras', 'Relatórios de performance'],
    },
    desperdicesSpecific: [
'Ruptura de produtos por falta de previsão',
'Excesso de estoque de itens sazonais',
'Reposição inadequada por falta de informação',
'Produtos vencidos em loja',
'Falta de sincronismo com campanhas de vendas',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Reposição de Loja', 'Gestão de Ruptura', 'Análise de Planograma', 'Controle de Validade'],
    technologyRoadmap: ['Sistema de previsão de demanda', 'App de reposição', 'Integração com PDV', 'Análise de vendas em tempo real'],
    sopPriority: ['Reposição de Loja', 'Gestão de Ruptura', 'Controle de Validade'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'ecommerce-omnichannel',
    name: 'E-commerce / Omnichannel',
    description: 'Alto volume de pedidos pequenos, picking rápido, last mile, logística reversa intensa.',
    category: 'environment',
    icon: '📱',
    operationVolume: '~2000-10000 pedidos/dia',
    criticalProcesses: ['Recebimento', 'Picking Rápido', 'Embalagem', 'Expedição', 'Logística Reversa', 'Gestão de Devoluções'],
    mainChallenges: ['Velocidade de processamento', 'Acuracidade em alto volume', 'Gestão de devoluções', 'Otimização de last mile'],
    keyKPIs: ['Tempo de Processamento (<2h)', 'Acuracidade (>99.9%)', 'Taxa de Devolução (<5%)', 'Custo por Pedido'],
    rotineAdjustments: {
      morning: ['Análise de volume de pedidos', 'Dimensionamento de equipe', 'Planejamento de picking', 'Alinhamento com transportadoras'],
      afternoon: ['Picking em massa', 'Embalagem e expedição', 'Processamento de devoluções', 'Atendimento a exceções'],
      evening: ['Consolidação de expedição', 'Análise de performance', 'Planejamento de logística reversa', 'Relatórios de SLA'],
    },
    desperdicesSpecific: [
'Erros na separação gerando devoluções',
'Embalagem inadequada causando avarias',
'Atraso na expedição',
'Processamento lento de devoluções',
'Falta de sincronismo com transportadoras',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Picking', 'Embalagem', 'Processamento de Devoluções', 'Atendimento a Exceções'],
    technologyRoadmap: ['WMS avançado', 'Picking por voz/luz', 'Integração com marketplace', 'Automação de embalagem', 'API de rastreamento'],
    sopPriority: ['Picking Rápido', 'Embalagem', 'Expedição', 'Processamento de Devoluções'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'transporte-frotas',
    name: 'Transporte e Frotas',
    description: 'Roteirização, carga/descarga, manutenção, consumo, disponibilidade, produtividade por rota.',
    category: 'environment',
    icon: '🚚',
    operationVolume: '~50-500 rotas/dia',
    criticalProcesses: ['Roteirização', 'Carga/Descarga', 'Manutenção', 'Rastreamento', 'Gestão de Combustível', 'Gestão de Motoristas'],
    mainChallenges: ['Otimizar rotas', 'Reduzir consumo de combustível', 'Garantir disponibilidade de frota', 'Segurança de carga'],
    keyKPIs: ['Km/Litro', 'Disponibilidade de Frota (>95%)', 'Pontualidade (>98%)', 'Custo por Km'],
    rotineAdjustments: {
      morning: ['Briefing com motoristas', 'Validação de rotas', 'Verificação de frota', 'Alinhamento com expedição'],
      afternoon: ['Monitoramento de rotas', 'Atendimento a ocorrências', 'Recebimento de cargas', 'Análise de performance'],
      evening: ['Consolidação de dados de rotas', 'Análise de consumo', 'Planejamento de manutenção', 'Relatórios de SLA'],
    },
    desperdicesSpecific: [
'Rotas ineficientes',
'Paradas não programadas',
'Consumo excessivo de combustível',
'Falta de manutenção preventiva',
'Atrasos por falta de sincronismo',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Roteirização', 'Monitoramento de Rotas', 'Gestão de Manutenção', 'Análise de Consumo'],
    technologyRoadmap: ['Sistema de roteirização', 'Rastreamento GPS', 'Telemetria de frota', 'App de motorista', 'Análise de combustível'],
    sopPriority: ['Roteirização', 'Carga/Descarga', 'Monitoramento de Rota'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 'saude-hospitalar',
    name: 'Saúde/Hospitalar',
    description: 'Rastreabilidade, validade, criticidade, temperatura, risco e compliance.',
    category: 'environment',
    icon: '🏥',
    operationVolume: '~500-2000 movimentações/dia',
    criticalProcesses: ['Recebimento', 'Armazenagem Controlada', 'Rastreabilidade', 'Controle de Validade', 'Distribuição Crítica', 'Gestão de Resíduos'],
    mainChallenges: ['Garantir rastreabilidade total', 'Controlar temperatura', 'Evitar medicamentos vencidos', 'Cumprir regulamentações'],
    keyKPIs: ['Rastreabilidade (100%)', 'Acuracidade de Estoque (>99.9%)', 'Conformidade Regulatória (100%)', 'Tempo de Entrega Crítica'],
    rotineAdjustments: {
      morning: ['Verificação de temperatura', 'Análise de validade', 'Planejamento de distribuição', 'Alinhamento com áreas clínicas'],
      afternoon: ['Distribuição de medicamentos', 'Controle de estoque crítico', 'Recebimento de fornecedores', 'Atualização de rastreabilidade'],
      evening: ['Verificação de temperatura', 'Relatórios de conformidade', 'Planejamento de compras', 'Análise de desvios'],
    },
    desperdicesSpecific: [
'Medicamentos vencidos',
'Falta de rastreabilidade',
'Desvio de temperatura',
'Falta de sincronismo com áreas clínicas',
'Não conformidade regulatória',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Controle de Validade', 'Rastreabilidade', 'Monitoramento de Temperatura', 'Distribuição Crítica'],
    technologyRoadmap: ['Sistema de rastreabilidade (RFID)', 'Monitoramento de temperatura', 'Integração com farmácia', 'Alertas de validade'],
    sopPriority: ['Recebimento', 'Controle de Validade', 'Distribuição Crítica', 'Gestão de Resíduos'],
    color: 'from-red-500 to-pink-500',
  },
  {
    id: 'agro',
    name: 'Agro (Safra e Armazenamento)',
    description: 'Safra, clima, armazenamento, escoamento, perecibilidade e sazonalidade.',
    category: 'environment',
    icon: '🌾',
    operationVolume: '~100-1000 toneladas/dia (sazonal)',
    criticalProcesses: ['Recebimento de Safra', 'Secagem/Processamento', 'Armazenagem', 'Controle de Umidade', 'Escoamento', 'Gestão de Sazonalidade'],
    mainChallenges: ['Sincronismo com safra', 'Controlar umidade e temperatura', 'Evitar perdas por clima', 'Escoamento rápido'],
    keyKPIs: ['Perda por Armazenagem (<2%)', 'Tempo de Escoamento', 'Umidade Controlada (>95%)', 'Custo de Armazenagem'],
    rotineAdjustments: {
      morning: ['Análise de clima', 'Verificação de silos', 'Planejamento de recebimento', 'Alinhamento com fornecedores'],
      afternoon: ['Recebimento de safra', 'Processamento/Secagem', 'Controle de umidade', 'Armazenagem'],
      evening: ['Análise de perdas', 'Planejamento de escoamento', 'Relatórios de qualidade', 'Previsão de demanda'],
    },
    desperdicesSpecific: [
'Perdas por umidade excessiva',
'Falta de sincronismo com safra',
'Escoamento lento',
'Falta de controle de temperatura',
'Infestação por falta de higiene',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Controle de Umidade', 'Monitoramento de Silos', 'Escoamento', 'Gestão de Qualidade'],
    technologyRoadmap: ['Sistema de monitoramento de silos', 'Controle de umidade automático', 'Previsão de demanda', 'Rastreabilidade de lote'],
    sopPriority: ['Recebimento de Safra', 'Controle de Umidade', 'Armazenagem', 'Escoamento'],
    color: 'from-green-600 to-lime-500',
  },

  // TIPOS DE FLUXO
  {
    id: 'fluxo-inbound',
    name: 'Inbound (Entrada)',
    description: 'Do fornecedor para a empresa: compras, recebimento, armazenagem.',
    category: 'flow',
    icon: '📥',
    operationVolume: '~200-1000 recebimentos/mês',
    criticalProcesses: ['Planejamento de Compras', 'Recebimento', 'Inspeção de Qualidade', 'Armazenagem', 'Controle de Estoque'],
    mainChallenges: ['Garantir qualidade na entrada', 'Sincronismo com produção', 'Minimizar estoque', 'Controlar custos'],
    keyKPIs: ['Taxa de Conformidade (>98%)', 'Tempo de Recebimento (<2h)', 'Acuracidade de Estoque (>99%)', 'Custo de Aquisição'],
    rotineAdjustments: {
      morning: ['Análise de programação de recebimento', 'Preparação de áreas', 'Alinhamento com fornecedores', 'Planejamento de inspeção'],
      afternoon: ['Recebimento de materiais', 'Inspeção de qualidade', 'Armazenagem', 'Atualização de estoque'],
      evening: ['Relatórios de recebimento', 'Análise de desvios', 'Planejamento de próximos recebimentos'],
    },
    desperdicesSpecific: [
'Materiais rejeitados por falta de inspeção',
'Atraso no recebimento',
'Armazenagem inadequada',
'Falta de sincronismo com produção',
'Estoque excessivo',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Inspeção de Qualidade', 'Armazenagem', 'Controle de Estoque', 'Recebimento'],
    technologyRoadmap: ['Sistema de compras', 'Coletor RF', 'Inspeção por imagem', 'Integração com fornecedor'],
    sopPriority: ['Recebimento', 'Inspeção de Qualidade', 'Armazenagem'],
    color: 'from-indigo-500 to-blue-500',
  },
  {
    id: 'fluxo-outbound',
    name: 'Outbound (Saída)',
    description: 'Do CD/empresa para o cliente: expedição, transporte, entrega.',
    category: 'flow',
    icon: '📤',
    operationVolume: '~500-5000 expedições/dia',
    criticalProcesses: ['Separação', 'Conferência', 'Embalagem', 'Expedição', 'Transporte', 'Entrega'],
    mainChallenges: ['Velocidade de expedição', 'Acuracidade de separação', 'Otimizar transporte', 'Garantir pontualidade'],
    keyKPIs: ['Acuracidade (>99.8%)', 'Tempo de Ciclo (<4h)', 'Pontualidade (>98%)', 'Custo por Entrega'],
    rotineAdjustments: {
      morning: ['Análise de volume de pedidos', 'Planejamento de separação', 'Alinhamento com transporte', 'Preparação de áreas'],
      afternoon: ['Separação de pedidos', 'Conferência', 'Embalagem', 'Expedição', 'Carregamento'],
      evening: ['Consolidação de expedição', 'Análise de performance', 'Planejamento do dia seguinte'],
    },
    desperdicesSpecific: [
'Erros na separação',
'Atraso na expedição',
'Embalagem inadequada',
'Falta de sincronismo com transporte',
'Retrabalho por exceções',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Separação', 'Conferência', 'Embalagem', 'Expedição'],
    technologyRoadmap: ['WMS', 'Coletor RF', 'Picking por luz/voz', 'Integração com transportadora'],
    sopPriority: ['Separação', 'Conferência', 'Embalagem', 'Expedição'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'fluxo-reversa',
    name: 'Logística Reversa',
    description: 'Devoluções, trocas, retornos de embalagem, recall, garantia.',
    category: 'flow',
    icon: '🔄',
    operationVolume: '~50-500 devoluções/dia',
    criticalProcesses: ['Recebimento de Devolução', 'Inspeção', 'Classificação', 'Reprocessamento', 'Reembalagem', 'Reexpedição'],
    mainChallenges: ['Processar devoluções rapidamente', 'Classificar corretamente', 'Minimizar perda', 'Garantir conformidade'],
    keyKPIs: ['Tempo de Processamento (<24h)', 'Taxa de Reaproveitamento (>80%)', 'Acuracidade de Classificação (>95%)', 'Custo de Processamento'],
    rotineAdjustments: {
      morning: ['Análise de devoluções do dia anterior', 'Planejamento de processamento', 'Preparação de áreas', 'Alinhamento com qualidade'],
      afternoon: ['Recebimento de devoluções', 'Inspeção e classificação', 'Reprocessamento', 'Reembalagem'],
      evening: ['Análise de motivos de devolução', 'Relatórios de performance', 'Planejamento de ações corretivas'],
    },
    desperdicesSpecific: [
'Devolução não processada',
'Classificação incorreta',
'Reprocessamento lento',
'Falta de rastreabilidade',
'Perda de produto por falta de controle',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Inspeção de Devolução', 'Classificação', 'Reprocessamento', 'Reembalagem'],
    technologyRoadmap: ['Sistema de devolução', 'Coletor RF', 'Análise de motivos', 'Integração com e-commerce'],
    sopPriority: ['Recebimento de Devolução', 'Inspeção e Classificação', 'Reprocessamento'],
    color: 'from-amber-500 to-orange-500',
  },

  // ESTRATÉGIAS DE ATENDIMENTO
  {
    id: 'estrategia-mts',
    name: 'Make to Stock (MTS)',
    description: 'Produzir/estocar para atender rápido.',
    category: 'strategy',
    icon: '📦',
    operationVolume: '~1000-5000 movimentações/dia',
    criticalProcesses: ['Previsão de Demanda', 'Planejamento de Produção', 'Armazenagem', 'Separação', 'Expedição'],
    mainChallenges: ['Prever demanda com precisão', 'Minimizar estoque', 'Garantir disponibilidade', 'Controlar validade'],
    keyKPIs: ['Disponibilidade (>98%)', 'Giro de Estoque (>6x/ano)', 'Acuracidade de Previsão (>85%)', 'Custo de Estoque'],
    rotineAdjustments: {
      morning: ['Análise de demanda', 'Revisão de estoque', 'Planejamento de produção', 'Alinhamento com vendas'],
      afternoon: ['Separação de pedidos', 'Conferência', 'Expedição', 'Atualização de estoque'],
      evening: ['Análise de vendas', 'Previsão de demanda', 'Planejamento de produção', 'Relatórios'],
    },
    desperdicesSpecific: [
'Excesso de estoque',
'Produtos vencidos',
'Falta de sincronismo com vendas',
'Previsão imprecisa',
'Armazenagem inadequada',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Previsão de Demanda', 'Planejamento de Produção', 'Gestão de Estoque', 'Separação'],
    technologyRoadmap: ['Sistema de previsão', 'WMS', 'Integração com vendas', 'Dashboard de estoque'],
    sopPriority: ['Previsão de Demanda', 'Planejamento de Produção', 'Separação'],
    color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'estrategia-mto',
    name: 'Make to Order (MTO)',
    description: 'Produzir sob demanda.',
    category: 'strategy',
    icon: '🎯',
    operationVolume: '~100-500 pedidos/dia',
    criticalProcesses: ['Recebimento de Pedido', 'Planejamento de Produção', 'Abastecimento de Linha', 'Produção', 'Expedição'],
    mainChallenges: ['Sincronismo com produção', 'Minimizar lead time', 'Garantir qualidade', 'Controlar custos'],
    keyKPIs: ['Lead Time (<7 dias)', 'Pontualidade (>98%)', 'Qualidade (>99%)', 'Custo de Produção'],
    rotineAdjustments: {
      morning: ['Análise de pedidos', 'Planejamento de produção', 'Alinhamento com produção', 'Preparação de materiais'],
      afternoon: ['Abastecimento de linha', 'Monitoramento de produção', 'Controle de qualidade', 'Preparação de expedição'],
      evening: ['Análise de performance', 'Planejamento do dia seguinte', 'Relatórios de produção'],
    },
    desperdicesSpecific: [
'Atraso na produção',
'Falta de sincronismo com abastecimento',
'Retrabalho por qualidade',
'Atraso na expedição',
'Falta de informação do cliente',
      'Falta de sincronismo (departamentos)',
      'Falta de informação (dados desatualizados)',
      'Não conformidade (regulamentação, qualidade)',
      'Perda de produto (avaria, validade)',
      'Falta de delegação (gargalo em você)',

    ],
    delegationFocus: ['Planejamento de Produção', 'Abastecimento de Linha', 'Controle de Qualidade', 'Expedição'],
    technologyRoadmap: ['Sistema MRP', 'Coletor RF', 'Rastreamento de produção', 'Portal do cliente'],
    sopPriority: ['Planejamento de Produção', 'Abastecimento de Linha', 'Expedição'],
    color: 'from-green-500 to-emerald-500',
  },
];

export const getScenarioById = (id: string): ScenarioContext | undefined => {
  return scenarios.find(s => s.id === id);
};

export const getScenariosByCategory = (category: string): ScenarioContext[] => {
  return scenarios.filter(s => s.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(scenarios.map(s => s.category)));
};
