# Plano de Excelência Operacional em Logística

Um site interativo e responsivo para apresentar e compartilhar o **Plano de Ação para Excelência Operacional em Logística** com sua equipe.

## 🎯 Características Principais

- **Adaptação Dinâmica de Cenários**: Selecione o cenário que melhor se adequa à sua operação e o site se adapta automaticamente com:
  - Rotina ideal personalizada
  - 10 desperdícios específicos
  - KPIs essenciais
  - Foco de delegação
  - Roadmap de tecnologia

- **Templates Funcionais**: Gere templates prontos para uso em PDF e Excel:
  - Checklist de Abertura/Fechamento
  - Passagem de Turno (Handover)
  - SOP - Separação de Pedidos
  - Checklist de Delegação

- **Proteção de Conteúdo**: 
  - Bloqueio de print (Ctrl+P)
  - Proteção contra cópia (Ctrl+C)
  - Desabilitação de clique direito
  - Bloqueio de developer tools

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

## 🚀 Como Instalar e Executar

### Pré-requisitos
- Node.js 18+
- pnpm (ou npm/yarn)

### Instalação

1. **Clone o repositório**:
```bash
git clone https://github.com/LuisCarlosCarvalho/plano-logistica-site.git
cd plano-logistica-site
```

2. **Instale as dependências**:
```bash
pnpm install
```

3. **Execute o servidor de desenvolvimento**:
```bash
pnpm dev
```

4. **Acesse no navegador**:
```
http://localhost:3000
```

## 📦 Build para Produção

```bash
pnpm build
pnpm start
```

## 📋 Estrutura do Projeto

```
plano_logistica_site/
├── client/
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── contexts/          # Context API para estado global
│   │   ├── hooks/             # Custom hooks
│   │   ├── lib/               # Utilitários e dados
│   │   ├── pages/             # Páginas principais
│   │   ├── styles/            # Estilos CSS
│   │   ├── App.tsx            # Componente raiz
│   │   └── main.tsx           # Entrada da aplicação
│   ├── public/                # Arquivos estáticos
│   └── index.html             # HTML principal
├── server/                    # Servidor Express (compatibilidade)
├── package.json               # Dependências do projeto
└── vite.config.ts             # Configuração do Vite
```

## 🎨 Customização

### Alterar Cenários
Edite o arquivo `client/src/lib/scenarios.ts` para adicionar ou modificar cenários.

### Modificar Estilos
Os estilos globais estão em `client/src/index.css` usando Tailwind CSS 4.

### Adicionar Novos Templates
Crie novos componentes em `client/src/components/templates/` e integre no `TemplatesGenerator`.

## 🔒 Proteção de Conteúdo

A proteção contra cópia e print é implementada via:
- **Hook**: `client/src/hooks/useProtectContent.ts` - Bloqueia atalhos de teclado
- **CSS**: `client/src/styles/protection.css` - Desabilita seleção de texto

## 📊 Cenários Disponíveis

1. **Indústria** (Inbound + Produção)
2. **Centro de Distribuição (CD)**
3. **Varejo e Atacado**
4. **E-commerce / Omnichannel**
5. **Transporte e Frotas**
6. **Saúde/Hospitalar**
7. **Agro** (Safra e Armazenamento)
8. **Construção/Obras**
9. **Óleo e Gás/Mineração**
10. **Eventos e Projetos**
11. **Inbound** (Fluxo)
12. **Outbound** (Fluxo)

## 🛠️ Tecnologias Utilizadas

- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **shadcn/ui** - Componentes UI
- **Recharts** - Gráficos
- **Vite** - Build tool
- **Express** - Servidor (produção)

## 📝 Créditos

Desenvolvido por **Luis Carvalho - FSL Solution**

2025 - Todos os Direitos Reservados

## 📄 Licença

Este projeto é propriedade intelectual de Luis Carvalho - FSL Solution. Todos os direitos reservados.

---

**Dúvidas ou sugestões?** Entre em contato através do GitHub.
