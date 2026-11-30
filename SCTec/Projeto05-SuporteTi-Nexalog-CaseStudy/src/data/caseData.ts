export type SupportLevel = 'N0' | 'N1' | 'N1 → N2' | 'N2';

export type ProcedureStatus = 'concluido' | 'identificado' | 'preparacao' | 'inconclusivo' | 'validado';

export interface DialogueMessage {
  id: string;
  sender: 'Mariana (Administração)' | 'Atendente N0' | 'Suporte N1' | 'Técnico N2' | 'Sistema / ITSM';
  roleTag: 'USUÁRIA' | 'N0' | 'N1' | 'N2' | 'ITSM';
  timestamp: string;
  content: string;
  channel?: string;
  isExactDocumentQuote?: boolean;
}

export interface TechnicalAction {
  id: string;
  label: string;
  detail: string;
  status: ProcedureStatus;
  category: 'Física' | 'Suprimentos' | 'Fila (Operacional)' | 'Rede' | 'Software / Driver' | 'Triagem' | 'Validação';
}

export interface EvidenceRecord {
  id: string;
  title: string;
  timestamp: string;
  responsible: string;
  stageRef: string;
  description: string;
  resultOrDecision: string;
  relatedHypothesis: string;
  objective: string;
}

export interface DiagnosticStage {
  stepNumber: number;
  id: string;
  shortTitle: string;
  title: string;
  timestamp: string;
  level: SupportLevel;
  phaseBadge: string;
  hypothesis: string;
  testPerformed: string;
  observedResult: string;
  technicalDecision: string;
  messages: DialogueMessage[];
  technicalNotes: string[];
  procedures: TechnicalAction[];
  evidenceIds: string[];
  reportSectionRefs: string[];
  handoffInfo?: {
    from: string;
    to: string;
    reason: string;
    preservedItems: string[];
  };
}

export interface TimelineEntry {
  time: string;
  level: SupportLevel;
  activity: string;
  result: string;
}

export interface ReportSection {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
}

export const CASE_METADATA = {
  brand: 'BREEZELAB',
  contextLabel: 'PROJETO AVALIATIVO SCTEC APERFEIÇOAR — SUPORTE DE TI [T1]',
  caseId: 'INC-2026-0042',
  company: 'NexaLog Soluções Administrativas',
  companyShort: 'NexaLog',
  date: '28/11/2026',
  author: 'Gabriel Carlos de Souza',
  status: 'Resolvido na simulação',
  initialStatus: 'Aberto',
  serviceType: 'Suporte técnico a equipamento de impressão em rede',
  levels: 'N0 → N1 → N2',
  classification: 'Incidente — Equipamento / Conectividade / Suprimentos / Software',
  requester: 'Mariana — Departamento Administrativo (usuária fictícia)',
  equipment: 'Impressora multifuncional conectada à rede interna (modelo não especificado)',
  assetId: 'IMP-ADM-01',
  location: 'Sala 02 — Ilha Central do Departamento Administrativo',
  initialSymptom: 'Indicador luminoso vermelho no painel (no lugar da luz verde habitual) e impossibilidade de realizar impressões',
  impact: 'Alto (contexto fictício) — equipamento compartilhado indisponível, atrasando documentos administrativos com prazo no dia',
  urgency: 'Alta',
  priority: 'P2 — Alta (classificação ilustrativa para a simulação)',
  popCode: 'POP-IMP-001',
  vimeoUrl: 'https://vimeo.com/1251276822?share=copy&fl=sv&fe=ci',
  vimeoEmbedUrl: 'https://player.vimeo.com/video/1251276822',
  simulationNotice:
    'Este projeto descreve um cenário simulado em ambiente controlado, com dados fictícios, horários ilustrativos, endereçamento de demonstração e evidências sintéticas (SIMULAÇÃO — DADOS FICTÍCIOS). Não representa registro operacional real nem substitui documentação oficial de fabricante ou política institucional de rede.',
};

export const CASE_SUMMARY_CARDS = [
  {
    key: 'contexto',
    label: 'Contexto do atendimento',
    value: 'NexaLog Soluções Administrativas · Departamento Administrativo (Sala 02 — Ilha Central)',
    detail:
      'Incidente INC-2026-0042 registrado às 09:00 de 28/11/2026 pela colaboradora Mariana, afetando a rotina compartilhada do setor com documentos de prazo definido no dia.',
  },
  {
    key: 'equipamento',
    label: 'Equipamento envolvido',
    value: 'Impressora multifuncional compartilhada em rede (IMP-ADM-01)',
    detail:
      'Modelo comercial não especificado na simulação; conectada à rede interna e utilizada por diferentes integrantes do Departamento Administrativo.',
  },
  {
    key: 'sintoma',
    label: 'Sintoma inicial relatado',
    value: 'Indicador luminoso vermelho substituindo o sinal verde habitual',
    detail:
      'Equipamento permanecia energizado, mas não respondia às tentativas de impressão desde aproximadamente 08h45, sem código numérico legível no painel.',
  },
  {
    key: 'objetivo',
    label: 'Objetivo do suporte',
    value: 'Conduzir investigação progressiva N0 → N1 → N2 sem presunção prematura',
    detail:
      'Qualificar o incidente na coleta inicial, avaliar alcance remoto no N1 e inspecionar presencialmente camadas físicas, de suprimentos, rede e software no N2.',
  },
  {
    key: 'resultado',
    label: 'Resultado esperado',
    value: 'Restabelecimento validado em P&B e cores + documentação reutilizável',
    detail:
      'Confirmar cada condição isoladamente, validar a impressão pela própria usuária, orientar preventivamente e formalizar evidências (E01–E10, E04-A) e POP-IMP-001.',
  },
];

export const ROOT_CONDITIONS_VS_OPERATIONAL = {
  initialSymptom: {
    title: 'Sintoma inicial observado',
    description:
      'Luz vermelha no painel no lugar do indicador verde de prontidão e ausência de resposta às impressões. Tratado apenas como sinal de alerta — não permite determinar isoladamente a causa.',
  },
  conditions: [
    {
      index: '01',
      title: 'Nível insuficiente do cartucho',
      layer: 'Suprimentos (Física)',
      evidence: 'E04',
      summary: 'Nível crítico (< 5% estimado) apontado pelo sistema e confirmado no compartimento; substituído por cartucho compatível.',
      solution: 'Substituir o cartucho crítico por uma unidade compatível e validar seu reconhecimento pelo equipamento antes dos testes seguintes.',
    },
    {
      index: '02',
      title: 'Papel preso no mecanismo de alimentação',
      layer: 'Alimentação de papel (Física)',
      evidence: 'E04-A',
      summary: 'Folha A4 parcialmente tracionada e dobrada entre a bandeja de entrada e o conjunto fusor/roletes, bloqueando o mecanismo.',
      solution: 'Remover cuidadosamente o papel preso, seguir o sentido de saída indicado pelo fabricante e conferir roletes e bandeja antes de continuar.',
    },
    {
      index: '03',
      title: 'Conflito de endereço IP',
      layer: 'Conectividade (Rede)',
      evidence: 'E05 / E06',
      summary: 'Impressora configurada em 192.168.10.50 (ilustrativo) em duplicidade com outro equipamento na sub-rede 192.168.10.0/24; corrigida com autorização para 192.168.10.51.',
      solution: 'Validar a disponibilidade do endereço, corrigir a configuração para 192.168.10.51 dentro da política da rede e confirmar a comunicação.',
    },
    {
      index: '04',
      title: 'Driver genérico ou legado',
      layer: 'Software / Estação de trabalho',
      evidence: 'E07 / E08',
      summary: 'Driver legado comprometia interpretação de comandos e causou formatação incorreta após o restabelecimento da rede; atualizado para driver oficial compatível.',
      solution: 'Remover o driver legado, instalar a versão oficial compatível com o modelo e o sistema operacional e validar a impressão.',
    },
  ],
  operationalQueue: {
    title: 'Fila de impressão acumulada (Condição operacional decorrente)',
    evidence: 'E04',
    description:
      'Foram identificados 7 trabalhos pendentes/em erro gerados entre 08:46 e 09:10. A fila acumulada representa uma consequência operacional das tentativas anteriores — não uma quinta causa-raiz independente. Sua limpeza controlada preparou o ambiente para testes sem interferência de tarefas antigas.',
  },
};

