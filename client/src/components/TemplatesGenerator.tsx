import { useState } from 'react';
import { Download, FileText, Table2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ChecklistTemplate from './templates/ChecklistTemplate';
import HandoverTemplate from './templates/HandoverTemplate';
import SOPTemplate from './templates/SOPTemplate';
import DelegationTemplate from './templates/DelegationTemplate';

export default function TemplatesGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('checklist');
  const [previewMode, setPreviewMode] = useState(true);

  const templates = [
    {
      id: 'checklist',
      name: 'Checklist de Abertura/Fechamento',
      description: 'Validação diária de segurança, equipamentos e pendências',
      icon: '✓',
    },
    {
      id: 'handover',
      name: 'Passagem de Turno (Handover)',
      description: 'Transferência de informações entre turnos',
      icon: '→',
    },
    {
      id: 'sop',
      name: 'SOP - Separação de Pedidos',
      description: 'Procedimento operacional padrão com 10 passos',
      icon: '📋',
    },
    {
      id: 'delegation',
      name: 'Checklist de Delegação',
      description: 'Acompanhamento de tarefas delegadas com KPIs',
      icon: '👥',
    },
  ];

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'checklist':
        return <ChecklistTemplate />;
      case 'handover':
        return <HandoverTemplate />;
      case 'sop':
        return <SOPTemplate />;
      case 'delegation':
        return <DelegationTemplate />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Seleção de Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelectedTemplate(template.id)}
            className={`p-4 rounded-lg border-2 transition text-left ${
              selectedTemplate === template.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20'
                : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
            }`}
          >
            <div className="text-2xl mb-2">{template.icon}</div>
            <h4 className="font-bold text-slate-900 dark:text-white">{template.name}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{template.description}</p>
          </button>
        ))}
      </div>

      {/* Modo Preview/Edição */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Eye size={20} className="text-blue-600 dark:text-blue-400" />
          <span className="font-medium text-slate-700 dark:text-slate-200">Modo: {previewMode ? 'Visualização' : 'Edição'}</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant={previewMode ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewMode(true)}
          >
            Visualizar
          </Button>
          <Button
            variant={!previewMode ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewMode(false)}
          >
            Editar
          </Button>
        </div>
      </div>

      {/* Template Renderizado */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
        {renderTemplate()}
      </div>
    </div>
  );
}
