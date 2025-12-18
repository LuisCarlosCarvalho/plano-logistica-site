import { useState } from 'react';
import { FileText, Table2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DelegationTask {
  id: string;
  taskName: string;
  responsible: string;
  deadline: string;
  kpi: string;
  status: 'pending' | 'in_progress' | 'completed';
  evidence: string;
  auditDate: string;
}

export default function DelegationTemplate() {
  const [tasks, setTasks] = useState<DelegationTask[]>([
    {
      id: '1',
      taskName: 'Contagem Cíclica de 10 SKUs da Curva A',
      responsible: 'João Silva',
      deadline: '2025-12-20',
      kpi: 'Acuracidade da Contagem > 99%',
      status: 'completed',
      evidence: 'Planilha de contagem preenchida e salva na pasta X',
      auditDate: '2025-12-20',
    },
    {
      id: '2',
      taskName: 'Checklist de 5S da Área de Expedição',
      responsible: 'Maria Santos',
      deadline: '2025-12-21',
      kpi: 'Conformidade com padrão 5S',
      status: 'in_progress',
      evidence: 'Fotos do antes e depois',
      auditDate: '',
    },
    {
      id: '3',
      taskName: 'Preenchimento do Diário de Bordo',
      responsible: 'Pedro Costa',
      deadline: '2025-12-22',
      kpi: 'Registro completo de ocorrências',
      status: 'pending',
      evidence: 'Diário preenchido e assinado',
      auditDate: '',
    },
  ]);

  const updateTask = (id: string, field: string, value: any) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, [field]: value } : task));
  };

  const addTask = () => {
    const newTask: DelegationTask = {
      id: (Math.max(...tasks.map(t => parseInt(t.id)), 0) + 1).toString(),
      taskName: 'Nova Tarefa',
      responsible: '',
      deadline: '',
      kpi: '',
      status: 'pending',
      evidence: '',
      auditDate: '',
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const exportToExcel = () => {
    const csvContent = [
      ['CHECKLIST DE DELEGAÇÃO E ACOMPANHAMENTO'],
      [''],
      ['Tarefa', 'Responsável', 'Prazo', 'KPI', 'Status', 'Evidência', 'Data de Auditoria'],
      ...tasks.map(task => [
        task.taskName,
        task.responsible,
        task.deadline,
        task.kpi,
        task.status.toUpperCase(),
        task.evidence,
        task.auditDate,
      ]),
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `delegacao_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  const generatePDF = () => {
    const tasksHtml = tasks.map(task => `
      <div class="task">
        <div class="task-header">
          <div class="task-name">${task.taskName}</div>
          <div class="task-status ${task.status}">${task.status.toUpperCase()}</div>
        </div>
        <div class="task-details">
          <div class="detail"><strong>Responsável:</strong> ${task.responsible}</div>
          <div class="detail"><strong>Prazo:</strong> ${task.deadline}</div>
          <div class="detail"><strong>KPI:</strong> ${task.kpi}</div>
          <div class="detail"><strong>Evidência:</strong> ${task.evidence}</div>
          <div class="detail"><strong>Data de Auditoria:</strong> ${task.auditDate || 'Pendente'}</div>
        </div>
      </div>
    `).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
            h1 { color: #1e40af; text-align: center; border-bottom: 3px solid #1e40af; padding-bottom: 10px; }
            .stats { display: flex; gap: 20px; margin: 20px 0; }
            .stat-box { padding: 15px; border-radius: 8px; flex: 1; text-align: center; border: 2px solid #3b82f6; background-color: #dbeafe; }
            .stat-number { font-size: 24px; font-weight: bold; color: #1e40af; }
            .stat-label { color: #1e40af; font-weight: bold; }
            .tasks { margin: 20px 0; }
            .task { padding: 15px; margin: 10px 0; border-left: 4px solid #3b82f6; background-color: #f0f9ff; }
            .task-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
            .task-name { font-size: 16px; font-weight: bold; color: #1e40af; }
            .task-status { font-weight: bold; padding: 5px 10px; border-radius: 4px; }
            .task-status.completed { background-color: #dcfce7; color: #166534; }
            .task-status.in_progress { background-color: #fef3c7; color: #92400e; }
            .task-status.pending { background-color: #fee2e2; color: #991b1b; }
            .task-details { font-size: 14px; line-height: 1.8; }
            .detail { margin: 5px 0; }
          </style>
        </head>
        <body>
          <h1>Checklist de Delegação e Acompanhamento</h1>
          <div class="stats">
            <div class="stat-box">
              <div class="stat-number">${tasks.length}</div>
              <div class="stat-label">Total de Tarefas</div>
            </div>
            <div class="stat-box">
              <div class="stat-number">${tasks.filter(t => t.status === 'completed').length}</div>
              <div class="stat-label">Completas</div>
            </div>
            <div class="stat-box">
              <div class="stat-number">${tasks.filter(t => t.status === 'in_progress').length}</div>
              <div class="stat-label">Em Progresso</div>
            </div>
            <div class="stat-box">
              <div class="stat-number">${tasks.filter(t => t.status === 'pending').length}</div>
              <div class="stat-label">Pendentes</div>
            </div>
          </div>
          <div class="tasks">
            ${tasksHtml}
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `delegacao_${new Date().toISOString().split('T')[0]}.html`;
    link.click();
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'in_progress').length;
  const pendingCount = tasks.filter(t => t.status === 'pending').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20 border-green-500';
      case 'in_progress':
        return 'bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 border-yellow-500';
      case 'pending':
        return 'bg-red-50 dark:bg-red-900 dark:bg-opacity-20 border-red-500';
      default:
        return 'bg-slate-50 dark:bg-slate-700 border-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{tasks.length}</div>
          <div className="text-sm text-blue-700 dark:text-blue-300">Total de Tarefas</div>
        </div>
        <div className="p-4 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completedCount}</div>
          <div className="text-sm text-green-700 dark:text-green-300">Completas</div>
        </div>
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border border-yellow-200 dark:border-yellow-700">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{inProgressCount}</div>
          <div className="text-sm text-yellow-700 dark:text-yellow-300">Em Progresso</div>
        </div>
        <div className="p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-lg border border-red-200 dark:border-red-700">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{pendingCount}</div>
          <div className="text-sm text-red-700 dark:text-red-300">Pendentes</div>
        </div>
      </div>

      {/* Tarefas */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Tarefas Delegadas</h3>
        {tasks.map((task) => (
          <div key={task.id} className={`p-4 rounded-lg border-2 transition ${getStatusColor(task.status)}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Tarefa</label>
                <input
                  type="text"
                  value={task.taskName}
                  onChange={(e) => updateTask(task.id, 'taskName', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Responsável</label>
                <input
                  type="text"
                  value={task.responsible}
                  onChange={(e) => updateTask(task.id, 'responsible', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Prazo</label>
                <input
                  type="date"
                  value={task.deadline}
                  onChange={(e) => updateTask(task.id, 'deadline', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Status</label>
                <select
                  value={task.status}
                  onChange={(e) => updateTask(task.id, 'status', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="pending">Pendente</option>
                  <option value="in_progress">Em Progresso</option>
                  <option value="completed">Completa</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">KPI</label>
                <input
                  type="text"
                  value={task.kpi}
                  onChange={(e) => updateTask(task.id, 'kpi', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Evidência de Conclusão</label>
                <input
                  type="text"
                  value={task.evidence}
                  onChange={(e) => updateTask(task.id, 'evidence', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">Data de Auditoria</label>
                <input
                  type="date"
                  value={task.auditDate}
                  onChange={(e) => updateTask(task.id, 'auditDate', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
            >
              Remover Tarefa
            </button>
          </div>
        ))}
      </div>

      {/* Botão Adicionar Tarefa */}
      <Button onClick={addTask} variant="outline" className="w-full">
        + Adicionar Nova Tarefa
      </Button>

      {/* Botões de Exportação */}
      <div className="flex gap-3">
        <Button onClick={exportToExcel} className="flex items-center gap-2">
          <Table2 size={18} />
          Exportar para Excel
        </Button>
        <Button onClick={generatePDF} variant="outline" className="flex items-center gap-2">
          <FileText size={18} />
          Gerar PDF
        </Button>
      </div>
    </div>
  );
}
