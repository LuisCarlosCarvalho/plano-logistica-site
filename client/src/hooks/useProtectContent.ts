import { useEffect } from 'react';

export function useProtectContent() {
  useEffect(() => {
    // Desabilitar print (Ctrl+P, Cmd+P)
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+P ou Cmd+P
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        alert('Impressão não é permitida. Este documento é protegido.');
        return;
      }

      // Ctrl+C ou Cmd+C (cópia)
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        alert('Cópia de texto não é permitida. Este documento é protegido.');
        return;
      }

      // Ctrl+X ou Cmd+X (corte)
      if ((e.ctrlKey || e.metaKey) && e.key === 'x') {
        e.preventDefault();
        alert('Corte de texto não é permitido. Este documento é protegido.');
        return;
      }

      // F12 (Developer Tools)
      if (e.key === 'F12') {
        e.preventDefault();
        alert('Ferramentas de desenvolvedor não são permitidas.');
        return;
      }

      // Ctrl+Shift+I (Developer Tools)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        alert('Ferramentas de desenvolvedor não são permitidas.');
        return;
      }

      // Ctrl+Shift+C (Inspect Element)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        alert('Inspeção de elemento não é permitida.');
        return;
      }

      // Ctrl+Shift+J (Console)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        alert('Console não é permitido.');
        return;
      }
    };

    // Desabilitar clique direito
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      alert('Clique direito não é permitido. Este documento é protegido.');
      return false;
    };

    // Desabilitar seleção de texto
    const handleSelectStart = (e: Event) => {
      e.preventDefault();
      return false;
    };

    // Desabilitar cópia via evento copy
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      alert('Cópia de texto não é permitida. Este documento é protegido.');
      return false;
    };

    // Adicionar listeners
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('copy', handleCopy);

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('copy', handleCopy);
    };
  }, []);
}
