import { useState } from 'react';
import { FileText, Table2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HandoverData {
  date: string;
  fromShift: string;
  toShift: string;
  ordersShipped: number;
  ordersTarget: number;
  receivedNotes: number;
  receivedTarget: number;
  urgentPendencies: string[];
  equipmentStatus: string[];
  observations: string;
}

export default function HandoverTemplate() {
  const [data, setData] = useState<HandoverData>({
    date: new Date().toISOString().split('T')[0],
    fromShift: 'Manhã',
    toShift: 'Tarde',
    ordersShipped: 250,
    ordersTarget: 260,
    receivedNotes: 5,
    receivedTarget: 5,
    urgentPendencies: [
      'Pedido 4599 (Cliente X) - Expedir até 15h',
      'Nota fiscal 12345 - Divergência de valor',
    ],
    equipmentStatus: [
      'Empilhadeira 01 - OK',
      'Empilhadeira 02 - Em manutenção',
      'Paleteira 01 - OK',
    ],
    observations: 'Turno com bom desempenho. Equipe engajada.',
  });

  const updateField = (field: keyof HandoverData, value: any) => {
    setData({ ...data, [field]: value });
  };

  const exportToExcel = () => {
    const csvContent = [
      ['PASSAGEM DE TURNO (HANDOVER)'],
      [''],
      ['Data:', data.date],
      ['Do Turno:', data.fromShift],
      ['Para o Turno:', data.toShift],
      [''],
      ['PRINCIPAIS RESULTADOS'],
      ['Pedidos Expedidos:', `${data.ordersShipped}/${data.ordersTarget}`],
      ['Notas Recebidas:', `${data.receivedNotes}/${data.receivedTarget}`],
      [''],
      ['PENDÊNCIAS URGENTES'],
      ...data.urgentPendencies.map(p => [p]),
      [''],
      ['STATUS DOS EQUIPAMENTOS'],
      ...data.equipmentStatus.map(e => [e]),
      [''],
      ['OBSERVAÇÕES'],
      [data.observations],
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `handover_${data.date}.csv`);
    link.click();
  };

  const generatePDF = () => {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
            h1 { color: #1e40af; text-align: center; border-bottom: 3px solid #1e40af; padding-bottom: 10px; }
            h2 { color: #1e40af; margin-top: 20px; border-bottom: 2px solid #1e40af; padding-bottom: 5px; }
            .header { margin-bottom: 20px; padding: 15px; background-color: #f0f9ff; border-left: 4px solid #1e40af; }
            .header-item { margin: 5px 0; font-weight: bold; }
            .results { display: flex; gap: 20px; margin: 15px 0; }
            .result-box { padding: 15px; border-radius: 8px; flex: 1; text-align: center; border: 2px solid #3b82f6; background-color: #dbeafe; }
            .result-number { font-size: 28px; font-weight: bold; color: #1e40af; }
            .result-label { font-size: 12px; color: #1e40af; margin-top: 5px; }
            .section { margin: 20px 0; }
            .item { padding: 10px; background-color: #f9fafb; border-left: 4px solid #3b82f6; margin: 8px 0; }
            .warning { border-left-color: #ef4444; background-color: #fee2e2; }
            .observations { padding: 15px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px; }
          </style>
        </head>
        <body>
          <h1>Passagem de Turno (Handover)</h1>
          <div class="header">
            <div class="header-item">Data: ${data.date}</div>
            <div class="header-item">Do Turno: ${data.fromShift}</div>
            <div class="header-item">Para o Turno: ${data.toShift}</div>
          </div>
          
          <h2>Principais Resultados</h2>
          <div class="results">
            <div class="result-box">
              <div class="result-number">${data.ordersShipped}/${data.ordersTarget}</div>
              <div class="result-label">Pedidos Expedidos</div>
            </div>
            <div class="result-box">
              <div class="result-number">${data.receivedNotes}/${data.receivedTarget}</div>
              <div class="result-label">Notas Recebidas</div>
            </div>
          </div>

          <h2>Pendências Urgentes</h2>
          <div class="section">
            ${data.urgentPendencies.map(p => `<div class="item warning">${p}</div>`).join('')}
          </div>

          <h2>Status dos Equipamentos</h2>
          <div class="section">
            ${data.equipmentStatus.map(e => `<div class="item">${e}</div>`).join('')}
          </div>

          <h2>Observações</h2>
          <div class="observations">${data.observations}</div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `handover_${data.date}.html`;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Data</label>
          <input
            type="date"
            value={data.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Do Turno</label>
          <select
            value={data.fromShift}
            onChange={(e) => updateField('fromShift', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option>Manhã</option>
            <option>Tarde</option>
            <option>Noite</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Para o Turno</label>
          <select
            value={data.toShift}
            onChange={(e) => updateField('toShift', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option>Manhã</option>
            <option>Tarde</option>
            <option>Noite</option>
          </select>
        </div>
      </div>

      {/* Resultados Principais */}
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Principais Resultados</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Pedidos Expedidos</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={data.ordersShipped}
                onChange={(e) => updateField('ordersShipped', parseInt(e.target.value))}
                className="flex-1 px-3 py-2 border border-blue-300 dark:border-blue-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <span className="px-3 py-2 text-slate-600 dark:text-slate-300">/</span>
              <input
                type="number"
                value={data.ordersTarget}
                onChange={(e) => updateField('ordersTarget', parseInt(e.target.value))}
                className="flex-1 px-3 py-2 border border-blue-300 dark:border-blue-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg border border-green-200 dark:border-green-700">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Notas Recebidas</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={data.receivedNotes}
                onChange={(e) => updateField('receivedNotes', parseInt(e.target.value))}
                className="flex-1 px-3 py-2 border border-green-300 dark:border-green-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <span className="px-3 py-2 text-slate-600 dark:text-slate-300">/</span>
              <input
                type="number"
                value={data.receivedTarget}
                onChange={(e) => updateField('receivedTarget', parseInt(e.target.value))}
                className="flex-1 px-3 py-2 border border-green-300 dark:border-green-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pendências Urgentes */}
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Pendências Urgentes</h3>
        <div className="space-y-2">
          {data.urgentPendencies.map((pend, idx) => (
            <input
              key={idx}
              type="text"
              value={pend}
              onChange={(e) => {
                const newPendencies = [...data.urgentPendencies];
                newPendencies[idx] = e.target.value;
                updateField('urgentPendencies', newPendencies);
              }}
              className="w-full px-3 py-2 border border-red-300 dark:border-red-600 rounded bg-red-50 dark:bg-red-900 dark:bg-opacity-20 text-slate-900 dark:text-white"
            />
          ))}
        </div>
      </div>

      {/* Status dos Equipamentos */}
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Status dos Equipamentos</h3>
        <div className="space-y-2">
          {data.equipmentStatus.map((equip, idx) => (
            <input
              key={idx}
              type="text"
              value={equip}
              onChange={(e) => {
                const newEquipment = [...data.equipmentStatus];
                newEquipment[idx] = e.target.value;
                updateField('equipmentStatus', newEquipment);
              }}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          ))}
        </div>
      </div>

      {/* Observações */}
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">Observações</h3>
        <textarea
          value={data.observations}
          onChange={(e) => updateField('observations', e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white h-24"
        />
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
