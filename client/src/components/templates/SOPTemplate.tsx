import { useState } from 'react';
import { FileText, Table2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SOPStep {
  number: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function SOPTemplate() {
  const [processName, setProcessName] = useState('Separação de Pedidos (Picking)');
  const [version, setVersion] = useState('1.0');
  const [owner, setOwner] = useState('Líder de Expedição');
  const [objective, setObjective] = useState('Garantir que 100% dos itens sejam separados corretamente, no tempo esperado e sem avarias.');
  const [steps, setSteps] = useState<SOPStep[]>([
    { number: 1, title: 'Receber a Ordem de Separação', description: 'Pegar a lista impressa ou no coletor de dados', completed: true },
    { number: 2, title: 'Pegar o Carrinho/Palete', description: 'Verificar se o equipamento está em bom estado', completed: true },
    { number: 3, title: 'Iniciar o Roteiro', description: 'Começar pelo endereço de picking indicado na lista', completed: true },
    { number: 4, title: 'Chegar ao Endereço', description: 'Confirmar se o endereço físico é o mesmo da lista', completed: false },
    { number: 5, title: 'Confirmar o Produto', description: 'Ler o código de barras do produto', completed: false },
    { number: 6, title: 'Coletar a Quantidade', description: 'Pegar a quantidade exata de itens solicitada', completed: false },
    { number: 7, title: 'Confirmar a Coleta', description: 'Bipar o produto e o endereço com o coletor', completed: false },
    { number: 8, title: 'Acondicionar no Carrinho', description: 'Colocar o item no carrinho de forma segura', completed: false },
    { number: 9, title: 'Repetir os Passos 3-8', description: 'Seguir para o próximo item da lista', completed: false },
    { number: 10, title: 'Finalizar a Separação', description: 'Levar o carrinho/palete para a área de conferência', completed: false },
  ]);

  const toggleStep = (number: number) => {
    setSteps(steps.map(step => step.number === number ? { ...step, completed: !step.completed } : step));
  };

  const updateStep = (number: number, field: string, value: string) => {
    setSteps(steps.map(step => step.number === number ? { ...step, [field]: value } : step));
  };

  const completedCount = steps.filter(s => s.completed).length;
  const percentage = Math.round((completedCount / steps.length) * 100);

  const exportToExcel = () => {
    const csvContent = [
      ['PROCEDIMENTO OPERACIONAL PADRÃO (SOP)'],
      [''],
      ['Processo:', processName],
      ['Versão:', version],
      ['Dono do Processo:', owner],
      ['Objetivo:', objective],
      [''],
      ['Passo', 'Título', 'Descrição'],
      ...steps.map(step => [step.number, step.title, step.description]),
    ]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `sop_${processName.replace(/\\s+/g, '_').toLowerCase()}.csv`);
    link.click();
  };

  const generatePDF = () => {
    const stepsHtml = steps.map(step => `
      <div class="step">
        <div class="step-number">Passo ${step.number}</div>
        <div class="step-title">${step.title}</div>
        <div class="step-description">${step.description}</div>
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
            .header { margin-bottom: 20px; padding: 15px; background-color: #f0f9ff; border-left: 4px solid #1e40af; }
            .header-item { margin: 5px 0; font-weight: bold; }
            .objective { padding: 15px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px; margin: 20px 0; }
            .steps { margin: 20px 0; }
            .step { padding: 15px; margin: 10px 0; border-left: 4px solid #3b82f6; background-color: #f0f9ff; }
            .step-number { font-size: 24px; font-weight: bold; color: #1e40af; margin-bottom: 5px; }
            .step-title { font-size: 16px; font-weight: bold; color: #1e40af; margin-bottom: 5px; }
            .step-description { color: #555; }
            .progress { margin: 20px 0; padding: 15px; background-color: #dbeafe; border-radius: 8px; text-align: center; }
            .progress-number { font-size: 32px; font-weight: bold; color: #1e40af; }
            .progress-label { color: #1e40af; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>Procedimento Operacional Padrão (SOP)</h1>
          <div class="header">
            <div class="header-item">Processo: ${processName}</div>
            <div class="header-item">Versão: ${version}</div>
            <div class="header-item">Dono do Processo: ${owner}</div>
          </div>
          <div class="objective">
            <strong>Objetivo:</strong> ${objective}
          </div>
          <div class="progress">
            <div class="progress-number">${percentage}%</div>
            <div class="progress-label">Progresso de Implementação (${completedCount}/${steps.length} passos)</div>
          </div>
          <div class="steps">
            ${stepsHtml}
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sop_${processName.replace(/\\s+/g, '_').toLowerCase()}.html`;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Informações do SOP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Processo</label>
          <input
            type="text"
            value={processName}
            onChange={(e) => setProcessName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Versão</label>
          <input
            type="text"
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Dono do Processo</label>
          <input
            type="text"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Objetivo */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Objetivo</label>
        <textarea
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white h-20"
        />
      </div>

      {/* Progresso */}
      <div className="p-4 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 rounded-lg border border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{percentage}%</div>
            <div className="text-sm text-blue-700 dark:text-blue-300">Progresso de Implementação</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{completedCount}/{steps.length}</div>
            <div className="text-sm text-blue-700 dark:text-blue-300">Passos Completos</div>
          </div>
        </div>
      </div>

      {/* Passos */}
      <div className="space-y-3">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Passo a Passo</h3>
        {steps.map((step) => (
          <div key={step.number} className={`p-4 rounded-lg border-2 transition ${
            step.completed
              ? 'border-green-500 bg-green-50 dark:bg-green-900 dark:bg-opacity-20'
              : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
          }`}>
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={step.completed}
                onChange={() => toggleStep(step.number)}
                className="mt-1 w-5 h-5 cursor-pointer"
              />
              <div className="flex-1">
                <div className="font-bold text-slate-900 dark:text-white">Passo {step.number}: {step.title}</div>
                <input
                  type="text"
                  value={step.description}
                  onChange={(e) => updateStep(step.number, 'description', e.target.value)}
                  className="w-full mt-2 px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        ))}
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
