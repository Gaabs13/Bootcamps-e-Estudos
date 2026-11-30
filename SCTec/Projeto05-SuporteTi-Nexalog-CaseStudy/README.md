<div align="center">

# NexaLog Case Study

<img src="./src/assets/CapaProjeto.png" alt="Capa"/>

Uma landing page interativa e responsiva que apresenta, passo a passo, o atendimento técnico do chamado fictício **INC-2026-0042** da NexaLog Soluções Administrativas.

Projeto desenvolvido por **Gabriel Carlos de Souza** como case demonstrativo de suporte técnico, documentação de incidentes e experiência web em React.

**Landing Page:** https://suporteestudo.vercel.app/

**Vídeo Explicativo:** https://vimeo.com/1251276822

</div>

<div align="center">

## 📖 Sobre o projeto

O **NexaLog Case Study** transforma um cenário avaliativo de suporte de TI em uma experiência navegável, organizada e visualmente consistente.

A aplicação acompanha a investigação desde a abertura do chamado até o encerramento, separando coleta N0, triagem N1, inspeção N2, evidências técnicas, condições encontradas e validação da solução.

Todo o cenário utiliza dados fictícios. Horários, endereços, evidências e registros são parte de uma simulação controlada.

## 🔄 Estrutura da experiência

</div>

```text
Apresentação
     ↓
Vídeo ilustrativo
     ↓
Resumo do chamado
     ↓
Atendimento interativo
     ↓
Relatório técnico completo
```

<div align="center">

## ✨ Funcionalidades

Apresentação centralizada com identidade visual da Breezelab;<br>
Vídeo incorporado do Vimeo como referência ilustrativa do case;<br>
Resumo operacional do incidente em cards com fundo #00ffCC;<br>
Terminal interativo com progressão pelas etapas N0 → N1 → N2;<br>
Cards diagnósticos com efeito flip e resumo da solução no verso;<br>
Relatório técnico completo com índice e modo de impressão;<br>
Índice geral de navegação entre seções e etapas;<br>
Animações leves acionadas ao dar scroll;<br>
Layout responsivo para desktop e dispositivos móveis.

## 🏗 Arquitetura

</div>

| Local | Responsabilidade |
| --- | --- |
| `src/main.tsx` | Inicialização da aplicação React |
| `src/App.tsx` | Estrutura principal e navegação entre seções |
| `src/components/` | Hero, vídeo, resumo, atendimento, relatório e índice |
| `src/data/caseData.ts` | Metadados, diagnóstico, evidências e dados do case |
| `src/data/quizQuestions.ts` | Banco de questões técnicas |
| `src/utils/quizEngine.ts` | Regras e seleção das questões |
| `src/assets/` | Identidade visual e recursos da interface |
| `src/index.css` | Sistema visual, responsividade e animações |

<div align="center">

## 🛠 Tecnologias

React 19;<br>
TypeScript;<br>
Vite;<br>
Lucide React;<br>
CSS responsivo;<br>
Git e GitHub.

## 🚀 Como executar

</div>

```bash
git clone https://github.com/Gaabs13/nexalog-case-study.git
cd nexalog-case-study
pnpm install
pnpm dev
```

<div align="center">

Para gerar a versão de produção:

</div>

```bash
pnpm build
pnpm preview
```

<div align="center">

## 🧪 Principais cenários demonstrados

Coleta estruturada do chamado N0;<br>
Triagem e investigação remota N1;<br>
Inspeção presencial N2;<br>
Verificação de suprimentos, papel, rede e driver;<br>
Identificação de quatro condições técnicas;<br>
Validação do restabelecimento em preto e branco e cores;<br>
Encerramento com evidências e procedimento operacional.

## 📁 Estrutura do repositório

</div>

```text
nexalog-case-study/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts
```

<div align="center">

## 🔐 Observação

Este projeto é uma demonstração fictícia criada para fins educacionais e avaliativos.

Não representa um ambiente operacional real, não contém dados reais de clientes e não substitui documentação oficial de fabricantes ou políticas institucionais de rede.

## 🔮 Melhorias futuras

Novas versões em inglês e português;<br>
Testes automatizados de componentes e navegação;<br>
Versão publicada em ambiente de demonstração;<br>
Conteúdo ampliado do relatório técnico;<br>
Mais recursos de acessibilidade e performance.

---

Desenvolvido por **Gabriel Carlos de Souza** para o projeto avaliativo da **SCtec — SCTEC Aperfeiçoar: Suporte de TI [T1]**.

**Breezelab** Studio

</div>
