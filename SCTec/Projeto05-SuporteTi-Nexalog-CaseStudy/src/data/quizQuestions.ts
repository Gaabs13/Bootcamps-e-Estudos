import { QuizQuestion } from './quizTypes';

/**
 * Banco oficial com 50 questões de escolha única (N0 a N3),
 * cobrindo Atendimento Remoto, Atendimento Presencial, Troca de Periféricos,
 * Desenvolvimento Front-end e Escalonamento & Governança.
 *
 * Fundamentado nos documentos do case INC-2026-0042 (NexaLog),
 * no procedimento POP-IMP-001 e nas práticas estruturadas de suporte N0–N3.
 */
export const QUIZ_QUESTION_BANK: QuizQuestion[] = [
  // =========================================================================
  // NÍVEL N0 — COLETA INICIAL, QUALIFICAÇÃO E ATENDIMENTO REMOTO DE ENTRADA
  // =========================================================================
  {
    id: 'Q01',
    level: 'N0',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 1 e 6.1 (Etapa N0)',
    question:
      'Durante o recebimento inicial (N0) de um chamado sobre impressora compartilhada com LED vermelho aceso, qual é o objetivo principal da ficha de coleta aplicada à usuária?',
    options: [
      {
        id: 'a',
        text: 'Reunir informações observáveis suficientes para qualificar o incidente sem transferir responsabilidade técnica à colaboradora.',
      },
      {
        id: 'b',
        text: 'Instruir a usuária a abrir a impressora, remover componentes internos e reconfigurar o IP na estação.',
        errorReason:
          'Erro: o N0 não transfere intervenções técnicas ou físicas de risco ao usuário final; alterações de rede e desmontagem exigem equipe autorizada.',
      },
      {
        id: 'c',
        text: 'Concluir imediatamente que a causa raiz é falta de tinta com base apenas na cor do LED.',
        errorReason:
          'Erro: a luz vermelha é apenas um sintoma inicial de alerta e não permite atribuir causa raiz prematuramente.',
      },
      {
        id: 'd',
        text: 'Encaminhar diretamente ao N3 de engenharia sem registrar setor, equipamento ou impacto.',
        errorReason:
          'Erro: pular N0/N1 e escalonar ao N3 sem coleta mínima viola o fluxo de triagem e sobrecarrega o nível especializado.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conforme a Seção 1 e 6.1 do caso INC-2026-0042, a ficha N0 coleta dados observáveis (painel, mensagens, papel, horário, abrangência) para qualificar o incidente sem transferir procedimentos técnicos à usuária.',
  },
  {
    id: 'Q02',
    level: 'N0',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 6.1 (Coleta inicial N0)',
    question:
      'Em um atendimento remoto de abertura (N0), quais dados são essenciais para avaliar corretamente o impacto e a urgência antes de encaminhar ao N1?',
    options: [
      {
        id: 'a',
        text: 'Apenas o primeiro nome do usuário e o fabricante do cabo de energia.',
        errorReason:
          'Erro: nome isolado e fabricante de cabo não informam abrangência, serviço afetado nem existência de alternativa operacional.',
      },
      {
        id: 'b',
        text: 'Solicitante, setor, equipamento/localização, momento aproximado de início, usuários afetados, alternativa operacional e prazo/urgência.',
      },
      {
        id: 'c',
        text: 'Somente a senha de administrador local da máquina da solicitante.',
        errorReason:
          'Erro: credenciais nunca devem ser coletadas em ficha inicial e violam as diretrizes de segurança da informação (Seção 11.1).',
      },
      {
        id: 'd',
        text: 'Apenas o código comercial do cartucho de toner ou tinta.',
        errorReason:
          'Erro: a coleta inicial ainda não pressupõe que o problema seja de suprimentos.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'A Seção 6.1 lista exatamente os 10 pontos da coleta inicial N0, incluindo solicitante, setor, localização, horário de início, painel, usuários afetados, alternativa de impressão, urgência e contato.',
  },
  {
    id: 'Q03',
    level: 'N0',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 5.2 (Comunicação de abertura)',
    question:
      'Qual postura de comunicação o N0 deve adotar imediatamente após registrar um chamado remoto?',
    options: [
      {
        id: 'a',
        text: 'Não responder ao solicitante até que o problema esteja 100% resolvido para evitar mensagens.',
        errorReason:
          'Erro: falta de confirmação de registro deixa o usuário sem visibilidade sobre recebimento, protocolo e previsão de retorno.',
      },
      {
        id: 'b',
        text: 'Prometer resolução definitiva em 5 minutos mesmo antes de qualquer análise técnica.',
        errorReason:
          'Erro: prometer prazo de resolução definitiva sem diagnóstico cria expectativa irreal e desrespeita os limites do N0.',
      },
      {
        id: 'c',
        text: 'Confirmar o número do chamado, informar o encaminhamento para análise técnica e definir horário previsto para a próxima atualização.',
      },
      {
        id: 'd',
        text: 'Solicitar que a usuária reinicie o roteador corporativo do andar enquanto aguarda.',
        errorReason:
          'Erro: intervenções em infraestrutura de rede não competem ao usuário final nem fazem parte da coleta N0.',
      },
    ],
    correctOptionId: 'c',
    correctExplanation:
      'Na Seção 5.2 (09:05), a comunicação N0 confirma o número INC-2026-0042, informa a coleta inicial e o encaminhamento técnico, estabelecendo retorno até às 09h35.',
  },
  {
    id: 'Q04',
    level: 'N0',
    domain: 'Atendimento Remoto',
    sourceRef: 'POP-IMP-001 · Etapa 2 e Seção 3.2',
    question:
      'Ao receber o relato de que o LED habitual verde deu lugar a um indicador vermelho fixo, como o N0 deve registrar esse dado?',
    options: [
      {
        id: 'a',
        text: 'Registrar como defeito confirmado na placa lógica do equipamento.',
        errorReason:
          'Erro: defeito de placa eletrônica só seria concluído após inspeção técnica avançada (critério de N3).',
      },
      {
        id: 'b',
        text: 'Registrar como sintoma inicial observado no painel, anotando se há código ou mensagem legível.',
      },
      {
        id: 'c',
        text: 'Ignorar a cor do indicador porque luzes do painel não têm utilidade na triagem.',
        errorReason:
          'Erro: o painel orienta a investigação inicial (Seção 3.1), embora não defina isoladamente a causa raiz.',
      },
      {
        id: 'd',
        text: 'Registrar como problema resolvido se a impressora ainda estiver ligada na tomada.',
        errorReason:
          'Erro: equipamento energizado (Power LED ativo) não significa equipamento operacional.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Conforme a Seção 3.2 e o POP-IMP-001 (Etapa 2), o indicador luminoso deve ser tratado inicialmente como sintoma, registrando se está fixo ou intermitente e se há mensagens no painel.',
  },
  {
    id: 'Q05',
    level: 'N0',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas de Triagem N0 · Demandas Web / Front-end',
    question:
      'Um colaborador abre chamado no N0 relatando que um botão da aplicação web interna "não funciona". Qual coleta inicial N0 qualifica melhor a demanda antes da triagem?',
    options: [
      {
        id: 'a',
        text: 'Pedir que o usuário edite o código JavaScript pelo DevTools do navegador.',
        errorReason:
          'Erro: usuário final não deve manipular código em produção; além de ineficaz, transfere responsabilidade técnica indevida.',
      },
      {
        id: 'b',
        text: 'Registrar a URL/tela acessada, ação executada, mensagem exibida, navegador utilizado, horário e captura sanitizada sem dados sensíveis.',
      },
      {
        id: 'c',
        text: 'Classificar automaticamente como queda do banco de dados corporativo.',
        errorReason:
          'Erro: um botão inoperante pode decorrer de validação de formulário, estado de UI, permissão ou erro de script — sem evidência para culpar o banco.',
      },
      {
        id: 'd',
        text: 'Encerrar o chamado pedindo para o usuário trocar o monitor.',
        errorReason:
          'Erro: defeito de interação em página web não tem relação com hardware de exibição sem evidência física.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Assim como a ficha N0 do case coleta contexto observável, em demandas web/front-end o N0 coleta tela/URL, ação realizada, mensagem visível, navegador, horário e evidência visual sanitizada.',
  },
  {
    id: 'Q06',
    level: 'N0',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 9 e Coleta N0',
    question:
      'Um usuário solicita no N0 a substituição de um leitor de código de barras USB ou mouse corporativo que parou de responder. O que deve constar no registro inicial?',
    options: [
      {
        id: 'a',
        text: 'Identificação do solicitante, localização/estação, ativo ou modelo do periférico, comportamento observado e se foi testado em outra porta.',
      },
      {
        id: 'b',
        text: 'Apenas o pedido verbal "trocar peça" sem vincular estação ou sintoma.',
        errorReason:
          'Erro: chamados sem localização, estação e sintoma impedem rastreabilidade e preparação correta do estoque pelo N1/N2.',
      },
      {
        id: 'c',
        text: 'Autorização automática para o usuário comprar qualquer modelo em loja pessoal.',
        errorReason:
          'Erro: aquisição fora do padrão corporativo viola políticas de inventário, compatibilidade e segurança.',
      },
      {
        id: 'd',
        text: 'Formatação imediata do sistema operacional da estação.',
        errorReason:
          'Erro: medida extrema e desproporcional antes de qualquer triagem básica de conexão ou periférico.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'O registro N0 estruturado garante rastreabilidade do ativo, localização e sintoma observado, permitindo que o atendimento seguinte leve um periférico compatível ou faça testes remotos prévios.',
  },
  {
    id: 'Q07',
    level: 'N0',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 4.2 (Classificação)',
    question:
      'Na classificação de chamados (ITSM), por que a indisponibilidade súbita da impressora compartilhada da NexaLog foi tipificada como "Incidente" e não como "Requisição de Melhoria"?',
    options: [
      {
        id: 'a',
        text: 'Porque caracteriza uma interrupção ou degradação não planejada de um serviço de TI que estava operacional anteriormente.',
      },
      {
        id: 'b',
        text: 'Porque todo chamado aberto às 09h00 recebe automaticamente o rótulo de incidente.',
        errorReason:
          'Erro: o horário de abertura não define o tipo do ticket; o critério é a natureza da demanda (falha de serviço vs solicitação nova).',
      },
      {
        id: 'c',
        text: 'Porque impressoras nunca podem receber requisições de serviço.',
        errorReason:
          'Erro: instalação de nova impressora ou solicitação de acesso seria requisição; falha em serviço existente é incidente.',
      },
      {
        id: 'd',
        text: 'Porque incidentes não precisam de documentação ou evidências.',
        errorReason:
          'Erro: incidentes exigem registro completo, evidências e rastreabilidade (Seção 7).',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conforme a Seção 4.2 do relatório, Incidente é a interrupção ou degradação de um serviço de TI que estava disponível anteriormente e passou a apresentar falha operacional.',
  },
  {
    id: 'Q08',
    level: 'N0',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas ITSM · Classificação Incidente vs Demanda Front-end',
    question:
      'Um setor solicita a criação de um novo filtro de pesquisa e exportação em CSV em uma landing page/sistema interno que hoje funciona normalmente. Como o N0 deve classificar essa entrada?',
    options: [
      {
        id: 'a',
        text: 'Incidente crítico P1 de indisponibilidade total.',
        errorReason:
          'Erro: o sistema atual funciona normalmente; trata-se de nova funcionalidade, não de interrupção de serviço.',
      },
      {
        id: 'b',
        text: 'Requisição / Demanda de evolução funcional (desenvolvimento front-end), coletando objetivo, tela alvo e critérios esperados.',
      },
      {
        id: 'c',
        text: 'Falha física de hardware do computador do solicitante.',
        errorReason:
          'Erro: ausência de funcionalidade em software web não tem relação com defeito físico local.',
      },
      {
        id: 'd',
        text: 'Incidente de conflito de endereço IP na sub-rede.',
        errorReason:
          'Erro: conflito de IP afeta conectividade na rede local, não requisitos novos de interface.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Diferenciar incidente (falha em algo existente) de requisição/demanda de evolução front-end evita priorização distorcida e direciona corretamente ao fluxo de produto/desenvolvimento.',
  },
  {
    id: 'Q09',
    level: 'N0',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 8.4 (Contingência operacional)',
    question:
      'Enquanto um equipamento compartilhado aguarda inspeção presencial (N2) e o setor tem documentos urgentes, qual orientação de contingência é adequada já na entrada?',
    options: [
      {
        id: 'a',
        text: 'Direcionar temporariamente a impressão para uma impressora alternativa autorizada, respeitando confidencialidade e acesso aos documentos.',
      },
      {
        id: 'b',
        text: 'Enviar documentos confidenciais administrativos por redes sociais públicas para imprimir fora da empresa.',
        errorReason:
          'Erro: expor documentos corporativos em canais externos não autorizados viola privacidade e segurança da informação (Seção 8.4 e 11.1).',
      },
      {
        id: 'c',
        text: 'Cancelar o chamado técnico já que existe outra impressora no prédio.',
        errorReason:
          'Erro: a contingência garante continuidade operacional, mas não substitui o diagnóstico definitivo do equipamento com falha.',
      },
      {
        id: 'd',
        text: 'Desativar as regras de permissão de rede de todos os setores.',
        errorReason:
          'Erro: compromete segurança e governança sem necessidade.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 8.4 estabelece que uma impressora alternativa autorizada serve como medida de continuidade operacional sem substituir o diagnóstico definitivo e respeitando a confidencialidade.',
  },
  {
    id: 'Q10',
    level: 'N0',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 11.1 e 11.3 (Proteção de dados)',
    question:
      'Ao anexar um print enviado pelo usuário na abertura N0 de um sistema web ou fila de impressão, qual cuidado de privacidade deve ser observado?',
    options: [
      {
        id: 'a',
        text: 'Publicar documentos administrativos reais com CPF e senhas visíveis para facilitar a leitura.',
        errorReason:
          'Erro: exposição de dados pessoais, documentos reais ou credenciais viola diretamente a Seção 11.1.',
      },
      {
        id: 'b',
        text: 'Sanitizar ou ocultar dados pessoais, credenciais e conteúdos confidenciais, preservando apenas o erro ou status técnico.',
      },
      {
        id: 'c',
        text: 'Excluir qualquer evidência visual para não ocupar espaço no chamado.',
        errorReason:
          'Erro: evidências são fundamentais para rastreabilidade (Seção 7), desde que devidamente sanitizadas.',
      },
      {
        id: 'd',
        text: 'Alterar o print graficamente para simular um erro diferente do relatado.',
        errorReason:
          'Erro: viola a integridade das evidências (Seção 11.3); registros devem representar fielmente o ocorrido.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Conforme as Seções 11.1 e 11.3, as evidências devem evitar exposição de dados pessoais, documentos administrativos reais e credenciais, mantendo fidelidade técnica.',
  },

  // =========================================================================
  // NÍVEL N1 — TRIAGEM REMOTA, DIAGNÓSTICO INICIAL E HANDOFF N1 → N2
  // =========================================================================
  {
    id: 'Q11',
    level: 'N1',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 2 e 6.2 (Etapa N1)',
    question:
      'No caso NexaLog (INC-2026-0042), quais verificações remotas compõem o escopo de atuação do N1?',
    options: [
      {
        id: 'a',
        text: 'Estado da impressora exibido no sistema operacional, trabalhos pendentes na fila, disponibilidade na estação, possível falha de comunicação e necessidade de inspeção física.',
      },
      {
        id: 'b',
        text: 'Desmontagem do conjunto fusor e troca presencial dos roletes internos.',
        errorReason:
          'Erro: intervenção física interna está fora da alçada remota do N1 e pertence ao atendimento presencial N2.',
      },
      {
        id: 'c',
        text: 'Reescrita do firmware da placa controladora da impressora.',
        errorReason:
          'Erro: intervenção de firmware é escopo especializado (N3/fabricante), não N1.',
      },
      {
        id: 'd',
        text: 'Alteração direta da política corporativa de DHCP no servidor central sem autorização.',
        errorReason:
          'Erro: alterações de infraestrutura centralizada ou política de rede fogem à alçada do N1.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 6.2 detalha exatamente esses cinco itens de verificação remota do N1 antes de decidir pelo escalonamento ao N2.',
  },
  {
    id: 'Q12',
    level: 'N1',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 2 e 8.1',
    question:
      'Quando o N1 percebe que a análise remota não determina com segurança a causa da indisponibilidade e há indício de problema físico, o que o escalonamento para o N2 significa?',
    options: [
      {
        id: 'a',
        text: 'Uma falha profissional do atendente N1 por não ter resolvido tudo por telefone.',
        errorReason:
          'Erro: conforme a Seção 8.1, o encaminhamento não representa falha do N1, mas aplicação correta dos limites de atuação.',
      },
      {
        id: 'b',
        text: 'Aplicação correta dos limites de alçada técnica e transferência estruturada para inspeção presencial e autorizações adicionais.',
      },
      {
        id: 'c',
        text: 'Encerramento imediato do chamado como improcedente.',
        errorReason:
          'Erro: o chamado permanece aberto e sob responsabilidade de resolução da equipe N2.',
      },
      {
        id: 'd',
        text: 'Transferência automática para o N3 de desenvolvimento sem passar pelo N2.',
        errorReason:
          'Erro: não há evidência de falha de software corporativo ou hardware interno que justifique N3.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'A Seção 8.1 esclarece explicitamente que o escalonamento N1 → N2 é a aplicação dos limites de atuação ao nível adequado quando acesso físico ou autorização adicional são necessários.',
  },
  {
    id: 'Q13',
    level: 'N1',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 5.4 e 8.2 (Handoff N1 → N2)',
    question:
      'Para evitar perda de contexto durante o handoff do N1 para o N2, quais informações precisam obrigatoriamente acompanhar a transferência?',
    options: [
      {
        id: 'a',
        text: 'Apenas a frase "impressora parada, verificar no local".',
        errorReason:
          'Erro: um handoff vazio obriga o N2 a repetir perguntas já respondidas pela usuária e atrasa o diagnóstico.',
      },
      {
        id: 'b',
        text: 'Número do chamado, equipamento/local, sintoma, impacto/urgência, testes já feitos pelo N1, resultados, hipóteses não confirmadas, motivo do escalonamento e previsão de retorno.',
      },
      {
        id: 'c',
        text: 'Somente o ramal telefônico da usuária sem registrar as verificações remotas.',
        errorReason:
          'Erro: a Seção 13.2 destaca que o handoff deve transmitir testes realizados, resultados e hipóteses abertas.',
      },
      {
        id: 'd',
        text: 'Apenas o palpite pessoal do atendente sobre qual marca de impressora comprar.',
        errorReason:
          'Erro: opiniões sem evidência não compõem o registro técnico de transferência.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'As Seções 5.4 e 8.2 detalham o modelo de handoff completo, garantindo continuidade sem retrabalho para o N2 nem para a solicitante.',
  },
  {
    id: 'Q14',
    level: 'N1',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 2 (Triagem N1)',
    question:
      'Em suporte remoto N1, por que não se deve presumir que toda luz vermelha em impressoras significa a mesma falha?',
    options: [
      {
        id: 'a',
        text: 'Porque dependendo do fabricante e do modelo, o indicador vermelho pode permanecer aceso ou piscar indicando estados diferentes (suprimento, tampa aberta, papel, erro interno).',
      },
      {
        id: 'b',
        text: 'Porque luz vermelha significa sempre apenas que o cabo de rede está desconectado.',
        errorReason:
          'Erro: falha de rede costuma nem acionar LED de erro físico; no próprio case havia LED vermelho por múltiplos fatores.',
      },
      {
        id: 'c',
        text: 'Porque luz vermelha indica apenas economia de energia (modo stand-by).',
        errorReason:
          'Erro: na Seção 2, o indicador verde representa prontidão normal e o vermelho sinaliza atenção, alerta ou falha.',
      },
      {
        id: 'd',
        text: 'Porque o LED do painel não possui relação com a documentação do fabricante.',
        errorReason:
          'Erro: a interpretação definitiva depende justamente da documentação técnica do modelo e das mensagens do painel.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 2 e a Seção 3.2 explicam que o padrão de iluminação (fixo ou intermitente) varia por fabricante/modelo e exige consulta ao manual e demais verificações.',
  },
  {
    id: 'Q15',
    level: 'N1',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas de Triagem Remota N1 · Aplicações Web',
    question:
      'Em um atendimento remoto N1, um usuário relata que a nova versão de uma página web continua exibindo layout quebrado ou texto antigo após atualização. Qual verificação remota N1 é mais indicada antes de escalonar para o front-end (N2/N3)?',
    options: [
      {
        id: 'a',
        text: 'Testar em janela anônima/privativa ou realizar atualização forçada (limpeza de cache do navegador) e verificar se o comportamento persiste em outro navegador homologado.',
      },
      {
        id: 'b',
        text: 'Solicitar a troca da placa de rede do computador.',
        errorReason:
          'Erro: layout desatualizado ou cache antigo no navegador é comportamento de cliente HTTP/browser, não falha de placa de rede.',
      },
      {
        id: 'c',
        text: 'Alterar o endereço IP do servidor web de produção.',
        errorReason:
          'Erro: intervenção indevida de infraestrutura sem relação com cache de assets no navegador.',
      },
      {
        id: 'd',
        text: 'Remover o driver de impressão do Windows.',
        errorReason:
          'Erro: drivers de impressão não governam renderização de páginas web no navegador.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Testar em aba anônima, limpar cache de assets e validar em navegador homologado elimina falso-positivo de cache local antes de acionar N2/N3 de front-end.',
  },
  {
    id: 'Q16',
    level: 'N1',
    domain: 'Troca de Periféricos',
    sourceRef: 'Práticas de Suporte Remoto N1 · Periféricos',
    question:
      'Antes de despachar um técnico presencial (N2) para trocar um monitor ou teclado sem imagem/resposta em atendimento remoto N1, qual checagem orientada à distância pode evitar deslocamento desnecessário?',
    options: [
      {
        id: 'a',
        text: 'Confirmar se o cabo está firmemente conectado na porta correta, se o equipamento está energizado/ligado e testar em outra porta USB/vídeo acessível, sem abrir gabinetes.',
      },
      {
        id: 'b',
        text: 'Pedir ao usuário que abra a carcaça do monitor com chave de fenda para medir tensão.',
        errorReason:
          'Erro: risco grave de segurança física/elétrica ao usuário final.',
      },
      {
        id: 'c',
        text: 'Solicitar ao usuário que baixe executáveis de sites não oficiais para "reparar drivers".',
        errorReason:
          'Erro: viola a Seção 11.6 — softwares/drivers só devem vir de fontes oficiais e sob controle da TI.',
      },
      {
        id: 'd',
        text: 'Desinstalar todos os programas corporativos da estação.',
        errorReason:
          'Erro: ação destrutiva sem relação com periférico sem resposta.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conferências simples e seguras de encaixe externo, energia e porta acessível permitem validar falhas triviais remotamente sem transferir riscos técnicos ao usuário.',
  },
  {
    id: 'Q17',
    level: 'N1',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 6.4 e 13.1',
    question:
      'Ao acessar remotamente a estação da usuária (N1), o técnico nota 7 trabalhos acumulados em erro na fila de impressão. Como essa informação deve ser interpretada na triagem?',
    options: [
      {
        id: 'a',
        text: 'Como garantia de que limpar a fila resolverá definitivamente todo o incidente sem checar mais nada.',
        errorReason:
          'Erro: a fila acumulada é uma condição operacional decorrente das tentativas anteriores; limpar a fila apenas prepara o ambiente, não corrige suprimento, papel, IP ou driver.',
      },
      {
        id: 'b',
        text: 'Como indício operacional de que tentativas anteriores não foram processadas, exigindo investigação das possíveis causas físicas e de rede.',
      },
      {
        id: 'c',
        text: 'Como prova irrefutável de vírus no sistema operacional.',
        errorReason:
          'Erro: trabalhos pendentes em impressora indisponível são consequência natural das tentativas de impressão dos usuários.',
      },
      {
        id: 'd',
        text: 'Como motivo para proibir o departamento de imprimir durante a semana.',
        errorReason:
          'Erro: não trata a falha e agrava o impacto operacional no setor.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Conforme as Seções 2.1, 6.4 e 13.1, a fila acumulada é consequência operacional das tentativas anteriores durante a indisponibilidade, e não a causa-raiz isolada.',
  },
  {
    id: 'Q18',
    level: 'N1',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas N1 · Suporte a Aplicações Web',
    question:
      'Durante suporte remoto N1, um usuário afirma que uma tabela no portal interno está cortada na tela do notebook corporativo. O que o N1 deve checar antes de escalonar ao time de front-end?',
    options: [
      {
        id: 'a',
        text: 'Verificar o nível de zoom do navegador (ex.: 100%), resolução da tela/janela e reproduzir a mesma largura em outro navegador para confirmar se é bug de responsividade.',
      },
      {
        id: 'b',
        text: 'Trocar o cartucho de tinta da impressora do setor.',
        errorReason:
          'Erro: corte visual em tela de navegador não tem relação com suprimentos de impressora.',
      },
      {
        id: 'c',
        text: 'Alterar o gateway padrão da rede 192.168.10.0/24.',
        errorReason:
          'Erro: alteração de gateway derrubaria a comunicação de rede da estação.',
      },
      {
        id: 'd',
        text: 'Responder que não existe suporte para notebooks, apenas desktops.',
        errorReason:
          'Erro: aplicações modernas devem operar de forma responsiva em diferentes larguras de tela.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Verificar zoom do browser, resolução e reprodução controlada separa ajustes individuais de visualização de defeitos reais de CSS/responsividade que devem ir para N2/N3.',
  },
  {
    id: 'Q19',
    level: 'N1',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 5.3 (Comunicação de atualização)',
    question:
      'Ao escalonar o chamado do N1 para o N2 (09:35 no case), qual comunicação deve ser enviada à usuária solicitante?',
    options: [
      {
        id: 'a',
        text: 'Nenhuma mensagem; apenas o técnico N2 deve aparecer de surpresa quando puder.',
        errorReason:
          'Erro: transparência e previsão de retorno são requisitos da condução estruturada do atendimento (Seção 5).',
      },
      {
        id: 'b',
        text: 'Informar que a análise remota não foi conclusiva, que o caso seguiu para inspeção presencial N2 e definir o horário da próxima atualização (ex.: 10h00).',
      },
      {
        id: 'c',
        text: 'Culpar a usuária por ter tentado imprimir 7 vezes seguidas.',
        errorReason:
          'Erro: postura inadequada no atendimento ao cliente; múltiplas tentativas são esperadas quando o usuário não sabe a origem do alerta.',
      },
      {
        id: 'd',
        text: 'Enviar o log interno de handoff sem adaptar a linguagem ao usuário final.',
        errorReason:
          'Erro: o handoff interno ITSM destina-se à equipe N2; a comunicação ao usuário deve ser clara, objetiva e cordial.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'A Seção 5.3 mostra exatamente a comunicação de atualização N1 → usuária, explicando o motivo do encaminhamento presencial e o horário da próxima atualização.',
  },
  {
    id: 'Q20',
    level: 'N1',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 4.6 (Critério de reavaliação)',
    question:
      'Em quais situações o N1 ou N2 deve reavaliar para cima a prioridade ilustrativa (ex.: P2) durante a triagem de um incidente?',
    options: [
      {
        id: 'a',
        text: 'Quando outros serviços essenciais ficam indisponíveis, amplia o número de setores afetados ou há agravamento do impacto operacional sem alternativa disponível.',
      },
      {
        id: 'b',
        text: 'Quando o técnico encontra uma alternativa operacional temporária que atende todo o setor imediatamente.',
        errorReason:
          'Erro: existência de alternativa operacional mitigaria o impacto imediato (não justificaria elevar para criticidade máxima).',
      },
      {
        id: 'c',
        text: 'Apenas quando o usuário solicita verbalmente sem comprovação de impacto.',
        errorReason:
          'Erro: priorização considera impacto e urgência objetivos, não apenas preferência subjetiva.',
      },
      {
        id: 'd',
        text: 'Nunca; a prioridade inicial é imutável mesmo se toda a empresa parar.',
        errorReason:
          'Erro: a Seção 4.6 prevê explicitamente critérios objetivos de reavaliação de prioridade.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 4.6 lista exatamente esses critérios de reavaliação: indisponibilidade de outros serviços essenciais, ampliação de setores afetados, ausência de alternativa e agravamento do impacto.',
  },
  {
    id: 'Q21',
    level: 'N1',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 9 e POP-IMP-001 Etapa 4',
    question:
      'Em atendimento remoto N1, um usuário pergunta se pode instalar por conta própria um cartucho "parecido" de outra impressora do setor. Qual deve ser a orientação técnica?',
    options: [
      {
        id: 'a',
        text: 'Não autorizar; a substituição de suprimentos exige verificação de compatibilidade oficial com o modelo do equipamento e deve respeitar orientações do fabricante.',
      },
      {
        id: 'b',
        text: 'Autorizar o encaixe forçado para testar se a luz vermelha apaga.',
        errorReason:
          'Erro: forçar componentes incompatíveis pode danificar o compartimento e sensores (Seção 11.4 e POP-IMP-001 12.4).',
      },
      {
        id: 'c',
        text: 'Recomendar que desconecte o cabo de rede para o cartucho genérico funcionar.',
        errorReason:
          'Erro: cabo de rede não altera compatibilidade física de suprimentos.',
      },
      {
        id: 'd',
        text: 'Dizer que todo cartucho de qualquer marca serve em multifuncionais.',
        errorReason:
          'Erro: afirmação falsa; cartuchos dependem da referência técnica exata do modelo.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 3.2 e o POP-IMP-001 (12.4) determinam explicitamente: não substituir suprimentos por componentes sem compatibilidade confirmada e não forçar compartimentos.',
  },
  {
    id: 'Q22',
    level: 'N1',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas N1 · Triagem de Erros de Interface',
    question:
      'Um usuário em chamada remota relata que o vídeo explicativo incorporado via Vimeo em uma página corporativa aparece bloqueado ou em branco na rede local. Qual verificação N1 faz sentido antes de acionar desenvolvimento?',
    options: [
      {
        id: 'a',
        text: 'Verificar se o bloqueio ocorre apenas na rede/proxy corporativo (testando acesso ao domínio ou se o player alternativo local funciona) e registrar se há erro de rede/permissão.',
      },
      {
        id: 'b',
        text: 'Reiniciar a impressora multifuncional da Sala 02.',
        errorReason:
          'Erro: impressora em rede não tem relação com incorporação de vídeo em navegador.',
      },
      {
        id: 'c',
        text: 'Pedir para o usuário reescrever o componente React do player.',
        errorReason:
          'Erro: usuário final não altera código-fonte da aplicação.',
      },
      {
        id: 'd',
        text: 'Remover a placa de áudio da máquina.',
        errorReason:
          'Erro: iframe em branco ou bloqueado envolve conectividade, CSP/permissão de embed ou disponibilidade da origem, não hardware de áudio.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Identificar se há restrição de firewall/proxy/origem externa vs erro de código no iframe permite encaminhar corretamente para Infraestrutura de Rede ou Front-end.',
  },

  // =========================================================================
  // NÍVEL N2 — ATENDIMENTO PRESENCIAL, PERIFÉRICOS, REDE, DRIVER E FRONT-END
  // =========================================================================
  {
    id: 'Q23',
    level: 'N2',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 6.3 (Inspeção presencial N2)',
    question:
      'Por que o técnico N2 deve conduzir a inspeção presencial de forma progressiva (uma frente por vez), em vez de alterar cartucho, IP e driver simultaneamente sem testar entre etapas?',
    options: [
      {
        id: 'a',
        text: 'Para identificar com precisão qual intervenção produziu cada resultado e evitar mascarar múltiplas condições independentes.',
      },
      {
        id: 'b',
        text: 'Apenas para aumentar o tempo total de atendimento no relatório.',
        errorReason:
          'Erro: o objetivo é precisão diagnóstica e rastreabilidade entre hipótese, teste e resultado, não prolongar chamados.',
      },
      {
        id: 'c',
        text: 'Porque o sistema operacional bloqueia mais de duas configurações por dia.',
        errorReason:
          'Erro: não existe esse limite no sistema operacional.',
      },
      {
        id: 'd',
        text: 'Porque nunca podem existir mais de dois problemas ao mesmo tempo em TI.',
        errorReason:
          'Erro: o próprio caso INC-2026-0042 comprovou quatro condições simultâneas independentes.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 6.3 destaca que a inspeção progressiva evita alterações simultâneas que dificultem saber qual intervenção resolveu ou revelou cada comportamento.',
  },
  {
    id: 'Q24',
    level: 'N2',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 6.6 e 11.4 (Papel preso)',
    question:
      'Durante a inspeção presencial N2, é encontrada uma folha A4 parcialmente tracionada e dobrada entre a bandeja de entrada e o fusor/roletes. Qual é o procedimento seguro?',
    options: [
      {
        id: 'a',
        text: 'Puxar com alicate ou estilete metálico em qualquer direção para ganhar tempo.',
        errorReason:
          'Erro: a Seção 11.4 e o anexo E04-A proíbem objetos metálicos ou perfurantes pelo risco de danificar roletes, sensores e fusor.',
      },
      {
        id: 'b',
        text: 'Remover cuidadosamente no sentido de saída do papel indicado pelo fabricante, sem objetos metálicos/perfurantes, inspecionar fragmentos nos roletes e realinhar a bandeja.',
      },
      {
        id: 'c',
        text: 'Enviar 10 novas impressões seguidas para "empurrar" o papel preso para fora.',
        errorReason:
          'Erro: forçar alimentação com papel obstruído agrava o atolamento e pode danificar engrenagens.',
      },
      {
        id: 'd',
        text: 'Encher a bandeja até o limite máximo acima da trava para aumentar a pressão.',
        errorReason:
          'Erro: excesso de folhas prejudica a alimentação e provoca novos engasgos (Seção 5.3 do Desenvolvimento).',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'Conforme o registro E04-A e a Seção 11.4, a remoção deve respeitar o sentido de saída sem uso de objetos que danifiquem componentes internos, seguida de conferência dos roletes e bandeja.',
  },
  {
    id: 'Q25',
    level: 'N2',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 9 (Desenvolvimento) e 10',
    question:
      'Ao realizar a troca física completa de uma impressora multifuncional (ou substituição de periférico em rede) no atendimento presencial N2, por que apenas conectar os cabos não garante funcionamento imediato?',
    options: [
      {
        id: 'a',
        text: 'Porque ainda pode ser necessário instalar ou atualizar o driver oficial compatível, configurar porta de comunicação, associar endereço IP válido e validar propriedades de impressão.',
      },
      {
        id: 'b',
        text: 'Porque todo periférico novo precisa ficar 24 horas desligado antes do primeiro uso.',
        errorReason:
          'Erro: não existe regra de espera de 24 horas; o requisito é configuração lógica e de rede.',
      },
      {
        id: 'c',
        text: 'Porque a troca física apaga automaticamente o Windows da estação.',
        errorReason:
          'Erro: substituir um periférico não apaga o sistema operacional.',
      },
      {
        id: 'd',
        text: 'Porque cabos novos só funcionam se a bandeja estiver vazia.',
        errorReason:
          'Erro: a alimentação de papel é requisito para imprimir, não para reconhecer interface elétrica/rede.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 9 do Desenvolvimento enfatiza que a substituição física de um equipamento ou componente não garante operação imediata sem driver, porta, IP e ajuste de propriedades.',
  },
  {
    id: 'Q26',
    level: 'N2',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 6.7 e 11.5 (Configuração de rede)',
    question:
      'No diagnóstico presencial N2, após identificar conflito no IP 192.168.10.50, por que NÃO basta dar um ping em 192.168.10.51 e assumir que ele está livre?',
    options: [
      {
        id: 'a',
        text: 'Porque um dispositivo desligado, em suspensão ou com firewall bloqueando ICMP não responde ao teste; é obrigatório verificar registros, reservas, escopo DHCP e obter autorização.',
      },
      {
        id: 'b',
        text: 'Porque o comando ping altera automaticamente o gateway da sub-rede para .51.',
        errorReason:
          'Erro: ping é apenas ferramenta de diagnóstico ICMP e não altera configurações de gateway.',
      },
      {
        id: 'c',
        text: 'Porque o endereço 192.168.10.51 é um IP público da internet.',
        errorReason:
          'Erro: a faixa 192.168.0.0/16 é rede privada (RFC 1918), usada no case como exemplo didático.',
      },
      {
        id: 'd',
        text: 'Porque impressoras em rede não utilizam endereços IP.',
        errorReason:
          'Erro: impressoras conectadas em rede TCP/IP dependem de endereçamento único na sub-rede.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'As Seções 6.7 e 11.5 reforçam que a simples ausência de resposta a um teste de rede não garante disponibilidade; é indispensável consultar política de DHCP, reservas e registros com autorização.',
  },
  {
    id: 'Q27',
    level: 'N2',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 6.8, 9.5 e 11.6 (Driver)',
    question:
      'Após restaurar a conectividade IP da impressora, o teste de impressão chegou ao equipamento, mas saiu com formatação visual incorreta. O que causou esse comportamento no case?',
    options: [
      {
        id: 'a',
        text: 'Utilização de driver genérico ou legado na estação de trabalho, que permitia comunicar mas interpretava incorretamente cores, resolução e comandos do modelo.',
      },
      {
        id: 'b',
        text: 'O fato de a usuária ter aberto o chamado às 09h00 em vez de 10h00.',
        errorReason:
          'Erro: horário de abertura não interfere na renderização de página.',
      },
      {
        id: 'c',
        text: 'A remoção prévia dos 7 documentos antigos da fila de impressão.',
        errorReason:
          'Erro: limpar a fila preparou um ambiente limpo e não causa distorção de driver.',
      },
      {
        id: 'd',
        text: 'O uso de papel A4 padrão na bandeja de entrada.',
        errorReason:
          'Erro: folha A4 era o formato compatível; o erro de formatação vinha do software/driver.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Na Seção 6.8 (evidências E07 e E08), o driver genérico/legado mantinha comunicação básica, mas distorcia comandos de impressão até ser substituído pelo driver oficial compatível.',
  },
  {
    id: 'Q28',
    level: 'N2',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 11.6 e 12.4 (Segurança de driver)',
    question:
      'Ao atualizar o driver de um periférico (impressora, scanner ou webcam) em uma estação corporativa no N2, qual regra de segurança deve ser seguida?',
    options: [
      {
        id: 'a',
        text: 'Baixar pacotes de qualquer site de terceiros ou instaladores genéricos para agilizar.',
        errorReason:
          'Erro: pacotes de origem desconhecida introduzem risco de malware e incompatibilidade (Seção 11.6).',
      },
      {
        id: 'b',
        text: 'Obter o pacote em fonte oficial do fabricante, validar compatibilidade com modelo e sistema operacional e respeitar permissões administrativas.',
      },
      {
        id: 'c',
        text: 'Desabilitar o antivírus e o controle de contas para instalar qualquer executável.',
        errorReason:
          'Erro: enfraquece a segurança da estação sem justificativa técnica.',
      },
      {
        id: 'd',
        text: 'Manter o driver legado se pelo menos a impressão em preto e branco sair borrada.',
        errorReason:
          'Erro: validação funcional exige nitidez, cores e formatação íntegra.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'A Seção 11.6 e o POP-IMP-001 (12.4) exigem driver de fonte oficial do fabricante, compatível com o modelo e SO, instalado conforme permissões do nível N2.',
  },
  {
    id: 'Q29',
    level: 'N2',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 10.4 e 10.5 (Validação)',
    question:
      'Para considerar um atendimento presencial N2 em impressora multifuncional colorida pronto para encerramento, qual sequência de validação é necessária?',
    options: [
      {
        id: 'a',
        text: 'Apenas conferir se o LED verde acendeu e ir embora sem imprimir.',
        errorReason:
          'Erro: indicador visual normalizado não garante comunicação na rede, driver correto nem qualidade de saída.',
      },
      {
        id: 'b',
        text: 'Validar física, conectividade e software, executar testes em preto e branco e em cores e obter a confirmação da usuária imprimindo seu próprio documento.',
      },
      {
        id: 'c',
        text: 'Realizar apenas um ping no IP da impressora.',
        errorReason:
          'Erro: conectividade de rede sozinha não valida suprimento, alimentação nem interpretação do driver.',
      },
      {
        id: 'd',
        text: 'Reiniciar o computador da usuária e fechar o chamado automaticamente.',
        errorReason:
          'Erro: o POP-IMP-001 (12.4) proíbe encerrar o chamado sem validação funcional e confirmação do usuário.',
      },
    ],
    correctOptionId: 'b',
    correctExplanation:
      'As Seções 10.1–10.6 mostram a validação completa em camadas, testes P&B (E09) e em cores (E10) e a confirmação final da usuária às 11:45.',
  },
  {
    id: 'Q30',
    level: 'N2',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas N2 · Depuração de Front-end em Suporte Avançado',
    question:
      'Um chamado de falha em página web interna chega ao N2 após triagem N1 confirmar que não é cache. Quais evidências técnicas o N2 deve coletar no navegador antes de escalonar um bug de front-end ao N3?',
    options: [
      {
        id: 'a',
        text: 'Erros no Console do DevTools, código HTTP e resposta das requisições na aba Network (sem expor tokens/senhas), navegador/versão e passos exatos para reproduzir.',
      },
      {
        id: 'b',
        text: 'Apenas o número de série do cabo HDMI do monitor.',
        errorReason:
          'Erro: cabo de vídeo não explica erro de lógica, API ou renderização no navegador.',
      },
      {
        id: 'c',
        text: 'Apenas reiniciar o spooler de impressão do Windows.',
        errorReason:
          'Erro: o serviço de spooler trata filas de impressão, não aplicações web.',
      },
      {
        id: 'd',
        text: 'Copiar e colar tokens JWT de sessão e senhas do usuário em texto aberto no ticket.',
        errorReason:
          'Erro: viola segurança e privacidade (Seção 11.1); tokens e credenciais devem ser sanitizados.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Um handoff N2 → N3 de qualidade para desenvolvimento front-end entrega passos reprodutíveis, versão do navegador, erros de Console e status HTTP da aba Network com dados sensíveis sanitizados.',
  },
  {
    id: 'Q31',
    level: 'N2',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas N2 · Integração Front-end e Rede Local',
    question:
      'No N2, ao testar uma aplicação web na estação de um usuário, a interface carrega o HTML, mas falha ao buscar dados da API local exibindo erro de CORS ou certificado HTTPS inválido no console. Qual é a interpretação correta?',
    options: [
      {
        id: 'a',
        text: 'Trata-se de bloqueio de segurança de origem/TLS entre navegador e servidor ou proxy, exigindo escalonamento com evidência do erro para N3 (Front-end/Infra).',
      },
      {
        id: 'b',
        text: 'Significa que o teclado do usuário está com defeito físico.',
        errorReason:
          'Erro: erros de CORS e TLS ocorrem na comunicação HTTP/HTTPS entre navegador e API.',
      },
      {
        id: 'c',
        text: 'Resolve-se substituindo o cartucho de tinta da impressora.',
        errorReason:
          'Erro: suprimento de impressão não tem vínculo com APIs web.',
      },
      {
        id: 'd',
        text: 'Basta pedir ao usuário para desativar permanentemente toda a segurança do navegador.',
        errorReason:
          'Erro: contornar validações TLS/segurança no cliente é prática insegura e não resolve para os demais usuários.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'O N2 identifica corretamente via Console/Network que há erro de política CORS ou certificado, documenta a evidência e escalona ao N3 responsável sem tentar gambiarras inseguras.',
  },
  {
    id: 'Q32',
    level: 'N2',
    domain: 'Troca de Periféricos',
    sourceRef: 'Práticas N2 · Substituição de Periféricos e Inventário',
    question:
      'Após substituir presencialmente um periférico com defeito (ex.: leitor biométrico, headset USB ou impressora de etiqueta) em uma estação de trabalho, o que o N2 deve registrar além do teste funcional?',
    options: [
      {
        id: 'a',
        text: 'Atualização do inventário/patrimônio (ativo anterior e novo), porta/driver utilizado, evidência de validação com o usuário e destino do item defeituoso.',
      },
      {
        id: 'b',
        text: 'Nada; basta deixar a peça antiga sobre a mesa do setor.',
        errorReason:
          'Erro: sem atualização de inventário e registro no chamado, perde-se rastreabilidade de ativos e controle de estoque (Seção 13.3).',
      },
      {
        id: 'c',
        text: 'Apenas o nome comercial de outra empresa fictícia.',
        errorReason:
          'Erro: registros devem refletir os ativos reais ou sanitizados conforme o ambiente.',
      },
      {
        id: 'd',
        text: 'Excluir o histórico do chamado para economizar banco de dados.',
        errorReason:
          'Erro: o histórico e as evidências garantem auditoria e base de conhecimento.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 13.3 (Melhorias preventivas) destaca o inventário de equipamentos com modelo, localização e identificação para facilitar diagnósticos futuros e controle de ativos.',
  },
  {
    id: 'Q33',
    level: 'N2',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 6.4 e 9.3 (Fila de impressão)',
    question:
      'No momento em que o técnico N2 limpa a fila de impressão com 7 tarefas pendentes no Windows, qual afirmação descreve corretamente o efeito dessa ação?',
    options: [
      {
        id: 'a',
        text: 'Ela remove trabalhos antigos em erro que poderiam interferir nos testes controlados subsequentes, mas não corrige por si só defeitos físicos, IP ou driver.',
      },
      {
        id: 'b',
        text: 'Ela substitui automaticamente o driver legado pelo driver oficial do fabricante.',
        errorReason:
          'Erro: limpar o spooler não instala nem altera pacotes de driver.',
      },
      {
        id: 'c',
        text: 'Ela elimina fisicamente papel preso dentro do mecanismo da impressora.',
        errorReason:
          'Erro: obstrução mecânica requer inspeção física presencial (E04-A).',
      },
      {
        id: 'd',
        text: 'Ela resolve conflitos de IP duplicados no switch da rede.',
        errorReason:
          'Erro: o spooler atua na fila de trabalhos do sistema operacional, não na atribuição de endereços IP.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Tanto a Seção 6.4 quanto a Seção 13.1 frisam que a limpeza da fila é uma preparação controlada para os testes, jamais uma resolução automática da causa raiz.',
  },
  {
    id: 'Q34',
    level: 'N2',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 11.2 (Controle de acesso)',
    question:
      'Em uma inspeção N2, identifica-se que a solução exige alteração em um servidor de impressão centralizado ou mudança na política de sub-rede corporativa. Como proceder?',
    options: [
      {
        id: 'a',
        text: 'Escalonar para o N3 ou equipe de infraestrutura responsável, pois alterações em servidores e políticas globais excedem o escopo N2.',
      },
      {
        id: 'b',
        text: 'Usar a conta de um colega ausente sem registro para alterar o servidor.',
        errorReason:
          'Erro: viola controle de acesso, rastreabilidade e segurança da informação (Seção 11.2).',
      },
      {
        id: 'c',
        text: 'Encerrar o chamado informando que não existe solução possível.',
        errorReason:
          'Erro: existe solução mediante escalonamento ao nível competente.',
      },
      {
        id: 'd',
        text: 'Desconectar todos os cabos do rack do andar para reiniciar os switches.',
        errorReason:
          'Erro: causa indisponibilidade generalizada e está totalmente fora do escopo.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'As Seções 2.4 e 8.3 determinam novo escalonamento ao N3/equipe responsável sempre que houver necessidade de alterar servidores, infraestrutura central ou políticas corporativas.',
  },
  {
    id: 'Q35',
    level: 'N2',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Práticas N2 · Incorporação de Vídeo em Página Web',
    question:
      'Na seção 02 desta landing page, o vídeo de referência ilustra o case e é incorporado a partir do Vimeo. O que a interface oferece para trocar esse vídeo?',
    options: [
      {
        id: 'a',
        text: 'O vídeo de referência é exibido como conteúdo ilustrativo; a página não oferece envio ou substituição de vídeos.',
      },
      {
        id: 'b',
        text: 'Qualquer visitante pode substituir o vídeo incorporado ao editar diretamente o servidor do Vimeo.',
        errorReason:
          'Erro: a página apenas incorpora o vídeo de referência e não concede acesso de edição ao Vimeo.',
      },
      {
        id: 'c',
        text: 'O navegador substitui automaticamente o vídeo por qualquer arquivo encontrado no dispositivo.',
        errorReason:
          'Erro: a interface não acessa arquivos locais nem faz substituições automáticas.',
      },
      {
        id: 'd',
        text: 'O vídeo é enviado ao site por um formulário oculto assim que a página abre.',
        errorReason:
          'Erro: não há formulário de envio nem upload de mídia nesta página.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'O vídeo é uma referência incorporada para ilustrar o case. A interface não permite anexar ou substituir arquivos de vídeo.',
  },
  {
    id: 'Q36',
    level: 'N2',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 6.5 (Suprimentos)',
    question:
      'Após substituir um cartucho com nível crítico (< 5% estimado) por uma unidade compatível na etapa N2, qual conferência imediata deve ser feita antes de passar para os próximos testes?',
    options: [
      {
        id: 'a',
        text: 'Verificar se o equipamento e o sistema operacional reconheceram corretamente o novo suprimento instalado e seu status.',
      },
      {
        id: 'b',
        text: 'Apagar todas as impressoras instaladas na rede da empresa.',
        errorReason:
          'Erro: ação destrutiva sem relação com a troca de suprimento.',
      },
      {
        id: 'c',
        text: 'Trocar o endereço IP da impressora antes mesmo de fechar a tampa de suprimentos.',
        errorReason:
          'Erro: é preciso validar o reconhecimento do suprimento e fechar compartimentos antes de avançar na sequência.',
      },
      {
        id: 'd',
        text: 'Desativar o monitoramento de suprimentos no driver para ocultar futuros alertas.',
        errorReason:
          'Erro: ocultar alertas compromete o controle preventivo de consumíveis (Seção 13.3).',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Na Seção 6.5 e 5.2 (Desenvolvimento), após instalar o cartucho compatível, o técnico confere imediatamente seu reconhecimento e estado apresentado pelo equipamento/sistema.',
  },

  // =========================================================================
  // NÍVEL N3 — ESCALONAMENTO ESPECIALIZADO, INFRAESTRUTURA E FRONT-END
  // =========================================================================
  {
    id: 'Q37',
    level: 'N3',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 3.4 e 8.3 (Critério N3)',
    question:
      'No atendimento do chamado INC-2026-0042 (NexaLog), por que o nível N3 NÃO foi acionado?',
    options: [
      {
        id: 'a',
        text: 'Porque todas as condições encontradas (cartucho, papel preso, conflito de IP local e driver na estação) permaneceram dentro da alçada técnica do N2, sem defeito de placa, firmware ou infraestrutura central.',
      },
      {
        id: 'b',
        text: 'Porque o N3 nunca atende chamados relacionados a equipamentos ou rede.',
        errorReason:
          'Erro: a Seção 8.3 lista casos em que o N3 seria acionado, como falha persistente de hardware interno, firmware ou infraestrutura central.',
      },
      {
        id: 'c',
        text: 'Porque a impressora voltou a funcionar apenas limpando a fila no N1.',
        errorReason:
          'Erro: a investigação remota N1 foi inconclusiva e exigiu quatro correções presenciais no N2.',
      },
      {
        id: 'd',
        text: 'Porque o modelo da impressora era desconhecido, impedindo qualquer atendimento.',
        errorReason:
          'Erro: mesmo sem modelo comercial especificado na simulação, o N2 tratou todas as condições gerais e registrou as limitações documentais.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conforme a Seção 8.3, o N3 só seria acionado se houvesse falha persistente de hardware interno, problema de firmware, falha em serviço centralizado ou inconsistência fora da alçada do N2.',
  },
  {
    id: 'Q38',
    level: 'N3',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 8.3 e POP-IMP-001 12.3',
    question:
      'Suponha que, mesmo após trocar o cartucho, desobstruir o papel, corrigir o IP e instalar o driver oficial, a impressora continuasse apresentando falha eletrônica interna ou erro de firmware. Qual deveria ser a decisão do N2?',
    options: [
      {
        id: 'a',
        text: 'Escalonar para o N3 ou assistência técnica especializada, documentando todas as etapas e testes já validados.',
      },
      {
        id: 'b',
        text: 'Soldar componentes da placa lógica no local sem autorização ou manual técnico.',
        errorReason:
          'Erro: manutenção eletrônica interna sem alçada viola segurança e escopo (Seção 2.4 e 11.4).',
      },
      {
        id: 'c',
        text: 'Forçar o fechamento do chamado como resolvido apesar da falha persistir.',
        errorReason:
          'Erro: viola o critério de encerramento (Seção 10.6 e POP-IMP-001 12.4).',
      },
      {
        id: 'd',
        text: 'Devolver o chamado ao N0 para refazer a ficha inicial.',
        errorReason:
          'Erro: retornar ao N0 após investigação presencial completa gera retrabalho sem sentido.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Pelo POP-IMP-001 (12.3) e Seção 8.3, suspeita de falha eletrônica interna persistente ou problema de firmware exige escalonamento ao N3 ou equipe especializada.',
  },
  {
    id: 'Q39',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Arquitetura de Dados Única',
    question:
      'Em uma aplicação web de suporte/case study que exibe o mesmo incidente em um diálogo interativo e em um relatório técnico completo, qual prática de desenvolvimento front-end (N3) evita divergência entre as duas telas?',
    options: [
      {
        id: 'a',
        text: 'Separar os dados da camada visual em uma fonte única tipada (ex.: arquivo de dados centralizado), consumida tanto pelos componentes do diálogo quanto pelo relatório.',
      },
      {
        id: 'b',
        text: 'Copiar e colar manualmente os textos em dez componentes HTML diferentes.',
        errorReason:
          'Erro: duplicação de conteúdo causa inconsistências difíceis de manter quando qualquer dado muda.',
      },
      {
        id: 'c',
        text: 'Inventar valores dinâmicos aleatórios para horários e evidências a cada renderização.',
        errorReason:
          'Erro: viola a fidelidade documental; os fatos e evidências do case devem ser consistentes e rastreáveis.',
      },
      {
        id: 'd',
        text: 'Armazenar todo o relatório em uma única imagem JPEG sem texto selecionável.',
        errorReason:
          'Erro: prejudica acessibilidade, busca, responsividade e impressão.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Centralizar os dados em módulo único separado da UI (Single Source of Truth) garante consistência total entre o fluxo interativo e a documentação técnica, facilitando manutenção futura.',
  },
  {
    id: 'Q40',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Estado e Navegação Controlada',
    question:
      'Ao implementar um terminal interativo passo a passo (Etapa 01 a 12) em React/TypeScript, o usuário relata ao N3 que avançar e voltar está duplicando mensagens antigas na tela. Qual é a causa técnica típica e a solução adequada?',
    options: [
      {
        id: 'a',
        text: 'Acúmulo incorreto de estado (append sem reset/índice controlado); a solução é derivar a visualização diretamente do índice da etapa atual ou controlar o array de histórico de forma idempotente com keys únicas.',
      },
      {
        id: 'b',
        text: 'Problema no cabo de rede da impressora do Departamento Administrativo.',
        errorReason:
          'Erro: duplicação de elementos no DOM é bug de gerenciamento de estado no front-end.',
      },
      {
        id: 'c',
        text: 'Falta de tinta no cartucho colorido.',
        errorReason:
          'Erro: suprimentos físicos não afetam estado de componentes React.',
      },
      {
        id: 'd',
        text: 'Remover os botões Anterior e Próximo para impedir o usuário de voltar.',
        errorReason:
          'Erro: remove requisito essencial de navegação controlada em vez de corrigir o bug de estado.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Derivar o conteúdo exibido de um estado controlado (`currentStep`) e usar `key` estáveis evita duplicações ao avançar, retroceder, saltar pelo índice ou reiniciar.',
  },
  {
    id: 'Q41',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Acessibilidade e Responsividade',
    question:
      'Em uma demanda N3 de desenvolvimento front-end para um portal de atendimento técnico, quais requisitos garantem acessibilidade e usabilidade tanto em desktop quanto em mobile e impressão?',
    options: [
      {
        id: 'a',
        text: 'HTML semântico, contraste adequado, foco visível e navegação por teclado (Setas/Esc/Tab), atributos ARIA em painéis/modais, layout fluido responsivo e folha de estilo @media print.',
      },
      {
        id: 'b',
        text: 'Largura fixa de 1440px sem scroll horizontal bloqueado e texto cinza escuro sobre fundo preto.',
        errorReason:
          'Erro: largura fixa quebra em celulares e baixo contraste compromete legibilidade e WCAG.',
      },
      {
        id: 'c',
        text: 'Usar apenas elementos <div> clicáveis sem suporte a teclado nem rótulos acessíveis.',
        errorReason:
          'Erro: impede navegação por teclado (Tab/Enter) e prejudica leitores de tela.',
      },
      {
        id: 'd',
        text: 'Ocultar o relatório inteiro quando o usuário acionar Ctrl+P.',
        errorReason:
          'Erro: @media print deve ocultar apenas barras de navegação auxiliares, mantendo o relatório legível para impressão.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Semântica, contraste, suporte a teclado, ARIA, responsividade e CSS específico para impressão formam a base profissional de qualidade front-end.',
  },
  {
    id: 'Q42',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Gestão de Memória em Mídia Local',
    question:
      'Ao permitir que o usuário selecione e substitua um arquivo de vídeo local no navegador usando `URL.createObjectURL(file)`, qual boa prática o desenvolvedor front-end N3 deve implementar?',
    options: [
      {
        id: 'a',
        text: 'Chamar `URL.revokeObjectURL` na URL anterior ao substituir o vídeo ou desmontar o componente, evitando vazamento de memória (memory leak).',
      },
      {
        id: 'b',
        text: 'Criar milhares de Object URLs sem nunca revogar, confiando que o servidor remoto os apague.',
        errorReason:
          'Erro: Object URLs vivem na memória do navegador até o fechamento da aba ou revogação explícita.',
      },
      {
        id: 'c',
        text: 'Converter o vídeo em centenas de cookies HTTP.',
        errorReason:
          'Erro: cookies têm limite minúsculo (~4 KB) e são enviados em cabeçalhos de rede.',
      },
      {
        id: 'd',
        text: 'Bloquear o seletor de arquivos após o primeiro envio para impedir substituição.',
        errorReason:
          'Erro: impede o requisito funcional de substituir o vídeo atual.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Revogar a Object URL anterior ao trocar o arquivo ou desmontar o componente mantém o uso de memória sob controle no cliente.',
  },
  {
    id: 'Q43',
    level: 'N3',
    domain: 'Atendimento Remoto',
    sourceRef: 'INC-2026-0042 · Seção 8.3 (Infraestrutura central)',
    question:
      'Um incidente de impressão em rede escala até o N3 porque nenhum usuário de três andares consegue imprimir no servidor central de spooler, apesar das impressoras locais estarem saudáveis. Qual é o foco da atuação remota do N3?',
    options: [
      {
        id: 'a',
        text: 'Analisar o serviço centralizado de impressão, logs do servidor, políticas de rede/VLAN, ACLs e reservas DHCP corporativas.',
      },
      {
        id: 'b',
        text: 'Trocar o papel da bandeja de uma única sala.',
        errorReason:
          'Erro: falha sistêmica em três andares aponta para serviço centralizado ou rede, não bandeja unitária.',
      },
      {
        id: 'c',
        text: 'Substituir o mouse da recepção.',
        errorReason:
          'Erro: periférico individual não tem relação com servidor central de impressão.',
      },
      {
        id: 'd',
        text: 'Reescrever a landing page institucional da empresa.',
        errorReason:
          'Erro: interface web pública não gerencia filas centralizadas de impressão corporativa.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conforme a Seção 8.3, falha em serviço centralizado de impressão e infraestrutura de rede corporativa são responsabilidades típicas de N3/Infraestrutura.',
  },
  {
    id: 'Q44',
    level: 'N3',
    domain: 'Troca de Periféricos',
    sourceRef: 'INC-2026-0042 · Seção 13.3 (Padronização e Melhorias)',
    question:
      'Pensando em atuação estratégica N3 / Governança após incidentes recorrentes com drivers legados e conflitos de IP em trocas de periféricos, quais ações preventivas reduzem retrabalho futuro?',
    options: [
      {
        id: 'a',
        text: 'Inventário atualizado de impressoras/periféricos, gestão documentada de IPs e reservas DHCP, padronização de drivers homologados e base de conhecimento (ex.: POP-IMP-001).',
      },
      {
        id: 'b',
        text: 'Remover todos os manuais e proibir o registro de procedimentos operacionais padrão.',
        errorReason:
          'Erro: ausência de base de conhecimento aumenta o tempo de diagnóstico e o retrabalho (Seção 13.3).',
      },
      {
        id: 'c',
        text: 'Atribuir IPs aleatórios sem documentação para que ninguém saiba onde cada equipamento está.',
        errorReason:
          'Erro: gera novos conflitos de endereço IP e dificulta o suporte.',
      },
      {
        id: 'd',
        text: 'Instalar o mesmo driver genérico antigo em todas as máquinas independente do modelo.',
        errorReason:
          'Erro: drivers genéricos/legados causam distorções de formatação e perda de recursos (Seção 6.8).',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A tabela da Seção 13.3 lista exatamente essas melhorias preventivas: inventário, controle de suprimentos, gestão de endereçamento, padronização de drivers, base de conhecimento e manutenção preventiva.',
  },
  {
    id: 'Q45',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Qualidade e Tipagem',
    question:
      'Em um projeto front-end corporativo em TypeScript + Vite entregue ao N3 para correção ou evolução, o que garante que alterações no texto do caso ou no banco de questões não quebrem a interface em produção?',
    options: [
      {
        id: 'a',
        text: 'Interfaces/tipos estritos (`tsc -b`), validação do build de produção (`vite build`) e testes funcionais das interações antes de liberar.',
      },
      {
        id: 'b',
        text: 'Desabilitar o compilador TypeScript e subir alterações direto sem build.',
        errorReason:
          'Erro: omitir checagem de tipos e build permite que erros de sintaxe ou campos ausentes quebrem a página para o usuário.',
      },
      {
        id: 'c',
        text: 'Usar `any` em todas as propriedades para ignorar erros.',
        errorReason:
          'Erro: anula a segurança de contrato entre dados e componentes visuais.',
      },
      {
        id: 'd',
        text: 'Substituir arquivos `.ts` por arquivos `.txt` soltos sem importação.',
        errorReason:
          'Erro: sem estrutura tipada e importação no bundle, a interface não consome os dados com segurança.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Tipagem estrita, checagem `tsc -b`, `vite build` e validação do fluxo garantem estabilidade antes de entregar a demanda de desenvolvimento front-end.',
  },
  {
    id: 'Q46',
    level: 'N3',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Seção 7.5 e 11.3 (Integridade de evidências)',
    question:
      'Segundo os requisitos de produção de anexos e evidências (Seção 7.5 e 11.3), qual regra distingue corretamente uma simulação/protótipo de uma evidência operacional real?',
    options: [
      {
        id: 'a',
        text: 'Registros criados ilustrativamente devem ser identificados explicitamente como registro sintético/simulação (SIMULAÇÃO — DADOS FICTÍCIOS), jamais apresentados como captura real de produção.',
      },
      {
        id: 'b',
        text: 'Usar IPs públicos reais de clientes e credenciais verdadeiras para dar "mais realismo" à demonstração.',
        errorReason:
          'Erro: a Seção 7.5 proíbe expressamente dados reais de clientes, IPs públicos, credenciais e números de série reais.',
      },
      {
        id: 'c',
        text: 'Omitir qualquer aviso de simulação para que o avaliador acredite ser um log de produção.',
        errorReason:
          'Erro: viola o princípio de integridade das evidências (Seção 11.3).',
      },
      {
        id: 'd',
        text: 'Criar códigos de erro de fabricante inventados mesmo quando o modelo não foi especificado.',
        errorReason:
          'Erro: a Seção 13.4 destaca que, sem modelo definido, não se deve inventar códigos de erro nem referências comerciais.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'As Seções 7.5, 11.3 e 13.4 exigem transparência absoluta: evidências sintéticas precisam ser identificadas como simulação e não podem inventar dados de modelos não especificados.',
  },
  {
    id: 'Q47',
    level: 'N3',
    domain: 'Atendimento Presencial',
    sourceRef: 'INC-2026-0042 · Seção 3.3 e 13.4 (Limitações documentais)',
    question:
      'Caso o cenário simulado da NexaLog seja reproduzido futuramente em um ambiente físico real pelo N2/N3, quais informações pendentes precisam ser levantadas no equipamento real antes da execução?',
    options: [
      {
        id: 'a',
        text: 'Fabricante e modelo exato, significado oficial do LED no manual, sequência de abertura de compartimentos, referência comercial do cartucho, pacote exato do driver e política oficial de rede/SLA.',
      },
      {
        id: 'b',
        text: 'Nenhuma; os exemplos didáticos 192.168.10.50 e P2 valem obrigatoriamente para qualquer empresa real.',
        errorReason:
          'Erro: a Seção 1 e 13.4 reforçam que IPs, horários e prioridade P2 do relatório são ilustrativos para a simulação.',
      },
      {
        id: 'c',
        text: 'Apenas a cor da parede da sala onde a impressora será instalada.',
        errorReason:
          'Erro: irrelevante para os procedimentos técnicos listados na Seção 3.3.',
      },
      {
        id: 'd',
        text: 'Somente o nome fictício da usuária do case.',
        errorReason:
          'Erro: em operação real utilizam-se dados operacionais autorizados do solicitante real, respeitando a política da organização.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 3.3 e a Seção 14.1 listam essas limitações documentais exatas que precisam ser complementadas ao identificar o modelo real e a política institucional.',
  },
  {
    id: 'Q48',
    level: 'N3',
    domain: 'Desenvolvimento Front-end',
    sourceRef: 'Engenharia Front-end N3 · Segurança XSS / Conteúdo Externo',
    question:
      'Em uma demanda N3 de desenvolvimento front-end onde textos de chamados ou relatórios são renderizados na interface web, qual cuidado de segurança previne injeção de script (XSS)?',
    options: [
      {
        id: 'a',
        text: 'Renderizar strings como texto escapado pelo JSX/DOM em vez de injetar HTML bruto não sanitizado via `dangerouslySetInnerHTML`, além de validar URLs externas com `rel="noopener noreferrer"`.',
      },
      {
        id: 'b',
        text: 'Executar `eval()` em todo texto vindo do histórico de chamados.',
        errorReason:
          'Erro: `eval()` em entradas textuais abre vulnerabilidade crítica de execução arbitrária de código.',
      },
      {
        id: 'c',
        text: 'Desativar todas as políticas de CORS e CSP do servidor.',
        errorReason:
          'Erro: remove camadas importantes de defesa no navegador.',
      },
      {
        id: 'd',
        text: 'Inserir scripts inline diretamente nas descrições dos chamados.',
        errorReason:
          'Erro: prática insegura que viabiliza ataques XSS.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'O escape automático de texto via JSX e links externos seguros (`noopener noreferrer`) protegem a aplicação contra XSS e tabnabbing.',
  },
  {
    id: 'Q49',
    level: 'N3',
    domain: 'Troca de Periféricos',
    sourceRef: 'POP-IMP-001 · Etapa 1 a 10 (Ciclo completo)',
    question:
      'No procedimento operacional padrão POP-IMP-001, qual é a ordem lógica correta que conecta inspeção física, lógica e encerramento após uma troca de componente ou correção?',
    options: [
      {
        id: 'a',
        text: 'Identificação → Estado inicial → Conexões → Suprimentos → Alimentação de papel → Fila → Conectividade/IP → Driver → Validação (P&B/Cores) → Registro e confirmação do usuário.',
      },
      {
        id: 'b',
        text: 'Encerramento imediato → Troca aleatória de IP → Remoção de papel → Abertura do chamado.',
        errorReason:
          'Erro: inverte completamente a sequência diagnóstica e encerra sem validar.',
      },
      {
        id: 'c',
        text: 'Instalação de driver não oficial → Forçar tampa → Ignorar validação com usuário.',
        errorReason:
          'Erro: viola três proibições expressas da Seção 12.4 do POP-IMP-001.',
      },
      {
        id: 'd',
        text: 'Limpar fila e encerrar sem testar conectividade nem impressão colorida.',
        errorReason:
          'Erro: ignora etapas essenciais de diagnóstico e validação funcional.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'A Seção 12.2 do relatório define exatamente as Etapas 1 a 10 do POP-IMP-001 nessa ordem progressiva e controlada.',
  },
  {
    id: 'Q50',
    level: 'N3',
    domain: 'Escalonamento & Governança',
    sourceRef: 'INC-2026-0042 · Conclusão Técnica e Rastreabilidade',
    question:
      'Qual lição técnica central resume a integração entre N0, N1, N2 e N3 demonstrada pelo case NexaLog (INC-2026-0042)?',
    options: [
      {
        id: 'a',
        text: 'A indisponibilidade de um serviço pode resultar da combinação de múltiplas condições independentes em camadas distintas (física, suprimentos, rede e software), exigindo investigação progressiva, rastreabilidade e respeito às alçadas.',
      },
      {
        id: 'b',
        text: 'Todo problema de TI tem sempre uma única causa simples que pode ser adivinhada pela cor de um LED.',
        errorReason:
          'Erro: o case demonstrou justamente o oposto — quatro condições independentes além da fila acumulada.',
      },
      {
        id: 'c',
        text: 'Documentação, handoff e POPs são burocracias dispensáveis quando o técnico já resolveu o problema.',
        errorReason:
          'Erro: sem documentação, evidências e POP-IMP-001, não há rastreabilidade nem redução de retrabalho futuro.',
      },
      {
        id: 'd',
        text: 'Qualquer técnico N0 pode alterar IPs de rede e código front-end de produção sem autorização.',
        errorReason:
          'Erro: viola controle de acesso, governança e limites de alçada entre N0, N1, N2 e N3.',
      },
    ],
    correctOptionId: 'a',
    correctExplanation:
      'Conforme a Conclusão Técnica e Seção 13.1, a resolução estruturada depende de visão em camadas, testes individuais, evidências rastreáveis e atuação coordenada entre níveis.',
  },
];
