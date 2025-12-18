import { useState } from 'react';
import { FileText, Table2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConformanceChart } from './ChartVisualization';

interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  observation?: string;
}

export default function ChecklistTemplate() {
  const [leaderName, setLeaderName] = useState('João Silva');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [shift, setShift] = useState('Manhã');
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: '1', label: 'Equipamentos de segurança (EPIs) OK?', checked: true, observation: '' },
    { id: '2', label: 'Áreas de trabalho limpas e organizadas?', checked: true, observation: '' },
    { id: '3', label: 'Todas as empilhadeiras/paleteiras funcionando?', checked: true, observation: '' },
    { id: '4', label: 'Pendências do turno anterior recebidas?', checked: true, observation: '' },
    { id: '5', label: 'Docas e áreas de expedição limpas?', checked: false, observation: 'Doca 2 com alguns paletes' },
    { id: '6', label: 'Sistema de informação (ERP) acessível?', checked: true, observation: '' },
  ]);

  const toggleItem = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const updateObservation = (id: string, observation: string) => {
    setItems(items.map(item => item.id === id ? { ...item, observation } : item));
  };

  const exportToExcel = () => {
    const csvContent = [
      ['CHECKLIST DE ABERTURA/FECHAMENTO DE TURNO'],
      [''],
      ['Líder:', leaderName],
      ['Data:', date],
      ['Turno:', shift],
      [''],
      ['Item', 'Status', 'Observação'],
      ...items.map(item => [item.label, item.checked ? 'OK' : 'NÃO OK', item.observation || '']),
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `checklist_${date}_${shift}.csv`);
    link.click();
  };

  const generatePDF = async () => {
    const okCount = items.filter(i => i.checked).length;
    const totalCount = items.length;
    const percentage = Math.round((okCount / totalCount) * 100);

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
            h1 { color: #1e40af; text-align: center; border-bottom: 3px solid #1e40af; padding-bottom: 10px; }
            .header { margin-bottom: 20px; padding: 15px; background-color: #f0f9ff; border-left: 4px solid #1e40af; }
            .header-item { margin: 5px 0; font-weight: bold; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { background-color: #1e40af; color: white; padding: 12px; text-align: left; font-weight: bold; }
            td { padding: 10px; border-bottom: 1px solid #ddd; }
            tr:nth-child(even) { background-color: #f9fafb; }
            .checked { background-color: #dcfce7; }
            .unchecked { background-color: #fee2e2; }
            .status { font-weight: bold; }
            .stats { display: flex; gap: 20px; margin-top: 20px; }
            .stat-box { padding: 15px; border-radius: 8px; text-align: center; flex: 1; }
            .stat-ok { background-color: #dcfce7; border: 2px solid #22c55e; }
            .stat-nok { background-color: #fee2e2; border: 2px solid #ef4444; }
            .stat-percentage { background-color: #dbeafe; border: 2px solid #3b82f6; }
            .stat-number { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
            .stat-label { font-size: 12px; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>Checklist de Abertura/Fechamento de Turno</h1>
          <div class="header">
            <div class="header-item">Líder: ${leaderName}</div>
            <div class="header-item">Data: ${date}</div>
            <div class="header-item">Turno: ${shift}</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Status</th>
                <th>Observação</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr class="${item.checked ? 'checked' : 'unchecked'}">
                  <td>${item.label}</td>
                  <td class="status">${item.checked ? '✓ OK' : '✗ NÃO OK'}</td>
                  <td>${item.observation || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="stats">
            <div class="stat-box stat-ok">
              <div class="stat-number">${okCount}</div>
              <div class="stat-label">Itens OK</div>
            </div>
            <div class="stat-box stat-nok">
              <div class="stat-number">${totalCount - okCount}</div>
              <div class="stat-label">Itens com Problema</div>
            </div>
            <div class="stat-box stat-percentage">
              <div class="stat-number">${percentage}%</div>
              <div class="stat-label">Conformidade</div>
            </div>
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `checklist_${date}_${shift}.html`;
    link.click();
  };

  const okCount = items.filter(i => i.checked).length;
  const totalCount = items.length;
  const percentage = Math.round((okCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Cabeçalho do Formulário */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nome do Líder</label>
          <input
            type="text"
            value={leaderName}
            onChange={(e) => setLeaderName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Turno</label>
          <select
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option>Manhã</option>
            <option>Tarde</option>
            <option>Noite</option>
          </select>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Itens de Verificação</h3>
        {items.map((item) => (
          <div key={item.id} className={`p-4 rounded-lg border-2 transition ${
            item.checked
              ? 'border-green-500 bg-green-50 dark:bg-green-900 dark:bg-opacity-20'
              : 'border-red-500 bg-red-50 dark:bg-red-900 dark:bg-opacity-20'
          }`}>
            <div className="flex items-start gap-3 mb-2">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
                className="mt-1 w-5 h-5 cursor-pointer"
              />
              <label className="flex-1 font-medium text-slate-900 dark:text-white cursor-pointer">
                {item.label}
              </label>
              <span className={`text-sm font-bold ${
                item.checked ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {item.checked ? '✓ OK' : '✗ NÃO OK'}
              </span>
            </div>
            <input
              type="text"
              placeholder="Observação (opcional)"
              value={item.observation || ''}
              onChange={(e) => updateObservation(item.id, e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>
        ))}
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{okCount}</div>
          <div className="text-sm text-green-700 dark:text-green-300">Itens OK</div>
        </div>
        <div className="p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-lg border border-red-200 dark:border-red-700">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{totalCount - okCount}</div>
          <div className="text-sm text-red-700 dark:text-red-300">Itens com Problema</div>
        </div>
        <div className="p-4 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{percentage}%</div>
          <div className="text-sm text-blue-700 dark:text-blue-300">Conformidade</div>
        </div>
      </div>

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

// Gráfico adicionado após estatísticas