export const EVIDENCES: EvidenceRecord[] = [
  {
    id: 'E01',
    title: 'Registro inicial do chamado',
    timestamp: '28/11/2026 — 09:00',
    responsible: 'Atendente N0',
    stageRef: 'Abertura e classificação (Seção 4.1)',
    objective: 'Demonstrar o sintoma e o impacto informado',
    relatedHypothesis: 'Sintoma inicial e abrangência',
    description:
      'Registro de abertura do chamado INC-2026-0042 para a NexaLog Soluções Administrativas (Depto. Administrativo), solicitante Mariana, ativo IMP-ADM-01, sintoma inicial de indicador luminoso vermelho no painel e impossibilidade de imprimir relatórios com prazo no dia.',
    resultOrDecision: 'Incidente registrado e encaminhado à coleta estruturada N0 sem atribuição prematura de causa.',
  },
  {
    id: 'E02',
    title: 'Ficha de coleta N0',
    timestamp: '28/11/2026 — 09:05',
    responsible: 'Atendente N0',
    stageRef: 'Triagem inicial (Seção 6.1)',
    objective: 'Demonstrar a coleta estruturada de informações',
    relatedHypothesis: 'Sintoma inicial e abrangência',
    description:
      'Coleta estruturada registrando localização (Sala 02 — Ilha Central do Depto. Administrativo), início aproximado às 08h45, LED vermelho aceso sem código numérico legível relatado, uso compartilhado pelo setor, ausência de impressora substituta na sala e confirmação de energia/ligação básica.',
    resultOrDecision: 'Informações suficientes documentadas; encaminhado para análise remota N1 às 09:15.',
  },
  {
    id: 'E03',
    title: 'Registro do estado do equipamento',
    timestamp: '28/11/2026 — 09:50',
    responsible: 'Técnico N2',
    stageRef: 'Inspeção presencial inicial — sintoma visual (Seção 6.3)',
    objective: 'Documentar a condição inicial apresentada',
    relatedHypothesis: 'Sintoma inicial e abrangência',
    description:
      'Registro sintético do painel e conexões: equipamento energizado (Power LED: Verde), indicador de status/alerta em vermelho fixo e cabo de rede conectado com link ativo, porém sem resposta aos comandos de impressão.',
    resultOrDecision: 'Sintoma confirmado presencialmente; optou-se por inspeção progressiva de suprimentos, caminho de papel, fila, rede e driver.',
  },
  {
    id: 'E04',
    title: 'Registro de suprimento e fila',
    timestamp: '28/11/2026 — 10:00',
    responsible: 'Técnico N2',
    stageRef: 'Diagnóstico 1 e preparação de fila (Seções 6.4 e 6.5)',
    objective: 'Demonstrar as condições encontradas na inspeção',
    relatedHypothesis: 'Cartucho insuficiente / Fila acumulada',
    description:
      'Registro sintético apontando nível de cartucho crítico/insuficiente (< 5% estimado) e 7 trabalhos pendentes/em erro na fila de impressão gerados entre 08:46 e 09:10.',
    resultOrDecision:
      'Limpeza controlada dos trabalhos antigos da fila e substituição do cartucho por unidade compatível (executadas a partir das 10:10).',
  },
  {
    id: 'E04-A',
    title: 'Registro específico de obstrução física — papel preso',
    timestamp: '28/11/2026 — 10:20',
    responsible: 'Técnico N2',
    stageRef: 'Diagnóstico 2 — Papel preso (Seção 6.6 / Anexo D)',
    objective: 'Documentar a obstrução no mecanismo de alimentação',
    relatedHypothesis: 'Papel preso',
    description:
      'Registro complementar específico da inspeção física identificando folha A4 parcialmente tracionada e dobrada no compartimento interno de tracionamento entre a bandeja de entrada e o conjunto fusor/roletes.',
    resultOrDecision:
      'Remoção cuidadosa no sentido de saída do papel sem uso de objetos metálicos ou perfurantes, inspeção dos roletes e realinhamento da bandeja (conferido até 10:30).',
  },
  {
    id: 'E05',
    title: 'Registro do conflito de IP',
    timestamp: '28/11/2026 — 10:40',
    responsible: 'Técnico N2',
    stageRef: 'Diagnóstico 3 — Conflito de endereço IP (Seção 6.7)',
    objective: 'Demonstrar a inconsistência de endereçamento',
    relatedHypothesis: 'Conflito de IP',
    description:
      'Comparação ilustrativa na rede 192.168.10.0/24 (gateway 192.168.10.1): impressora configurada inicialmente em 192.168.10.50 com intermitência/conflito de endereçamento e identificação do endereço candidato 192.168.10.51 após verificação de disponibilidade e compatibilidade com a política da simulação.',
    resultOrDecision:
      'Conflito registrado e aplicada alteração para 192.168.10.51 com autorização/verificação prevista no cenário simulado (10:50).',
  },
  {
    id: 'E06',
    title: 'Registro da comunicação após correção',
    timestamp: '28/11/2026 — 10:50',
    responsible: 'Técnico N2',
    stageRef: 'Validação de conectividade (Seções 6.7 e 10.2)',
    objective: 'Demonstrar a recuperação da conectividade',
    relatedHypothesis: 'Comunicação recuperada',
    description:
      'Verificação da interface de rede em 192.168.10.51 e teste de comunicação entre estação de trabalho e impressora na simulação, sem perda de pacotes.',
    resultOrDecision:
      'Conectividade restabelecida; o teste de impressão em seguida (11:00) chegou ao equipamento, mas revelou falha de formatação, direcionando para o driver.',
  },
  {
    id: 'E07',
    title: 'Registro das propriedades do driver anterior',
    timestamp: '28/11/2026 — 11:05',
    responsible: 'Técnico N2',
    stageRef: 'Diagnóstico 4 — Driver genérico ou legado (Seção 6.8)',
    objective: 'Demonstrar a configuração inadequada',
    relatedHypothesis: 'Driver inadequado',
    description:
      'Consulta às propriedades da impressora na estação de trabalho apontando driver genérico ou de série/modelo legado (Driver Legado/Genérico — Simulação), divergente do equipamento multifuncional.',
    resultOrDecision:
      'Configuração inadequada confirmada como hipótese para a distorção de formatação observada às 11:00; avançou-se para substituição.',
  },
  {
    id: 'E08',
    title: 'Registro do driver compatível instalado',
    timestamp: '28/11/2026 — 11:15',
    responsible: 'Técnico N2',
    stageRef: 'Tratamento do driver (Seções 6.8 e 9.5)',
    objective: 'Demonstrar a correção da configuração',
    relatedHypothesis: 'Driver compatível',
    description:
      'Instalação de pacote de driver oficial compatível com o modelo e o sistema operacional (Driver Oficial Compatível — Simulação), preservando a porta TCP/IP (192.168.10.51) e a fila limpa.',
    resultOrDecision: 'Driver atualizado na simulação; ambiente liberado para os testes funcionais.',
  },
  {
    id: 'E09',
    title: 'Teste de impressão em preto e branco',
    timestamp: '28/11/2026 — 11:30',
    responsible: 'Técnico N2',
    stageRef: 'Validação funcional — modo monocromático (Seções 10.3 e 10.4)',
    objective: 'Demonstrar o funcionamento após as correções',
    relatedHypothesis: 'Impressão em preto e branco',
    description: 'Envio de documento/página de teste em preto e branco para o equipamento após as intervenções.',
    resultOrDecision: 'Impressão concluída sem erros, com nitidez e formatação adequadas (Satisfatório).',
  },
  {
    id: 'E10',
    title: 'Teste de impressão em cores',
    timestamp: '28/11/2026 — 11:30',
    responsible: 'Técnico N2',
    stageRef: 'Validação funcional — modo colorido (Seções 10.3 e 10.4)',
    objective: 'Demonstrar o funcionamento do modo colorido',
    relatedHypothesis: 'Impressão em cores',
    description: 'Envio de documento/página de teste com elementos coloridos para validação do processamento em cores.',
    resultOrDecision:
      'Impressão concluída com fidelidade e formatação íntegra (Satisfatório); encaminhado para validação da usuária às 11:45.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  { time: '09:00', level: 'N0', activity: 'Abertura do chamado', result: 'Incidente registrado' },
  { time: '09:05', level: 'N0', activity: 'Coleta de informações iniciais', result: 'Sintomas e impacto documentados' },
  { time: '09:15', level: 'N1', activity: 'Análise do chamado', result: 'Necessidade de investigação identificada' },
  { time: '09:25', level: 'N1', activity: 'Investigação remota', result: 'Causa não determinada remotamente' },
  { time: '09:35', level: 'N1 → N2', activity: 'Escalonamento e transferência', result: 'Atendimento presencial solicitado' },
  { time: '09:50', level: 'N2', activity: 'Inspeção presencial inicial', result: 'Avaliação física iniciada' },
  { time: '10:00', level: 'N2', activity: 'Consulta às propriedades e ao estado do equipamento', result: 'Condições de suprimento e fila identificadas' },
  { time: '10:10', level: 'N2', activity: 'Preparação da fila e substituição do cartucho', result: 'Condição de suprimento tratada' },
  { time: '10:20', level: 'N2', activity: 'Inspeção e remoção de papel preso', result: 'Obstrução física tratada' },
  { time: '10:30', level: 'N2', activity: 'Verificação da bandeja e alimentação', result: 'Caminho de alimentação conferido' },
  { time: '10:40', level: 'N2', activity: 'Investigação de conectividade e IP', result: 'Conflito de endereço identificado' },
  { time: '10:50', level: 'N2', activity: 'Correção de configuração de rede', result: 'Comunicação restabelecida' },
  { time: '11:00', level: 'N2', activity: 'Teste inicial de impressão', result: 'Resultado com formatação incorreta' },
  { time: '11:05', level: 'N2', activity: 'Investigação do driver', result: 'Driver genérico/legado identificado' },
  { time: '11:15', level: 'N2', activity: 'Atualização do driver', result: 'Software compatível instalado na simulação' },
  { time: '11:30', level: 'N2', activity: 'Testes em preto e branco e em cores', result: 'Impressões de validação realizadas' },
  { time: '11:45', level: 'N2', activity: 'Validação com a usuária', result: 'Serviço confirmado como funcional' },
  { time: '11:50', level: 'N2', activity: 'Encerramento', result: 'Chamado resolvido na simulação' },
];

export const DIAGNOSTIC_STAGES: DiagnosticStage[] = [
  {
    stepNumber: 1,
    id: 'etapa-01',
    shortTitle: 'Abertura e relato inicial',
    title: 'Recebimento da solicitação e identificação inicial',
    timestamp: '09:00',
    level: 'N0',
    phaseBadge: 'ABERTURA · N0',
    hypothesis: 'O equipamento compartilhado apresenta sinal de alerta (indicador vermelho) e interrupção do serviço de impressão.',
    testPerformed: 'Registro formal da ocorrência e identificação do ativo (IMP-ADM-01) e do impacto operacional.',
    observedResult: 'Equipamento ligado, indicador vermelho no painel e impossibilidade de imprimir relatórios com prazo no dia.',
    technicalDecision: 'Registrar o incidente INC-2026-0042 e aplicar coleta estruturada N0 sem atribuição prematura de causa.',
    messages: [
      {
        id: 'm-01-1',
        sender: 'Mariana (Administração)',
        roleTag: 'USUÁRIA',
        timestamp: '09:00',
        channel: 'Portal / Atendimento N0',
        content:
          'A impressora multifuncional compartilhada do Departamento Administrativo está com uma luz vermelha acesa no lugar da luz verde habitual e não está realizando as impressões que precisamos para hoje.',
      },
      {
        id: 'm-01-2',
        sender: 'Atendente N0',
        roleTag: 'N0',
        timestamp: '09:00',
        channel: 'Portal / Atendimento N0',
        content:
          'Solicitação registrada no chamado INC-2026-0042 (ativo IMP-ADM-01). Como o indicador vermelho sinaliza apenas um alerta inicial, vou encaminhar uma ficha de identificação N0 com perguntas observacionais — sem exigir nenhum procedimento técnico da sua parte.',
      },
    ],
    technicalNotes: [
      'A usuária não possuía conhecimento técnico para distinguir se a ocorrência vinha do equipamento, dos suprimentos, do papel ou da rede.',
      'Objetivo da etapa N0: reunir informações suficientes para qualificar o incidente sem transferir responsabilidade técnica à colaboradora.',
    ],
    procedures: [
      {
        id: 'p-01-1',
        label: 'Abertura do chamado INC-2026-0042',
        detail: 'Identificação da solicitante (Mariana), setor (Depto. Administrativo) e equipamento compartilhado (IMP-ADM-01).',
        status: 'concluido',
        category: 'Triagem',
      },
    ],
    evidenceIds: ['E01'],
    reportSectionRefs: ['Seção 1', 'Seção 4.1', 'Seção 6.1'],
  },
  {
    stepNumber: 2,
    id: 'etapa-02',
    shortTitle: 'Ficha de coleta N0',
    title: 'Coleta estruturada de informações observacionais',
    timestamp: '09:05',
    level: 'N0',
    phaseBadge: 'COLETA N0',
    hypothesis: 'Informações visuais do painel, horário de início, alcance entre usuários e energia básica qualificam o contexto antes da triagem.',
    testPerformed: 'Aplicação da ficha padronizada N0 junto à solicitante e envio da comunicação formal de abertura.',
    observedResult:
      'Localização: Sala 02 — Ilha Central. Início aproximado: 08h45. LED vermelho aceso sem código numérico legível, uso compartilhado pelo setor, sem impressora substituta na sala e energia básica confirmada.',
    technicalDecision: 'Encaminhar os dados estruturados para triagem técnica N1 às 09:15 e confirmar retorno previsto até às 09h35.',
    messages: [
      {
        id: 'm-02-1',
        sender: 'Mariana (Administração)',
        roleTag: 'USUÁRIA',
        timestamp: '09:04',
        channel: 'Ficha N0',
        content:
          'O equipamento fica na Sala 02 (Ilha Central). O problema começou por volta das 08h45. O LED vermelho está aceso sem nenhum código numérico legível no painel, há papel na bandeja, a energia está ligada e não temos outra impressora na sala para o setor.',
      },
      {
        id: 'm-02-2',
        sender: 'Atendente N0',
        roleTag: 'N0',
        timestamp: '09:05',
        channel: 'E-mail / Portal (N0)',
        isExactDocumentQuote: true,
        content:
          'Olá, Mariana. O chamado INC-2026-0042 foi registrado para investigar a indisponibilidade da impressora compartilhada do Departamento Administrativo. Realizamos a coleta inicial e encaminhamos para análise técnica. Retornaremos com uma atualização até às 09h35.',
      },
    ],
    technicalNotes: [
      'Impacto classificado como alto no contexto fictício por atingir equipamento compartilhado e atividade administrativa com prazo definido (prioridade ilustrativa P2 — Alta).',
      'Comunicação de abertura (Seção 5.2) registrada exatamente conforme o modelo do relatório.',
    ],
    procedures: [
      {
        id: 'p-02-1',
        label: 'Preenchimento da ficha N0',
        detail: '10 pontos verificados: solicitante, localização, descrição, horário inicial, painel, códigos, usuários afetados, alternativa, urgência e contato.',
        status: 'concluido',
        category: 'Triagem',
      },
    ],
    evidenceIds: ['E02'],
    reportSectionRefs: ['Seção 4.3–4.5', 'Seção 5.2', 'Seção 6.1'],
  },
  {
    stepNumber: 3,
    id: 'etapa-03',
    shortTitle: 'Triagem N1 e handoff',
    title: 'Triagem remota N1 e escalonamento para N2',
    timestamp: '09:15 – 09:35',
    level: 'N1 → N2',
    phaseBadge: 'TRIAGEM N1 → N2',
    hypothesis: 'O problema pode ser diagnosticado remotamente ou envolve múltiplas condições (físicas e de rede) fora da alçada do N1.',
    testPerformed: 'Verificações remotas compatíveis com N1: estado no sistema operacional, pendências na fila, disponibilidade na estação e comunicação.',
    observedResult:
      'Investigação remota inconclusiva. O indicador vermelho pode permanecer aceso ou piscar conforme o fabricante, exigindo inspeção física e possíveis ajustes de rede/driver fora da alçada N1.',
    technicalDecision:
      'Escalonar o chamado para atendimento presencial N2 às 09:35 com handoff completo, informando nova atualização à usuária às 10h00.',
    messages: [
      {
        id: 'm-03-1',
        sender: 'Suporte N1',
        roleTag: 'N1',
        timestamp: '09:25',
        channel: 'Análise Técnica N1',
        content:
          'As verificações remotas não permitem determinar a causa com segurança. A presença do indicador vermelho sem prontidão verde não é suficiente para concluir qual componente falhou, e há possibilidade de problemas simultâneos entre componentes físicos e comunicação de rede.',
      },
      {
        id: 'm-03-2',
        sender: 'Suporte N1',
        roleTag: 'N1',
        timestamp: '09:35',
        channel: 'E-mail / Portal (N1)',
        isExactDocumentQuote: true,
        content:
          'Mariana, a análise inicial confirmou que o problema não pôde ser determinado com segurança apenas por acesso remoto. Como há indicação de possível condição física no equipamento, o atendimento foi encaminhado para inspeção presencial pelo N2. Nossa próxima atualização ocorrerá às 10h00 (com avaliação inicial em andamento a partir das 09h50), após a verificação inicial do equipamento.',
      },
    ],
    technicalNotes: [
      'Escalonamento não representa falha do N1, mas aplicação rigorosa dos limites de autorização.',
      'N3 não foi acionado neste momento nem posteriormente, pois não houve indício de defeito de placa, firmware ou infraestrutura central.',
    ],
    procedures: [
      {
        id: 'p-03-1',
        label: 'Investigação remota N1',
        detail: 'Checagem de estado, fila, disponibilidade e comunicação — inconclusiva quanto à causa raiz.',
        status: 'inconclusivo',
        category: 'Triagem',
      },
      {
        id: 'p-03-2',
        label: 'Handoff formal N1 → N2',
        detail: 'Transferência de sintoma, impacto, coleta da usuária, verificações realizadas e hipóteses abertas.',
        status: 'concluido',
        category: 'Triagem',
      },
    ],
    handoffInfo: {
      from: 'Equipe N1 (Interno ITSM)',
      to: 'Equipe N2 (Atendimento Presencial)',
      reason: 'Necessidade de inspeção física, manipulação de suprimentos e possíveis alterações de configuração fora da alçada do N1.',
      preservedItems: [
        'Chamado INC-2026-0042 · Ativo IMP-ADM-01 (Depto. Administrativo)',
        'Sintomas: indicador luminoso vermelho e impossibilidade de imprimir',
        'Solicitação ao N2: verificar suprimentos, alimentação de papel, fila, conectividade, IP e driver',
        'Próxima atualização prevista para a usuária: 10h00',
      ],
    },
    evidenceIds: ['E01', 'E02'],
    reportSectionRefs: ['Seção 3.4', 'Seção 5.3–5.4', 'Seção 6.2', 'Seção 8.1–8.2'],
  },
  {
    stepNumber: 4,
    id: 'etapa-04',
    shortTitle: 'Inspeção física N2',
    title: 'Atendimento presencial N2 — painel e conexões externas',
    timestamp: '09:50',
    level: 'N2',
    phaseBadge: 'PRESENCIAL · N2',
    hypothesis: 'Falha de alimentação elétrica, desconexão física de cabos ou alerta específico no painel explicam a indisponibilidade.',
    testPerformed: 'Observação direta dos indicadores luminosos e inspeção externa da alimentação elétrica, encaixes e cabo de rede.',
    observedResult:
      'Power LED verde (equipamento energizado), indicador de status/alerta em vermelho fixo (sem luz verde habitual de prontidão) e cabo de rede conectado com link ativo, sem desconexões.',
    technicalDecision:
      'Com conexões físicas íntegras, prosseguir a investigação no computador conectado em Dispositivos e Impressoras.',
    messages: [
      {
        id: 'm-04-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '09:50',
        channel: 'Atendimento Presencial',
        content:
          'Confirmei presencialmente o indicador de alerta em vermelho fixo sem o verde habitual de prontidão. O equipamento está energizado (Power LED verde) e os cabos de energia e rede estão devidamente encaixados, com link ativo.',
      },
      {
        id: 'm-04-2',
        sender: 'Mariana (Administração)',
        roleTag: 'USUÁRIA',
        timestamp: '09:52',
        channel: 'Atendimento Presencial',
        content:
          'Mesmo com os cabos conectados, sempre que enviamos um documento do computador nada chega a ser impresso.',
      },
    ],
    technicalNotes: [
      'A inspeção é conduzida de forma progressiva, evitando alterações simultâneas que dificultem saber qual intervenção produziu cada efeito.',
      'Limitação documental registrada: como fabricante e modelo não foram especificados, o significado definitivo do LED vermelho deve ser conferido no manual em ambiente real.',
    ],
    procedures: [
      {
        id: 'p-04-1',
        label: 'Inspeção do painel de estado',
        detail: 'Power LED verde confirmado; indicador de status/alerta em vermelho fixo.',
        status: 'identificado',
        category: 'Física',
      },
      {
        id: 'p-04-2',
        label: 'Conferência elétrica e cabos de rede',
        detail: 'Encaixes, integridade aparente e posicionamento corretos; link de rede ativo.',
        status: 'concluido',
        category: 'Física',
      },
    ],
    evidenceIds: ['E03'],
    reportSectionRefs: ['Seção 3.3', 'Seção 6.3', 'Seção 7.3 (E03)'],
  },
  {
    stepNumber: 5,
    id: 'etapa-05',
    shortTitle: 'Dispositivos e Impressoras',
    title: 'Verificação no sistema operacional — indícios de cartucho e fila',
    timestamp: '10:00',
    level: 'N2',
    phaseBadge: 'SISTEMA · N2',
    hypothesis: 'O sistema operacional registra status de suprimentos, fila pendente ou parâmetros de porta/IP associados ao bloqueio.',
    testPerformed: 'Acesso a Dispositivos e Impressoras no Windows para consultar identificação, propriedades, porta/IP, suprimentos e fila de impressão.',
    observedResult:
      'Dois indícios iniciais relevantes: (1) nível do cartucho muito abaixo do esperado (< 5% estimado); (2) fila acumulada com 7 trabalhos pendentes/em erro gerados entre 08:46 e 09:10.',
    technicalDecision:
      'Registrar duas frentes imediatas — preparar a fila (removendo tarefas antigas) e tratar o suprimento — antes de novos testes.',
    messages: [
      {
        id: 'm-05-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:00',
        channel: 'Estação de Trabalho · Windows',
        content:
          'Em Dispositivos e Impressoras identifiquei dois pontos imediatos: o nível do cartucho está crítico (< 5% estimado) e há 7 documentos acumulados em erro/pendência na fila desde as 08:46.',
      },
    ],
    technicalNotes: [
      'A fila acumulada é efeito das tentativas anteriores durante a falha — não uma causa-raiz independente.',
      'A presença da fila extensa associada ao alerta no painel reforçou a necessidade de inspecionar também o mecanismo interno de alimentação.',
    ],
    procedures: [
      {
        id: 'p-05-1',
        label: 'Consulta em Dispositivos e Impressoras',
        detail: 'Verificados estado, propriedades, porta de comunicação, IP, suprimentos e fila.',
        status: 'concluido',
        category: 'Software / Driver',
      },
      {
        id: 'p-05-2',
        label: 'Indício 1: Cartucho crítico (< 5%)',
        detail: 'Nível indicado pelo sistema abaixo do esperado para operação normal.',
        status: 'identificado',
        category: 'Suprimentos',
      },
      {
        id: 'p-05-3',
        label: 'Indício 2: 7 trabalhos na fila',
        detail: 'Solicitações acumuladas entre 08:46 e 09:10 aguardando processamento.',
        status: 'identificado',
        category: 'Fila (Operacional)',
      },
    ],
    evidenceIds: ['E04'],
    reportSectionRefs: ['Seção 2.1', 'Seção 6.4–6.5', 'Seção 7.3 (E04)'],
  },
  {
    stepNumber: 6,
    id: 'etapa-06',
    shortTitle: 'Limpeza da fila e cartucho',
    title: 'Preparação da fila de impressão e substituição do cartucho',
    timestamp: '10:10',
    level: 'N2',
    phaseBadge: 'INTERVENÇÃO 01 · N2',
    hypothesis: 'Trabalhos antigos interferirão nos próximos testes e o cartucho com nível crítico impede operação normal.',
    testPerformed: 'Limpeza controlada dos 7 trabalhos antigos da fila e substituição do cartucho por unidade compatível, verificando reconhecimento no sistema.',
    observedResult: 'Fila limpa para testes controlados e novo cartucho compatível instalado e devidamente reconhecido pelo equipamento.',
    technicalDecision:
      'Considerar a limpeza da fila apenas como preparação de ambiente e a troca do cartucho como tratamento da Condição 1 — sem presumir resolução integral antes de inspecionar o papel.',
    messages: [
      {
        id: 'm-06-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:10',
        channel: 'Atendimento Presencial',
        content:
          'Limpei os 7 trabalhos acumulados na fila para evitar que solicitações antigas interfiram nos próximos testes e substituí o cartucho por uma unidade compatível, já reconhecida pelo sistema.',
      },
      {
        id: 'm-06-2',
        sender: 'Mariana (Administração)',
        roleTag: 'USUÁRIA',
        timestamp: '10:12',
        channel: 'Atendimento Presencial',
        content:
          'Ótimo. Agora com o cartucho novo ela já volta a imprimir normalmente?',
      },
      {
        id: 'm-06-3',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:13',
        channel: 'Atendimento Presencial',
        content:
          'Ainda não podemos concluir só pela troca do suprimento. Precisamos inspecionar a bandeja e o caminho interno de alimentação de papel antes de testar a impressão.',
      },
    ],
    technicalNotes: [
      'A limpeza da fila não foi tratada como correção definitiva da causa raiz, mas como preparação para testes em condições controladas.',
      'A seleção de suprimento deve respeitar estritamente a compatibilidade técnica com o modelo do equipamento.',
    ],
    procedures: [
      {
        id: 'p-06-1',
        label: 'Limpeza controlada da fila de impressão',
        detail: 'Remoção dos 7 trabalhos antigos pendentes/em erro para evitar interferência na validação.',
        status: 'preparacao',
        category: 'Fila (Operacional)',
      },
      {
        id: 'p-06-2',
        label: 'Substituição por cartucho compatível',
        detail: 'Condição 1 tratada: componente instalado e reconhecimento conferido no equipamento/sistema.',
        status: 'concluido',
        category: 'Suprimentos',
      },
    ],
    evidenceIds: ['E04'],
    reportSectionRefs: ['Seção 6.4', 'Seção 6.5', 'Seção 9.1', 'Seção 9.3'],
  },
  {
    stepNumber: 7,
    id: 'etapa-07',
    shortTitle: 'Remoção de papel preso',
    title: 'Inspeção do caminho de alimentação e remoção de obstrução',
    timestamp: '10:20 – 10:30',
    level: 'N2',
    phaseBadge: 'INTERVENÇÃO 02 · N2',
    hypothesis: 'Existe obstrução física no caminho de alimentação impedindo o funcionamento normal do mecanismo.',
    testPerformed: 'Inspeção da bandeja de entrada e do compartimento interno de tracionamento entre a bandeja e o conjunto fusor/roletes.',
    observedResult:
      'Identificada folha A4 parcialmente tracionada e dobrada no compartimento interno. Removida cuidadosamente no sentido de saída sem fragmentos nem danos aos roletes.',
    technicalDecision:
      'Confirmar Condição 2 (papel preso) tratada, realinhar a bandeja, orientar sobre abastecimento sem falta nem excesso de folhas e avançar para reteste de comunicação.',
    messages: [
      {
        id: 'm-07-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:20',
        channel: 'Atendimento Presencial',
        content:
          'Ao inspecionar o caminho interno de alimentação, encontrei uma folha A4 parcialmente tracionada e dobrada entre a bandeja de entrada e o conjunto fusor/roletes.',
      },
      {
        id: 'm-07-2',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:30',
        channel: 'Atendimento Presencial',
        content:
          'Removi o papel cuidadosamente no sentido de saída, sem utilizar objetos metálicos ou perfurantes, conferi que não restaram fragmentos nos roletes e reorganizei a bandeja. Recomendo manter as folhas alinhadas e sem excesso na bandeja para evitar novos tracionamentos irregulares.',
      },
    ],
    technicalNotes: [
      'Segurança física (Seção 11.4): nunca forçar compartimentos nem usar objetos que danifiquem roletes, sensores ou componentes internos.',
      'Com cartucho substituído e papel desobstruído, as condições físicas conhecidas foram tratadas.',
    ],
    procedures: [
      {
        id: 'p-07-1',
        label: 'Remoção cuidadosa de folha A4 presa',
        detail: 'Condição 2 tratada: folha retirada no sentido de saída entre bandeja e fusor/roletes.',
        status: 'concluido',
        category: 'Física',
      },
      {
        id: 'p-07-2',
        label: 'Conferência de roletes e bandeja',
        detail: 'Caminho livre de fragmentos; bandeja reabastecida e alinhada corretamente.',
        status: 'concluido',
        category: 'Física',
      },
    ],
    evidenceIds: ['E04-A'],
    reportSectionRefs: ['Seção 6.6', 'Seção 7.3 (E04-A)', 'Seção 9.2', 'Seção 11.4'],
  },
  {
    stepNumber: 8,
    id: 'etapa-08',
    shortTitle: 'Conflito de endereço IP',
    title: 'Reteste de comunicação e identificação de conflito de IP',
    timestamp: '10:40',
    level: 'N2',
    phaseBadge: 'REDE · N2',
    hypothesis: 'Mesmo após as correções físicas, uma falha na configuração de rede impede a comunicação previsível com o equipamento.',
    testPerformed: 'Nova tentativa de comunicação pela estação, retorno às propriedades de porta/IP e comparação com os registros da sub-rede interna.',
    observedResult:
      'O computador ainda apresentou dificuldade para se comunicar com a impressora. Na sub-rede ilustrativa 192.168.10.0/24 (gateway 192.168.10.1), o IP 192.168.10.50 estava em conflito com outro dispositivo conectado à rede.',
    technicalDecision:
      'Registrar Condição 3 (conflito de IP) e validar um endereço candidato livre e compatível com a política de endereçamento, reservas e DHCP.',
    messages: [
      {
        id: 'm-08-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:40',
        channel: 'Estação de Trabalho · Rede',
        content:
          'Mesmo após resolver o cartucho e o atolamento de papel, o computador continua com falha de comunicação com a impressora. Verificando a porta em Dispositivos e Impressoras e os registros da rede 192.168.10.0/24 (gateway 192.168.10.1), constatei que o IP 192.168.10.50 está em conflito com outro equipamento da rede interna.',
      },
    ],
    technicalNotes: [
      'Regra de segurança de rede (Seção 11.5): a escolha de um novo IP não deve ser feita apenas porque ele não responde a um teste de conectividade; é obrigatório consultar registros, reservas e configuração DHCP com autorização.',
      'Os endereços 192.168.10.0/24, 192.168.10.1, 192.168.10.50 e 192.168.10.51 são valores didáticos ilustrativos da simulação.',
    ],
    procedures: [
      {
        id: 'p-08-1',
        label: 'Reteste de comunicação pós-intervenção física',
        detail: 'Falha persistente comprovou que a indisponibilidade não era exclusivamente física.',
        status: 'identificado',
        category: 'Rede',
      },
      {
        id: 'p-08-2',
        label: 'Diagnóstico de duplicidade no IP 192.168.10.50',
        detail: 'Condição 3 identificada: outro equipamento utilizava o mesmo endereço na rede interna.',
        status: 'identificado',
        category: 'Rede',
      },
    ],
    evidenceIds: ['E05'],
    reportSectionRefs: ['Seção 6.7', 'Seção 7.3 (E05)', 'Seção 11.5'],
  },
  {
    stepNumber: 9,
    id: 'etapa-09',
    shortTitle: 'Correção de IP e reteste',
    title: 'Alteração autorizada de IP e teste inicial de impressão',
    timestamp: '10:50 – 11:00',
    level: 'N2',
    phaseBadge: 'CONECTIVIDADE · N2',
    hypothesis: 'Atribuir endereço IP disponível e reservado (192.168.10.51) restabelece a comunicação e permite validar a impressão.',
    testPerformed: 'Alteração do IP para 192.168.10.51 (com verificação de reservas/DHCP), atualização da porta de comunicação, teste de conectividade e envio de impressão de teste (11:00).',
    observedResult:
      'Comunicação pela rede restabelecida sem perda de pacotes (10:50). Porém, a impressão de teste às 11:00 saiu com resultado visual e formatação incorretos.',
    technicalDecision:
      'Confirmar recuperação de rede (E06) e abrir investigação sobre a configuração lógica de impressão (driver) diante da distorção visual.',
    messages: [
      {
        id: 'm-09-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '10:50',
        channel: 'Rede / Equipamento',
        content:
          'Após confirmar a disponibilidade e a reserva na política de endereçamento, alterei o IP da impressora para 192.168.10.51 e atualizei a porta na estação. A comunicação respondeu normalmente, sem perda de pacotes.',
      },
      {
        id: 'm-09-2',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:00',
        channel: 'Teste de Impressão',
        content:
          'Enviei uma impressão de teste para validar a fila. O trabalho chegou à impressora, mas o resultado saiu com formatação visual inadequada, diferente do documento enviado.',
      },
    ],
    technicalNotes: [
      'Lição técnica (Seção 13.1): a recuperação da conectividade não garante resultado impresso correto sem verificar a compatibilidade do driver.',
    ],
    procedures: [
      {
        id: 'p-09-1',
        label: 'Configuração do endereço 192.168.10.51',
        detail: 'Alteração autorizada após verificação de disponibilidade, reservas e DHCP.',
        status: 'concluido',
        category: 'Rede',
      },
      {
        id: 'p-09-2',
        label: 'Teste de conectividade sem perda de pacotes',
        detail: 'Estação de trabalho e impressora voltaram a se comunicar normalmente.',
        status: 'validado',
        category: 'Rede',
      },
      {
        id: 'p-09-3',
        label: 'Teste inicial de impressão (11:00)',
        detail: 'Trabalho processado, mas com falha de formatação visual — direcionou investigação para o driver.',
        status: 'identificado',
        category: 'Software / Driver',
      },
    ],
    evidenceIds: ['E05', 'E06'],
    reportSectionRefs: ['Seção 6.7', 'Seção 7.3 (E06)', 'Seção 9.4', 'Seção 10.2'],
  },
  {
    stepNumber: 10,
    id: 'etapa-10',
    shortTitle: 'Análise e correção do driver',
    title: 'Identificação de driver genérico/legado e instalação do oficial',
    timestamp: '11:05 – 11:15',
    level: 'N2',
    phaseBadge: 'SOFTWARE · N2',
    hypothesis: 'O driver instalado na estação não corresponde ao modelo atual, distorcendo a interpretação dos comandos de impressão.',
    testPerformed: 'Consulta às propriedades da impressora na estação de trabalho e substituição pelo driver oficial compatível do fabricante.',
    observedResult:
      'Confirmada utilização de driver genérico/legado de modelos antigos (11:05). Instalado driver oficial compatível com o modelo e SO (11:15), preservando porta TCP/IP 192.168.10.51 e fila limpa.',
    technicalDecision:
      'Confirmar Condição 4 (driver genérico/legado) corrigida e liberar o ambiente para bateria completa de testes funcionais.',
    messages: [
      {
        id: 'm-10-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:05',
        channel: 'Estação de Trabalho · Propriedades',
        content:
          'Nas propriedades do dispositivo identifiquei um driver genérico associado a modelos antigos da empresa. Ele até permite reconhecer a impressora e se comunicar, mas compromete resolução, cores, dimensionamento e interpretação dos comandos.',
      },
      {
        id: 'm-10-2',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:15',
        channel: 'Estação de Trabalho · Propriedades',
        content:
          'Instalei o driver oficial compatível obtido pelo canal de suporte do fabricante, mantendo a porta TCP/IP 192.168.10.51 e a fila limpa. Vou iniciar agora os testes funcionais em preto e branco e em cores.',
      },
    ],
    technicalNotes: [
      'Segurança na instalação de software (Seção 11.6): não utilizar pacotes de origem desconhecida nem manter drivers genéricos sem validação técnica.',
      'Como o modelo comercial não foi especificado na simulação, não são atribuídos fabricante, versão ou URL comercial fictícia de download.',
    ],
    procedures: [
      {
        id: 'p-10-1',
        label: 'Diagnóstico do driver legado/genérico',
        detail: 'Condição 4 identificada: incompatibilidade entre driver instalado e equipamento multifuncional.',
        status: 'identificado',
        category: 'Software / Driver',
      },
      {
        id: 'p-10-2',
        label: 'Instalação do driver oficial compatível',
        detail: 'Conferência das propriedades, associação ao dispositivo e preservação da porta 192.168.10.51.',
        status: 'concluido',
        category: 'Software / Driver',
      },
    ],
    evidenceIds: ['E07', 'E08'],
    reportSectionRefs: ['Seção 6.8', 'Seção 7.3 (E07–E08)', 'Seção 9.5', 'Seção 11.6'],
  },
  {
    stepNumber: 11,
    id: 'etapa-11',
    shortTitle: 'Testes e validação final',
    title: 'Testes funcionais P&B e cores + validação com a usuária',
    timestamp: '11:30 – 11:45',
    level: 'N2',
    phaseBadge: 'VALIDAÇÃO · N2',
    hypothesis: 'Com as quatro condições tratadas (cartucho, papel, IP e driver), o serviço opera de forma íntegra em P&B e colorido.',
    testPerformed: 'Verificação dos 7 itens de validação (painel, suprimento, papel, conectividade, driver, teste P&B e teste colorido) seguida de impressão real pela colaboradora.',
    observedResult:
      'Indicadores normalizados, impressões em preto e branco (E09) e em cores (E10) concluídas com nitidez e fidelidade. Às 11:45, Mariana imprimiu seu próprio documento e confirmou funcionamento normal.',
    technicalDecision:
      'Considerar o serviço tecnicamente restabelecido e validado pela usuária, autorizando o encerramento formal do chamado.',
    messages: [
      {
        id: 'm-11-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:30',
        channel: 'Validação Técnica',
        content:
          'Todos os 7 pontos de conferência foram aprovados: painel normalizado, cartucho reconhecido, bandeja e caminho de papel livres, comunicação em 192.168.10.51 ativa, driver oficial conferido e testes em preto e branco e em cores satisfatórios. Mariana, pode enviar um documento seu para validarmos juntos?',
      },
      {
        id: 'm-11-2',
        sender: 'Mariana (Administração)',
        roleTag: 'USUÁRIA',
        timestamp: '11:45',
        channel: 'Validação com a Usuária',
        content:
          'Acabei de enviar o documento do setor e ele imprimiu perfeitamente, com as cores e a formatação corretas. A impressora voltou ao funcionamento normal.',
      },
    ],
    technicalNotes: [
      'A conclusão de resolução dependeu da validação conjunta das camadas física, de suprimentos, conectividade e software — nenhuma intervenção isolada teria bastado.',
    ],
    procedures: [
      {
        id: 'p-11-1',
        label: 'Teste de impressão em preto e branco',
        detail: 'Saída nítida e formatação adequada (Satisfatório — E09).',
        status: 'validado',
        category: 'Validação',
      },
      {
        id: 'p-11-2',
        label: 'Teste de impressão em cores',
        detail: 'Reprodução fiel de cores e recursos do equipamento (Satisfatório — E10).',
        status: 'validado',
        category: 'Validação',
      },
      {
        id: 'p-11-3',
        label: 'Validação final pela colaboradora (11:45)',
        detail: 'Impressão de documento próprio confirmando disponibilidade para o Depto. Administrativo.',
        status: 'validado',
        category: 'Validação',
      },
    ],
    evidenceIds: ['E09', 'E10'],
    reportSectionRefs: ['Seção 7.3 (E09–E10)', 'Seção 10.1–10.5'],
  },
  {
    stepNumber: 12,
    id: 'etapa-12',
    shortTitle: 'Orientação e encerramento',
    title: 'Orientação preventiva à usuária e encerramento do chamado',
    timestamp: '11:50',
    level: 'N2',
    phaseBadge: 'ENCERRAMENTO · N2',
    hypothesis: 'Orientação básica prévia e documentação padronizada reduzem retrabalho e preservam a rastreabilidade do incidente.',
    testPerformed: 'Repasse de orientações preventivas à colaboradora, registro completo no chamado INC-2026-0042 e envio da comunicação de encerramento.',
    observedResult:
      'Chamado encerrado às 11:50 como resolvido na simulação, com rastreabilidade integral (E01–E10, E04-A) e consolidação do procedimento POP-IMP-001.',
    technicalDecision:
      'Encerrar INC-2026-0042 mantendo alterações de rede e configurações administrativas sob responsabilidade exclusiva da equipe autorizada de TI.',
    messages: [
      {
        id: 'm-12-1',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:48',
        channel: 'Orientação Preventiva',
        content:
          'Antes de futuros chamados, vale observar se o painel mostra luz fixa, intermitente ou mensagem, se os cabos estão firmes, se há documentos presos na fila em Dispositivos e Impressoras, avisos de suprimento ou papel na bandeja. Lembre também que apenas trocar um componente físico ou equipamento não garante operação imediata sem driver, porta e IP configurados pela TI.',
      },
      {
        id: 'm-12-2',
        sender: 'Técnico N2',
        roleTag: 'N2',
        timestamp: '11:50',
        channel: 'E-mail / Portal (N2)',
        isExactDocumentQuote: true,
        content:
          'Mariana, o atendimento do chamado INC-2026-0042 foi concluído. Identificamos e corrigimos quatro condições: cartucho com nível insuficiente, papel preso no mecanismo, conflito de endereço IP na rede e atualização do driver do equipamento. Realizamos testes em preto e branco e em cores com sucesso, validados junto a você às 11h45. O chamado está encerrado.',
      },
    ],
    technicalNotes: [
      'Alterações de rede e configurações administrativas permanecem sob responsabilidade exclusiva da equipe autorizada de TI.',
      'Procedimento operacional reutilizável documentado sob código POP-IMP-001 (Versão 1.0 — Simulação).',
    ],
    procedures: [
      {
        id: 'p-12-1',
        label: 'Orientação preventiva registrada',
        detail: '7 itens de observação repassados à usuária + limite de alçada administrativa.',
        status: 'concluido',
        category: 'Validação',
      },
      {
        id: 'p-12-2',
        label: 'Encerramento formal do chamado INC-2026-0042',
        detail: 'Status final: Resolvido na simulação, com evidências E01–E10/E04-A e POP-IMP-001.',
        status: 'validado',
        category: 'Validação',
      },
    ],
    evidenceIds: ['E01', 'E02', 'E03', 'E04', 'E04-A', 'E05', 'E06', 'E07', 'E08', 'E09', 'E10'],
    reportSectionRefs: ['Seção 5.5', 'Seção 9.6', 'Seção 10.6', 'Seção 12', 'Seção 13'],
  },
];

export const REPORT_SECTIONS: ReportSection[] = [
  { id: 'sec-01', number: '01', title: 'Identificação do projeto e dos autores' },
  { id: 'sec-02', number: '02', title: 'Serviço, cenário e objetivo do atendimento' },
  { id: 'sec-03', number: '03', title: 'Leitura da documentação e regras aplicáveis' },
  { id: 'sec-04', number: '04', title: 'Registro, classificação e priorização do chamado' },
  { id: 'sec-05', number: '05', title: 'Linha do tempo e comunicação do atendimento' },
  { id: 'sec-06', number: '06', title: 'Investigação técnica e diagnóstico' },
  { id: 'sec-07', number: '07', title: 'Evidências técnicas e rastreabilidade' },
  { id: 'sec-08', number: '08', title: 'Escalonamento, transferência e contingência' },
  { id: 'sec-09', number: '09', title: 'Soluções aplicadas e resultados' },
  { id: 'sec-10', number: '10', title: 'Validação técnica e confirmação do usuário' },
  { id: 'sec-11', number: '11', title: 'Segurança da informação e privacidade' },
  { id: 'sec-12', number: '12', title: 'Base de conhecimento — POP-IMP-001' },
  { id: 'sec-13', number: '13', title: 'Lições aprendidas e melhorias' },
  { id: 'sec-14', number: '14', title: 'Referências e anexos' },
];

export const REPORT_DATA = {
  sec01: {
    project: 'SCTEC Aperfeiçoar — Suporte de TI [T1]',
    author: 'Gabriel Carlos de Souza',
    roles:
      'Condução integral da simulação técnica (atuação nos fluxos N0, N1 e N2), estruturação da matriz de diagnóstico, elaboração das evidências sintéticas (E01–E10 e E04-A), redação do relatório técnico, criação do procedimento operacional (POP-IMP-001) e narração do vídeo demonstrativo.',
    environment: 'Simulação controlada, com informações fictícias e evidências sintéticas.',
  },
  sec02: {
    specificObjectives: [
      'Registrar a solicitação e coletar as informações iniciais por meio de uma ficha N0.',
      'Demonstrar a atuação do N1 na qualificação e investigação remota.',
      'Justificar o escalonamento para o N2 conforme os limites de autorização.',
      'Realizar uma inspeção presencial organizada, partindo dos componentes físicos e avançando para a configuração lógica.',
      'Verificar conexões, propriedades do equipamento, suprimentos, fila de impressão, endereço IP e driver.',
      'Identificar e registrar as quatro condições encontradas.',
      'Aplicar as correções individualmente, respeitando as dependências entre as etapas.',
      'Associar evidências às hipóteses, testes e resultados.',
      'Validar a impressão em preto e branco e em cores.',
      'Confirmar o restabelecimento do serviço com a usuária.',
      'Registrar orientações preventivas e procedimentos reutilizáveis.',
    ],
    scopeIncluded:
      'Inspeção de cabos, consulta às propriedades da impressora no sistema operacional, verificação dos suprimentos, limpeza da fila de impressão, remoção de papel preso, análise de conectividade, correção do endereço IP e atualização do driver.',
    scopeExcluded:
      'Alterações gerais na infraestrutura de rede, substituição de componentes eletrônicos internos, atualização de firmware, modificações em servidores ou mudanças na política corporativa de endereçamento (exigem novo escalonamento).',
  },
  sec03: {
    consideredInfo: [
      { item: 'Equipamento', info: 'Impressora multifuncional de rede', effect: 'Define o serviço afetado' },
      { item: 'Painel', info: 'Indicadores luminosos de estado', effect: 'Orienta a investigação inicial' },
      { item: 'Conexões', info: 'Alimentação e conexão de rede', effect: 'Permite verificar a instalação física' },
      { item: 'Sistema operacional', info: 'Windows — Dispositivos e Impressoras', effect: 'Permite consultar status e propriedades' },
      { item: 'Suprimentos', info: 'Cartucho instalado e nível disponível', effect: 'Permite verificar condição de impressão' },
      { item: 'Alimentação de papel', info: 'Bandeja e caminho interno do papel', effect: 'Permite identificar obstruções' },
      { item: 'Rede', info: 'Endereço IP e comunicação com a estação', effect: 'Permite investigar conectividade' },
      { item: 'Driver', info: 'Software responsável pela comunicação com o equipamento', effect: 'Permite verificar compatibilidade e processamento' },
      { item: 'Fila de impressão', info: 'Trabalhos pendentes no sistema operacional', effect: 'Permite identificar tarefas acumuladas' },
      { item: 'Autorização', info: 'Limites de atuação de N1 e N2', effect: 'Define quando realizar escalonamento' },
    ],
    rules: [
      'O indicador luminoso deve ser tratado inicialmente como um sintoma. Sua interpretação depende do fabricante, do modelo e do padrão de iluminação (fixo ou intermitente).',
      'A inspeção física deve respeitar as instruções do fabricante, especialmente quanto à abertura de compartimentos e remoção de papel preso.',
      'A substituição de suprimentos deve considerar compatibilidade com o equipamento.',
      'A fila de impressão deve ser analisada antes de novos testes, evitando interferência de trabalhos antigos.',
      'A configuração de rede deve respeitar o plano de endereçamento, as reservas e as regras de DHCP da organização.',
      'A instalação de driver deve utilizar versão oficial e compatível com o modelo e o sistema operacional.',
      'Alterações de rede, instalação de software e intervenções físicas devem respeitar as permissões do nível responsável.',
      'A validação deve considerar tanto o funcionamento do equipamento quanto o resultado produzido na estação de trabalho.',
    ],
    documentaryLimitations: [
      'O significado definitivo do indicador vermelho.',
      'A sequência exata de abertura dos compartimentos.',
      'O código ou a referência comercial do cartucho.',
      'O procedimento específico de remoção de papel preso.',
      'O endereço ou pacote exato do driver.',
      'A nomenclatura dos menus de configuração do equipamento.',
    ],
    escalationCriteria:
      'O N0 realiza a coleta inicial e o registro. O N1 executa triagem e testes remotos compatíveis com sua alçada. O N2 realiza inspeção presencial e intervenções com acesso físico ou autorização técnica adicional. O N3 não foi acionado pois todas as condições permaneceram no escopo do N2.',
  },
  sec04: {
    registrationTable: [
      { field: 'Identificação', value: 'INC-2026-0042' },
      { field: 'Data', value: '28/11/2026' },
      { field: 'Solicitante', value: 'Mariana — identificação fictícia' },
      { field: 'Setor', value: 'Departamento Administrativo' },
      { field: 'Serviço afetado', value: 'Impressão em rede' },
      { field: 'Equipamento', value: 'Impressora multifuncional compartilhada' },
      { field: 'Sintoma inicial', value: 'Indicador vermelho e impossibilidade de imprimir' },
      { field: 'Abrangência', value: 'Usuária solicitante e demais usuários do equipamento compartilhado' },
      { field: 'Impacto operacional', value: 'Atraso na preparação de documentos administrativos' },
      { field: 'Status inicial', value: 'Aberto' },
      { field: 'Status final', value: 'Resolvido na simulação' },
    ],
    classification: {
      type: 'Incidente (interrupção ou degradação de serviço de TI anteriormente disponível).',
      category: 'Equipamento de impressão em rede.',
      subcategories: 'Suprimentos; Alimentação de papel; Conectividade; Software/driver.',
    },
    reevaluationCriteria: [
      'Indisponibilidade de outros serviços essenciais.',
      'Ampliação do número de setores afetados.',
      'Existência de alternativa operacional disponível.',
      'Agravamento do impacto administrativo.',
      'Necessidade de intervenção externa ou indisponibilidade prolongada de componentes.',
    ],
  },
  sec05: {
    communications: [
      {
        title: '5.2 Comunicação de abertura (09:05)',
        meta: 'Destinatária: Mariana (usuária solicitante) | Canal/Origem: E-mail / Portal (N0) | Objetivo: Confirmar o registro e informar o início do atendimento.',
        quote:
          '“Olá, Mariana. O chamado INC-2026-0042 foi registrado para investigar a indisponibilidade da impressora compartilhada do Departamento Administrativo. Realizamos a coleta inicial e encaminhamos para análise técnica. Retornaremos com uma atualização até às 09h35.”',
      },
      {
        title: '5.3 Comunicação de atualização (09:35)',
        meta: 'Destinatária: Mariana (usuária solicitante) | Canal/Origem: E-mail / Portal (N1) | Objetivo: Informar o resultado da triagem, o próximo passo e o horário de retorno.',
        quote:
          '“Mariana, a análise inicial confirmou que o problema não pôde ser determinado com segurança apenas por acesso remoto. Como há indicação de possível condição física no equipamento, o atendimento foi encaminhado para inspeção presencial pelo N2. Nossa próxima atualização ocorrerá às 10h00 (com avaliação inicial em andamento a partir das 09h50), após a verificação inicial do equipamento.”',
      },
      {
        title: '5.4 Comunicação de transferência — handoff (09:35)',
        meta: 'Destinatário: Equipe N2 | Origem: Interno ITSM (N1 → N2) | Objetivo: Transferir o contexto técnico sem perda das informações já coletadas.',
        quote:
          '“Chamado: INC-2026-0042. Serviço: Impressora multifuncional compartilhada do Departamento Administrativo. Sintomas: Indicador luminoso vermelho e impossibilidade de imprimir. Impacto: Serviço compartilhado indisponível, com interferência em atividade administrativa com prazo definido. Verificações realizadas pelo N1: Coleta de informações, consulta ao estado apresentado pelo sistema e tentativa de investigação remota. Resultado: A causa não foi determinada remotamente. Motivo do escalonamento: Necessidade de inspeção física e possíveis alterações de configuração fora da alçada do N1. Solicitação ao N2: Verificar suprimentos, alimentação de papel, fila de impressão, conectividade, endereço IP e driver. Próxima atualização: Após a avaliação presencial inicial, prevista para as 10h00.”',
      },
      {
        title: '5.5 Comunicação de encerramento (11:50)',
        meta: 'Destinatária: Mariana (usuária solicitante) | Canal/Origem: E-mail / Portal (N2) | Objetivo: Informar as condições identificadas, as correções realizadas e o resultado da validação.',
        quote:
          '“Mariana, o atendimento do chamado INC-2026-0042 foi concluído. Identificamos e corrigimos quatro condições: cartucho com nível insuficiente, papel preso no mecanismo, conflito de endereço IP na rede e atualização do driver do equipamento. Realizamos testes em preto e branco e em cores com sucesso, validados junto a você às 11h45. O chamado está encerrado.”',
      },
    ],
  },
  sec06: {
    n2Sequence: [
      'Confirmar a identificação do equipamento e sua localização.',
      'Verificar alimentação elétrica e conexões acessíveis.',
      'Consultar o estado apresentado pelo painel.',
      'Verificar as propriedades da impressora no sistema operacional.',
      'Conferir suprimentos e compartimentos acessíveis.',
      'Verificar a bandeja e o caminho de alimentação de papel.',
      'Consultar a fila de impressão.',
      'Investigar a comunicação de rede.',
      'Verificar a configuração do driver.',
      'Realizar testes controlados após as correções.',
    ],
    ipExampleTable: [
      { param: 'Rede', value: '192.168.10.0/24' },
      { param: 'Gateway', value: '192.168.10.1' },
      { param: 'Endereço inicialmente configurado na impressora', value: '192.168.10.50' },
      { param: 'Endereço candidato após verificação', value: '192.168.10.51' },
    ],
    diagnosticMatrix: [
      {
        condition: 'Cartucho insuficiente',
        expectedEvidence: 'Estado do suprimento indicando nível insuficiente (E04)',
        intervention: 'Substituição por componente compatível',
        expectedResult: 'Suprimento reconhecido',
      },
      {
        condition: 'Papel preso',
        expectedEvidence: 'Registro visual da obstrução (E04-A)',
        intervention: 'Remoção conforme orientação do fabricante',
        expectedResult: 'Caminho de papel livre',
      },
      {
        condition: 'Conflito de IP',
        expectedEvidence: 'Comparação de configuração e registro do conflito (E05)',
        intervention: 'Correção autorizada do endereço (E06)',
        expectedResult: 'Comunicação restabelecida',
      },
      {
        condition: 'Driver genérico/legado',
        expectedEvidence: 'Propriedades indicando driver inadequado (E07)',
        intervention: 'Instalação do driver oficial compatível (E08)',
        expectedResult: 'Impressão corretamente processada',
      },
      {
        condition: 'Fila acumulada (operacional)',
        expectedEvidence: 'Trabalhos pendentes ou em erro (E04)',
        intervention: 'Limpeza controlada da fila',
        expectedResult: 'Fila preparada para novos testes',
      },
    ],
  },
  sec07: {
    traceabilityMatrix: [
      { condition: 'Sintoma inicial e abrangência', evidences: 'E01, E02, E03', decision: 'Registrar e classificar o incidente' },
      { condition: 'Cartucho insuficiente', evidences: 'E04', decision: 'Substituir o suprimento' },
      { condition: 'Fila acumulada', evidences: 'E04', decision: 'Limpar antes dos testes' },
      { condition: 'Papel preso', evidences: 'E04-A (registro complementar da inspeção física)', decision: 'Remover a obstrução' },
      { condition: 'Conflito de IP', evidences: 'E05', decision: 'Corrigir configuração conforme autorização' },
      { condition: 'Comunicação recuperada', evidences: 'E06', decision: 'Prosseguir para os testes de impressão' },
      { condition: 'Driver inadequado', evidences: 'E07', decision: 'Substituir configuração do driver' },
      { condition: 'Driver compatível', evidences: 'E08', decision: 'Prosseguir para validação funcional' },
      { condition: 'Impressão em preto e branco', evidences: 'E09', decision: 'Validar modo monocromático' },
      { condition: 'Impressão em cores', evidences: 'E10', decision: 'Validar modo colorido' },
    ],
    annexRules:
      'Não devem ser utilizados dados reais de clientes, IPs públicos, credenciais, nomes reais de computadores, números de série ou informações internas. Registros ilustrativos devem estar identificados como registro sintético (SIMULAÇÃO — DADOS FICTÍCIOS).',
  },
  sec08: {
    handoffItems: [
      'Número do chamado (INC-2026-0042)',
      'Identificação do equipamento e localização',
      'Serviço afetado e sintomas relatados',
      'Impacto e urgência',
      'Testes realizados pelo N1 e resultados obtidos',
      'Hipóteses ainda não confirmadas',
      'Motivo do escalonamento e intervenções solicitadas',
      'Próxima atualização prevista',
    ],
    whyNotN3: [
      'Falha persistente de hardware interno (não identificada).',
      'Problema de firmware que exigisse intervenção especializada (não identificado).',
      'Inconsistência de infraestrutura de rede fora da alçada do N2 (não identificada).',
      'Falha em serviço centralizado de impressão (não identificada).',
      'Necessidade de alteração em componentes ou políticas administradas por outra equipe (não identificada).',
    ],
    contingency:
      'Enquanto o equipamento estivesse indisponível, a organização poderia utilizar uma impressora alternativa autorizada ou encaminhar temporariamente documentos a outro setor com capacidade de impressão, respeitando regras de confidencialidade e acesso. Medida de continuidade operacional — não substitui o diagnóstico definitivo.',
    closureCriteria:
      'Condições identificadas tratadas, conectividade restabelecida, driver compatível instalado, testes funcionais satisfatórios, confirmação da usuária e evidências/registros associados ao chamado.',
  },
  sec09: [
    {
      title: '9.1 Tratamento dos suprimentos',
      text: 'Substituição do cartucho identificado com nível insuficiente por componente compatível com o equipamento. Resultado esperado: reconhecimento do suprimento e condição adequada para impressão.',
    },
    {
      title: '9.2 Tratamento da alimentação de papel',
      text: 'Remoção da obstrução no mecanismo de alimentação e conferência da posição da bandeja. Resultado esperado: caminho de alimentação livre e movimentação adequada do papel.',
    },
    {
      title: '9.3 Tratamento da fila de impressão',
      text: 'Remoção dos trabalhos antigos pendentes, preparando o ambiente para novos testes. Resultado esperado: fila disponível para receber e processar novas tarefas.',
    },
    {
      title: '9.4 Tratamento da conectividade',
      text: 'Correção do endereço IP após identificação do conflito e verificação do endereço compatível com a rede. Resultado esperado: comunicação entre estação e impressora restabelecida.',
    },
    {
      title: '9.5 Tratamento do driver',
      text: 'Substituição do driver genérico ou legado por versão oficial compatível com o equipamento e o sistema operacional. Resultado esperado: processamento adequado dos trabalhos enviados.',
    },
    {
      title: '9.6 Resultado consolidado',
      text: 'A conclusão de resolução dependeu da validação conjunta das condições físicas, de conectividade e de software. As ações não são intercambiáveis; cada uma respondeu a uma hipótese específica e exigiu verificação própria.',
    },
  ],
  sec10: {
    physical: [
      'Compartimentos acessíveis devidamente fechados.',
      'Bandeja posicionada corretamente.',
      'Ausência de papel preso no caminho de alimentação.',
      'Suprimento instalado e reconhecido.',
      'Equipamento em condição operacional.',
    ],
    connectivity: [
      'Endereço IP configurado conforme a rede.',
      'Ausência do conflito identificado.',
      'Comunicação entre a estação de trabalho e a impressora.',
      'Disponibilidade do equipamento para receber novos trabalhos.',
    ],
    software: [
      'Driver compatível com o modelo.',
      'Reconhecimento correto do dispositivo pelo sistema operacional.',
      'Propriedades de impressão disponíveis.',
      'Fila de impressão sem trabalhos antigos pendentes.',
    ],
    functionalTests: [
      { test: 'Teste de comunicação', objective: 'Verificar acesso ao equipamento pela rede', result: 'Satisfatório' },
      { test: 'Teste de fila', objective: 'Verificar processamento de novo trabalho', result: 'Satisfatório' },
      { test: 'Impressão em preto e branco', objective: 'Verificar processamento monocromático', result: 'Satisfatório' },
      { test: 'Impressão em cores', objective: 'Verificar processamento colorido', result: 'Satisfatório' },
      { test: 'Conferência do resultado', objective: 'Verificar legibilidade e formatação', result: 'Satisfatório' },
    ],
    userConfirmation:
      'Após a realização dos testes, a usuária fictícia foi informada e confirmou o funcionamento às 11:45 como parte do encerramento da simulação.',
    closureCriterion:
      'O chamado foi considerado resolvido na simulação porque todas as condições identificadas foram tratadas, os testes apresentaram resultados satisfatórios e a usuária confirmou a recuperação do serviço.',
  },
  sec11: [
    {
      title: '11.1 Proteção de dados',
      text: 'O cenário utiliza organização, solicitante, equipamento e informações fictícias, evitando exposição de dados pessoais, documentos administrativos reais, credenciais ou endereços de infraestrutura reais.',
    },
    {
      title: '11.2 Controle de acesso e autorização',
      text: 'As intervenções devem respeitar os limites de permissão de cada nível. Alteração de IP, instalação de driver e substituição de componentes devem ocorrer mediante autorização e procedimentos organizacionais.',
    },
    {
      title: '11.3 Integridade das evidências',
      text: 'Os registros devem representar fielmente o procedimento simulado e estar identificados como simulação, evitando confusão entre material ilustrativo e evidência operacional real.',
    },
    {
      title: '11.4 Segurança durante a intervenção física',
      text: 'Respeitar orientações do fabricante: não forçar compartimentos, não manipular componentes internos inadequados nem utilizar objetos que possam danificar roletes ou sensores.',
    },
    {
      title: '11.5 Segurança da configuração de rede',
      text: 'O IP não deve ser alterado sem validação do plano de endereçamento e autorização do responsável pela infraestrutura. A simples ausência de resposta a um teste não garante disponibilidade do endereço.',
    },
    {
      title: '11.6 Segurança na instalação de software',
      text: 'O driver deve ser obtido de fonte oficial do fabricante e verificado quanto à compatibilidade com modelo e sistema operacional — vedados pacotes de origem desconhecida ou genéricos sem validação.',
    },
  ],
  sec12Pop: {
    code: 'POP-IMP-001',
    title: 'Diagnóstico inicial de impressora multifuncional em rede',
    version: '1.0 — Simulação',
    category: 'Suporte de impressão',
    application: 'Impressoras multifuncionais conectadas à rede',
    audience: 'N1 e N2',
    objective: 'Padronizar a investigação inicial de falhas de impressão em equipamentos compartilhados.',
    whenToUse:
      'Impressora indisponível; indicador de alerta no painel; falha de comunicação; trabalhos acumulados na fila; problemas de alimentação de papel; problemas de suprimentos; ou impressões com formatação incorreta.',
    steps: [
      { step: 'Etapa 1 — Identificação', detail: 'Registrar equipamento, localização, solicitante, serviço afetado e descrição do problema.' },
      { step: 'Etapa 2 — Estado inicial', detail: 'Consultar o painel e registrar os indicadores ou mensagens. Não presumir a causa apenas pela cor de um indicador.' },
      { step: 'Etapa 3 — Conexões', detail: 'Verificar alimentação elétrica e conexões acessíveis, respeitando as condições de segurança.' },
      { step: 'Etapa 4 — Suprimentos', detail: 'Conferir o estado do cartucho e a compatibilidade do componente instalado.' },
      { step: 'Etapa 5 — Alimentação de papel', detail: 'Verificar bandeja, posicionamento e possível obstrução, seguindo o manual do fabricante.' },
      { step: 'Etapa 6 — Fila de impressão', detail: 'Consultar trabalhos pendentes e limpar tarefas antigas quando houver justificativa e autorização.' },
      { step: 'Etapa 7 — Conectividade', detail: 'Verificar endereço IP e comunicação com a estação. Alterações devem respeitar política de endereçamento e autorização.' },
      { step: 'Etapa 8 — Driver', detail: 'Conferir compatibilidade do driver com o modelo e o sistema operacional, utilizando fonte oficial do fabricante.' },
      { step: 'Etapa 9 — Validação', detail: 'Realizar testes de comunicação e impressão, incluindo preto e branco e cores quando disponíveis.' },
      { step: 'Etapa 10 — Registro e encerramento', detail: 'Documentar hipóteses, testes, resultados, intervenções, evidências e confirmação do usuário.' },
    ],
    escalation:
      'Escalonar para N2 diante de necessidade de inspeção presencial, intervenção física ou alteração fora da alçada N1. Escalonar para N3 ou equipe especializada diante de suspeita de falha eletrônica interna, firmware ou infraestrutura centralizada.',
    precautions: [
      'Confirmar o modelo antes de executar procedimentos específicos.',
      'Não forçar compartimentos ou componentes.',
      'Não substituir suprimentos por componentes sem compatibilidade confirmada.',
      'Não alterar endereços de rede sem autorização.',
      'Não instalar drivers de fontes não oficiais.',
      'Não encerrar o chamado sem validação funcional.',
      'Registrar limitações quando não houver documentação suficiente.',
    ],
    minimumRecord:
      'Número do chamado, identificação do equipamento, sintoma inicial, hipóteses avaliadas, testes executados, resultados observados, ações realizadas, evidências associadas, necessidade de escalonamento, resultado da validação e confirmação do usuário.',
  },
  sec13: {
    technicalLessons:
      'Uma falha de impressão pode envolver diferentes camadas do serviço: equipamento físico, suprimentos, alimentação de papel, conectividade e software. O diagnóstico deve ser progressivo e baseado em verificações; a limpeza da fila prepara o ambiente de teste e a recuperação da conectividade não garante impressão correta sem conferir o driver.',
    operationalLessons:
      'A coleta inicial estruturada reduz perda de informações durante o escalonamento. O handoff deve transmitir não só o sintoma, mas também testes realizados, resultados e hipóteses abertas. A validação final precisa unir funcionamento técnico e confirmação do usuário.',
    improvements: [
      { item: 'Inventário de impressoras', objective: 'Registrar modelo, localização e identificação', benefit: 'Facilitar diagnóstico e consulta documental' },
      { item: 'Controle de suprimentos', objective: 'Acompanhar níveis e substituições', benefit: 'Reduzir indisponibilidade por falta de consumíveis' },
      { item: 'Gestão de endereçamento', objective: 'Documentar IPs e reservas', benefit: 'Reduzir conflitos de rede' },
      { item: 'Padronização de drivers', objective: 'Manter versões compatíveis', benefit: 'Evitar problemas de processamento' },
      { item: 'Orientação aos usuários', objective: 'Explicar verificações básicas e abertura de chamados', benefit: 'Melhorar a qualidade das solicitações' },
      { item: 'Base de conhecimento', objective: 'Reutilizar procedimentos técnicos', benefit: 'Reduzir retrabalho' },
      { item: 'Manutenção preventiva', objective: 'Inspecionar periodicamente os equipamentos', benefit: 'Identificar condições antes da interrupção' },
    ],
    simulationLimitations:
      'O cenário não utiliza equipamento físico real, registros de monitoramento, sistema de chamados ou infraestrutura de rede operacional. Endereços IP, horários, identificações e resultados são fictícios, e as evidências são registros sintéticos. Como o modelo exato da impressora não foi definido, não foram atribuídos códigos de erro, referências comerciais ou procedimentos exclusivos de fabricante, e a prioridade P2 foi adotada como exemplo ilustrativo.',
  },
  sec14: {
    references: [
      'Material orientador do projeto avaliativo SCTEC Aperfeiçoar — Suporte de TI [T1].',
      'Matriz de avaliação e critérios de desempenho do projeto.',
      'Documentação oficial do fabricante da impressora — consulta pendente da identificação do modelo.',
      'Documentação oficial do sistema operacional Windows relativa ao gerenciamento de dispositivos e impressoras — referência a complementar conforme versão utilizada na simulação.',
      'Procedimentos internos de gerenciamento de rede e endereçamento — referência conceitual; política específica da organização fictícia não fornecida.',
    ],
    annexes: [
      { code: 'Anexo A', content: 'Registro de abertura do chamado INC-2026-0042 (E01)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo B', content: 'Ficha de coleta inicial N0 (E02)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo C', content: 'Registro do estado inicial do equipamento (E03)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo D', content: 'Registro de suprimento, fila e inspeção física (E04 e E04-A)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo E', content: 'Registro do conflito de IP (E05)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo F', content: 'Registro da comunicação após correção (E06)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo G', content: 'Registro do driver anterior (E07)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo H', content: 'Registro do driver compatível (E08)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo I', content: 'Teste de impressão em preto e branco (E09)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo J', content: 'Teste de impressão em cores (E10)', status: 'Materializado na Seção 7.3' },
      { code: 'Anexo K', content: 'Comunicação de abertura, atualização, transferência e encerramento', status: 'Materializado na Seção 5' },
      { code: 'Anexo L', content: 'Procedimento operacional POP-IMP-001', status: 'Materializado na Seção 12' },
    ],
    finalConclusion:
      'O atendimento simulado INC-2026-0042 demonstrou a aplicação de um fluxo estruturado de suporte de TI, desde a coleta inicial até a validação e o encerramento. A investigação identificou quatro condições distintas — insuficiência de suprimento, obstrução na alimentação de papel, conflito de endereço IP e utilização de driver genérico ou legado — além de uma fila de impressão acumulada cuja limpeza preparou os testes posteriores. Resultado final: chamado INC-2026-0042 — resolvido na simulação, com validação funcional e documentação técnica estruturada.',
  },
};

export interface GlobalNavItem {
  id: string;
  number: string;
  label: string;
  targetSection: 'hero' | 'resumo' | 'atendimento' | 'relatorio' | 'video';
  stageStep?: number;
}

export const GLOBAL_INDEX_ITEMS: GlobalNavItem[] = [
  { id: 'nav-01', number: '01', label: 'Apresentação', targetSection: 'hero' },
  { id: 'nav-02', number: '02', label: 'Vídeo ilustrativo', targetSection: 'video' },
  { id: 'nav-03', number: '03', label: 'Contexto do case', targetSection: 'resumo' },
  { id: 'nav-04', number: '04', label: 'Identificação do incidente', targetSection: 'atendimento', stageStep: 1 },
  { id: 'nav-05', number: '05', label: 'Coleta N0 e triagem N1', targetSection: 'atendimento', stageStep: 2 },
  { id: 'nav-06', number: '06', label: 'Escalonamento e inspeção N2', targetSection: 'atendimento', stageStep: 3 },
  { id: 'nav-07', number: '07', label: 'Investigação das hipóteses', targetSection: 'atendimento', stageStep: 5 },
  { id: 'nav-08', number: '08', label: 'Procedimentos e intervenções', targetSection: 'atendimento', stageStep: 6 },
  { id: 'nav-09', number: '09', label: 'Rede IP e driver oficial', targetSection: 'atendimento', stageStep: 8 },
  { id: 'nav-10', number: '10', label: 'Validação e encerramento', targetSection: 'atendimento', stageStep: 11 },
  { id: 'nav-11', number: '11', label: 'Relatório técnico completo', targetSection: 'relatorio' },
];
