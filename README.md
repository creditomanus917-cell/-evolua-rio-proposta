# Evolua Rio - Gerador de Propostas Automáticas

## Descrição

Esta é uma ferramenta web desenvolvida para a **Evolua Rio** que permite criar propostas comerciais profissionais e dinâmicas em segundos. A ferramenta foi inspirada no conceito de propostas automáticas e incorpora todos os elementos da apresentação comercial da empresa.

## Funcionalidades

### ✨ Principais Características

- **Criação Rápida**: Gere propostas profissionais em menos de 1 minuto
- **Design Responsivo**: Propostas que funcionam perfeitamente em desktop e mobile
- **Personalização**: Adicione mensagens personalizadas para cada cliente
- **Três Planos Disponíveis**: Google, Meta e Premium com valores e ROI específicos
- **Conteúdo Dinâmico**: Incorpora automaticamente informações da Evolua Rio

### 📋 Estrutura da Proposta

Cada proposta gerada inclui:

1. **Capa Personalizada** - Nome do cliente, empresa e plano selecionado
2. **Quem Somos** - Apresentação da Evolua Rio
3. **Método VENCI** - Os 5 pilares da metodologia exclusiva
4. **Nossos Números** - Estatísticas e resultados comprovados
5. **Plano Selecionado** - Detalhes do plano escolhido com ROI projetado
6. **Diferenciais Competitivos** - Por que escolher a Evolua Rio
7. **Depoimentos** - Feedback de clientes satisfeitos
8. **Mensagem Personalizada** - Conteúdo customizado (opcional)
9. **Chamada para Ação** - Informações de contato

## Como Usar

### 1. Preenchimento dos Dados
- **Nome do Cliente**: Insira o nome da pessoa de contato
- **Nome da Empresa**: Insira o nome da empresa cliente
- **Selecione o Plano**: Escolha entre Google, Meta ou Premium
- **Mensagem Personalizada**: Adicione uma mensagem específica (opcional)

### 2. Geração da Proposta
- Clique em "Gerar Proposta"
- A proposta será criada instantaneamente
- Navegue pela proposta completa
- Use o botão "Nova Proposta" para criar outra

## Planos Disponíveis

### 🔍 Plano Google - R$ 1.700/mês
- Gestão Estratégica de Google Ads
- Landing Page de Alta Conversão
- Acompanhamento Comercial Básico
- **ROI**: 3x o investimento em 90 dias

### 📱 Plano Meta - R$ 1.747/mês
- Gestão de Tráfego Meta Ads
- CRM para Gestão de Leads
- Social Media Estratégico
- **ROI**: 2.8x o investimento em 90 dias

### ⭐ Plano Premium - R$ 2.997/mês (Mais Popular)
- Gestão de Tráfego Google Ads + Meta Ads
- CRM Completo com Automação
- Inteligência Artificial Aplicada
- Acompanhamento Comercial QUINZENAL
- Encontro Comercial SEMANAL
- Consultoria comercial MENSAL
- **ROI**: 4x o investimento em 90 dias

## Tecnologias Utilizadas

- **Frontend**: React 18 com Vite
- **Styling**: Tailwind CSS
- **Componentes**: shadcn/ui
- **Ícones**: Lucide React
- **Animações**: Framer Motion

## Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou pnpm

### Passos para Execução

1. **Clone ou acesse o diretório do projeto**
```bash
cd evolua-rio-propostas
```

2. **Instale as dependências**
```bash
pnpm install
# ou
npm install
```

3. **Execute o servidor de desenvolvimento**
```bash
pnpm run dev --host
# ou
npm run dev -- --host
```

4. **Acesse a aplicação**
- Abra o navegador em `http://localhost:5173` (ou a porta indicada)

### Build para Produção

```bash
pnpm run build
# ou
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

## Estrutura do Projeto

```
evolua-rio-propostas/
├── public/                 # Arquivos estáticos
├── src/
│   ├── components/
│   │   └── ui/            # Componentes shadcn/ui
│   ├── App.jsx            # Componente principal
│   ├── App.css            # Estilos globais
│   └── main.jsx           # Ponto de entrada
├── package.json           # Dependências e scripts
└── README.md             # Esta documentação
```

## Personalização

### Modificar Informações da Empresa
Para atualizar informações da Evolua Rio, edite o arquivo `src/App.jsx`:

- Dados de contato na seção "Chamada para Ação"
- Textos das seções "Quem Somos", "Método VENCI", etc.
- Valores dos planos e ROI

### Adicionar Novos Planos
No objeto `plans` em `src/App.jsx`, adicione novos planos seguindo a estrutura existente.

### Customizar Design
- Cores: Modifique as classes Tailwind CSS
- Layout: Ajuste a estrutura dos componentes
- Animações: Use Framer Motion para efeitos adicionais

## Suporte

Para dúvidas ou suporte técnico:
- **Email**: contato@evoluario.com.br
- **Site**: www.evoluario.com.br
- **WhatsApp**: (21) 99999-9999

## Licença

Este projeto foi desenvolvido exclusivamente para a **Evolua Rio**. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para a Evolua Rio**

