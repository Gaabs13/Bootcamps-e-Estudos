import { useEffect, useState } from 'react';
import { ArrowLeft, Printer, ShieldAlert } from 'lucide-react';
import {
  CASE_METADATA,
  EVIDENCES,
  REPORT_DATA,
  REPORT_SECTIONS,
  ROOT_CONDITIONS_VS_OPERATIONAL,
  TIMELINE,
} from '../data/caseData';

interface TechnicalReportViewProps {
  onClose: () => void;
}

export function TechnicalReportView({ onClose }: TechnicalReportViewProps) {
  const [activeSec, setActiveSec] = useState<string>('sec-01');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const scrollToReportSection = (id: string) => {
    setActiveSec(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="report-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Relatório Técnico Completo INC-2026-0042"
    >
      <header className="report-topbar">
        <div className="report-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              <ArrowLeft size={16} aria-hidden="true" />
              Retornar ao case
            </button>
            <div>
              <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)' }}>
                RELATÓRIO TÉCNICO COMPLETO · {CASE_METADATA.caseId}
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                {CASE_METADATA.company} — 14 tópicos estruturais
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => window.print()}
          >
            <Printer size={16} aria-hidden="true" />
            Imprimir relatório
          </button>
        </div>
      </header>

      <div className="report-layout">
        <aside className="report-toc" aria-label="Navegação do relatório técnico">
          <p className="report-toc-title">SUMÁRIO (14 TÓPICOS)</p>
          <nav className="report-toc-list">
            {REPORT_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`report-toc-link ${activeSec === sec.id ? 'active' : ''}`}
                onClick={() => scrollToReportSection(sec.id)}
              >
                <span className="mono" style={{ fontSize: '0.72rem' }}>
                  {sec.number}.
                </span>
                <span>{sec.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="report-content">
          {/* Header Banner */}
          <div className="report-section-card" style={{ borderColor: 'var(--accent-border)' }}>
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)', marginBottom: '6px' }}>
              {CASE_METADATA.contextLabel}
            </div>
            <h1
              style={{
                margin: '0 0 12px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
              }}
            >
              RELATÓRIO TÉCNICO — SIMULAÇÃO DE ATENDIMENTO DE SUPORTE DE TI
            </h1>
            <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)' }}>
              <ShieldAlert
                size={15}
                style={{ verticalAlign: 'text-bottom', marginRight: '6px', color: 'var(--warn-amber)' }}
                aria-hidden="true"
              />
              <strong>Aviso de Simulação e Sanitização:</strong> {CASE_METADATA.simulationNotice}
            </p>
          </div>

          {/* 1. IDENTIFICAÇÃO */}
          <section id="sec-01" className="report-section-card">
            <h2>
              <span className="sec-num">01</span>
              Identificação do projeto e dos autores
            </h2>
            <p>
              Documentação técnica de um atendimento simulado desenvolvido no projeto avaliativo{' '}
              <strong>{REPORT_DATA.sec01.project}</strong>, abordando uma impressora multifuncional
              compartilhada no Departamento Administrativo da <strong>{CASE_METADATA.company}</strong>.
            </p>
            <ul>
              <li><strong>Autor:</strong> {REPORT_DATA.sec01.author}</li>
              <li><strong>Papéis e responsabilidades:</strong> {REPORT_DATA.sec01.roles}</li>
              <li><strong>Ambiente:</strong> {REPORT_DATA.sec01.environment}</li>
            </ul>
          </section>

          {/* 2. SERVIÇO, CENÁRIO E OBJETIVO */}
          <section id="sec-02" className="report-section-card">
            <h2>
              <span className="sec-num">02</span>
              Serviço, cenário e objetivo do atendimento
            </h2>
            <h3>2.1 Contextualização e distinção das condições encontradas</h3>
            <p>
              O serviço atendido consiste na disponibilização de impressão em rede por meio de
              impressora multifuncional compartilhada. Ao longo da investigação presencial, foram
              identificadas quatro condições distintas — além da fila acumulada como condição operacional
              decorrente:
            </p>
            <ul>
              {ROOT_CONDITIONS_VS_OPERATIONAL.conditions.map((c) => (
                <li key={c.index}>
                  <strong>{c.index}. {c.title} ({c.layer}):</strong> {c.summary}
                </li>
              ))}
            </ul>
            <p>
              <strong>Condição operacional (não causa-raiz independente):</strong>{' '}
              {ROOT_CONDITIONS_VS_OPERATIONAL.operationalQueue.description}
            </p>

            <h3>2.2 Objetivo geral e 2.3 Objetivos específicos</h3>
            <p>
              Documentar um atendimento de suporte de TI completo, demonstrando identificação,
              investigação e resolução de diferentes condições em uma impressora compartilhada em rede:
            </p>
            <ul>
              {REPORT_DATA.sec02.specificObjectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>

            <h3>2.4 Escopo e limites</h3>
            <p><strong>Incluído:</strong> {REPORT_DATA.sec02.scopeIncluded}</p>
            <p><strong>Não incluído:</strong> {REPORT_DATA.sec02.scopeExcluded}</p>
          </section>

          {/* 3. LEITURA DA DOCUMENTAÇÃO E REGRAS */}
          <section id="sec-03" className="report-section-card">
            <h2>
              <span className="sec-num">03</span>
              Leitura da documentação e regras aplicáveis
            </h2>
            <h3>3.1 Informações consideradas</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Informação considerada</th>
                    <th>Efeito no atendimento</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec03.consideredInfo.map((row) => (
                    <tr key={row.item}>
                      <td><strong>{row.item}</strong></td>
                      <td>{row.info}</td>
                      <td>{row.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>3.2 Regras técnicas e operacionais</h3>
            <ul>
              {REPORT_DATA.sec03.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>

            <h3>3.3 Limitações documentais</h3>
            <p>Como fabricante e modelo exato da impressora não foram especificados, não é possível determinar com precisão:</p>
            <ul>
              {REPORT_DATA.sec03.documentaryLimitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>

            <h3>3.4 Critério de escalonamento</h3>
            <p>{REPORT_DATA.sec03.escalationCriteria}</p>
          </section>

          {/* 4. REGISTRO, CLASSIFICAÇÃO E PRIORIZAÇÃO */}
          <section id="sec-04" className="report-section-card">
            <h2>
              <span className="sec-num">04</span>
              Registro, classificação e priorização do chamado
            </h2>
            <h3>4.1 Registro do incidente</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Campo</th>
                    <th>Registro</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec04.registrationTable.map((row) => (
                    <tr key={row.field}>
                      <td><strong>{row.field}</strong></td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>4.2 Classificação, 4.3 Impacto, 4.4 Urgência e 4.5 Prioridade</h3>
            <ul>
              <li><strong>Tipo:</strong> {REPORT_DATA.sec04.classification.type}</li>
              <li><strong>Categoria:</strong> {REPORT_DATA.sec04.classification.category}</li>
              <li><strong>Subcategorias:</strong> {REPORT_DATA.sec04.classification.subcategories}</li>
              <li><strong>Impacto:</strong> {CASE_METADATA.impact}</li>
              <li><strong>Urgência:</strong> {CASE_METADATA.urgency}</li>
              <li><strong>Prioridade proposta:</strong> {CASE_METADATA.priority}</li>
            </ul>

            <h3>4.6 Critério de reavaliação</h3>
            <ul>
              {REPORT_DATA.sec04.reevaluationCriteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          {/* 5. LINHA DO TEMPO E COMUNICAÇÃO */}
          <section id="sec-05" className="report-section-card">
            <h2>
              <span className="sec-num">05</span>
              Linha do tempo e comunicação do atendimento
            </h2>
            <h3>5.1 Linha do tempo simulada (09:00 – 11:50)</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Horário</th>
                    <th>Nível</th>
                    <th>Atividade</th>
                    <th>Resultado</th>
                  </tr>
                </thead>
                <tbody>
                  {TIMELINE.map((t) => (
                    <tr key={`${t.time}-${t.activity}`}>
                      <td className="mono">{t.time}</td>
                      <td className="mono">{t.level}</td>
                      <td>{t.activity}</td>
                      <td>{t.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>5.2–5.5 Comunicações estruturadas e Handoff</h3>
            {REPORT_DATA.sec05.communications.map((comm) => (
              <div key={comm.title} className="quote-card">
                <strong style={{ color: 'var(--text-primary)' }}>{comm.title}</strong>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                  {comm.meta}
                </div>
                <blockquote>{comm.quote}</blockquote>
              </div>
            ))}
          </section>

          {/* 6. INVESTIGAÇÃO TÉCNICA E DIAGNÓSTICO */}
          <section id="sec-06" className="report-section-card">
            <h2>
              <span className="sec-num">06</span>
              Investigação técnica e diagnóstico
            </h2>
            <h3>6.3 Sequência de inspeção presencial N2</h3>
            <ol>
              {REPORT_DATA.sec06.n2Sequence.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>

            <h3>6.4 Investigação da fila de impressão (condição operacional)</h3>
            <p>
              Identificados 7 trabalhos pendentes/em erro (08:46–09:10). A limpeza da fila foi executada
              como preparação controlada do ambiente de testes, e não como correção de causa-raiz.
            </p>

            <h3>6.5–6.8 Diagnósticos 1 a 4 (Cartucho, Papel, IP e Driver)</h3>
            <ul>
              <li><strong>Diagnóstico 1 — Cartucho insuficiente:</strong> nível &lt; 5% estimado; substituído por unidade compatível e conferido reconhecimento.</li>
              <li><strong>Diagnóstico 2 — Papel preso:</strong> folha A4 parcialmente tracionada e dobrada entre bandeja e fusor/roletes; removida cuidadosamente no sentido de saída e bandeja realinhada.</li>
              <li><strong>Diagnóstico 3 — Conflito de IP:</strong> na rede ilustrativa 192.168.10.0/24 (gateway 192.168.10.1), IP 192.168.10.50 em conflito alterado com autorização para 192.168.10.51 após conferir política e DHCP.</li>
              <li><strong>Diagnóstico 4 — Driver genérico/legado:</strong> impressão após recuperação da rede saiu com formatação incorreta; substituído por driver oficial compatível do fabricante.</li>
            </ul>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Parâmetro (Exemplo ilustrativo de rede)</th>
                    <th>Valor ilustrativo</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec06.ipExampleTable.map((row) => (
                    <tr key={row.param}>
                      <td>{row.param}</td>
                      <td className="mono">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>6.9 Matriz consolidada de diagnóstico</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Condição</th>
                    <th>Evidência esperada</th>
                    <th>Intervenção</th>
                    <th>Resultado esperado</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec06.diagnosticMatrix.map((row) => (
                    <tr key={row.condition}>
                      <td><strong>{row.condition}</strong></td>
                      <td>{row.expectedEvidence}</td>
                      <td>{row.intervention}</td>
                      <td>{row.expectedResult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. EVIDÊNCIAS TÉCNICAS E RASTREABILIDADE */}
          <section id="sec-07" className="report-section-card">
            <h2>
              <span className="sec-num">07</span>
              Evidências técnicas e rastreabilidade
            </h2>
            <h3>7.3 Registros sintéticos das evidências (E01–E10 e E04-A)</h3>
            <div className="evidence-grid">
              {EVIDENCES.map((ev) => (
                <article key={ev.id} className="evidence-card">
                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', marginBottom: '4px' }}>
                    {ev.id} · {ev.timestamp} · {ev.responsible}
                  </div>
                  <h4 style={{ margin: '0 0 6px', fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                    {ev.title}
                  </h4>
                  <p style={{ margin: '0 0 6px', fontSize: '0.84rem' }}>{ev.description}</p>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-primary)' }}>
                    <strong>Resultado / Decisão:</strong> {ev.resultOrDecision}
                  </p>
                </article>
              ))}
            </div>

            <h3>7.4 Matriz de rastreabilidade</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Hipótese ou condição</th>
                    <th>Evidências</th>
                    <th>Decisão técnica</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec07.traceabilityMatrix.map((row) => (
                    <tr key={row.condition}>
                      <td>{row.condition}</td>
                      <td className="mono">{row.evidences}</td>
                      <td>{row.decision}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: '0.84rem' }}><strong>7.5 Requisitos de anexos:</strong> {REPORT_DATA.sec07.annexRules}</p>
          </section>

          {/* 8. ESCALONAMENTO, TRANSFERÊNCIA E CONTINGÊNCIA */}
          <section id="sec-08" className="report-section-card">
            <h2>
              <span className="sec-num">08</span>
              Escalonamento, transferência e contingência
            </h2>
            <h3>8.1–8.2 Handoff N1 → N2 e informações transferidas</h3>
            <ul>
              {REPORT_DATA.sec08.handoffItems.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <h3>8.3 Justificativa para não acionar N3</h3>
            <ul>
              {REPORT_DATA.sec08.whyNotN3.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <h3>8.4 Contingência operacional e 8.5 Critérios de encerramento</h3>
            <p>{REPORT_DATA.sec08.contingency}</p>
            <p><strong>Critérios para encerramento do escalonamento:</strong> {REPORT_DATA.sec08.closureCriteria}</p>
          </section>

          {/* 9. SOLUÇÕES APLICADAS E RESULTADOS */}
          <section id="sec-09" className="report-section-card">
            <h2>
              <span className="sec-num">09</span>
              Soluções aplicadas e resultados
            </h2>
            {REPORT_DATA.sec09.map((item) => (
              <div key={item.title} style={{ marginBottom: '12px' }}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </section>

          {/* 10. VALIDAÇÃO TÉCNICA E CONFIRMAÇÃO DO USUÁRIO */}
          <section id="sec-10" className="report-section-card">
            <h2>
              <span className="sec-num">10</span>
              Validação técnica e confirmação do usuário
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div>
                <h3>10.1 Validação física</h3>
                <ul>{REPORT_DATA.sec10.physical.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3>10.2 Conectividade</h3>
                <ul>{REPORT_DATA.sec10.connectivity.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3>10.3 Software</h3>
                <ul>{REPORT_DATA.sec10.software.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>

            <h3>10.4 Testes funcionais</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Teste</th>
                    <th>Objetivo</th>
                    <th>Resultado na simulação</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec10.functionalTests.map((t) => (
                    <tr key={t.test}>
                      <td><strong>{t.test}</strong></td>
                      <td>{t.objective}</td>
                      <td style={{ color: 'var(--accent)' }}>{t.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p><strong>10.5 Confirmação da usuária:</strong> {REPORT_DATA.sec10.userConfirmation}</p>
            <p><strong>10.6 Critério de encerramento:</strong> {REPORT_DATA.sec10.closureCriterion}</p>
          </section>

          {/* 11. SEGURANÇA DA INFORMAÇÃO E PRIVACIDADE */}
          <section id="sec-11" className="report-section-card">
            <h2>
              <span className="sec-num">11</span>
              Segurança da informação e privacidade
            </h2>
            {REPORT_DATA.sec11.map((sec) => (
              <div key={sec.title}>
                <h3>{sec.title}</h3>
                <p>{sec.text}</p>
              </div>
            ))}
          </section>

          {/* 12. BASE DE CONHECIMENTO — POP-IMP-001 */}
          <section id="sec-12" className="report-section-card">
            <h2>
              <span className="sec-num">12</span>
              Base de conhecimento — {REPORT_DATA.sec12Pop.code}
            </h2>
            <p>
              <strong>{REPORT_DATA.sec12Pop.title}</strong> | Versão: {REPORT_DATA.sec12Pop.version} | Público-alvo:{' '}
              {REPORT_DATA.sec12Pop.audience} | Objetivo: {REPORT_DATA.sec12Pop.objective}
            </p>
            <p><strong>12.1 Quando utilizar:</strong> {REPORT_DATA.sec12Pop.whenToUse}</p>
            <h3>12.2 Procedimento padronizado (Etapas 1 a 10)</h3>
            <ol>
              {REPORT_DATA.sec12Pop.steps.map((st) => (
                <li key={st.step}>
                  <strong>{st.step}:</strong> {st.detail}
                </li>
              ))}
            </ol>
            <p><strong>12.3 Critérios de escalonamento:</strong> {REPORT_DATA.sec12Pop.escalation}</p>
            <h3>12.4 Cuidados e limitações</h3>
            <ul>
              {REPORT_DATA.sec12Pop.precautions.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p><strong>12.5 Registro mínimo do procedimento:</strong> {REPORT_DATA.sec12Pop.minimumRecord}</p>
          </section>

          {/* 13. LIÇÕES APRENDIDAS E MELHORIAS */}
          <section id="sec-13" className="report-section-card">
            <h2>
              <span className="sec-num">13</span>
              Lições aprendidas e melhorias
            </h2>
            <h3>13.1 Lições técnicas</h3>
            <p>{REPORT_DATA.sec13.technicalLessons}</p>
            <h3>13.2 Lições operacionais</h3>
            <p>{REPORT_DATA.sec13.operationalLessons}</p>
            <h3>13.3 Melhorias preventivas propostas</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Melhoria</th>
                    <th>Objetivo</th>
                    <th>Benefício esperado</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec13.improvements.map((imp) => (
                    <tr key={imp.item}>
                      <td><strong>{imp.item}</strong></td>
                      <td>{imp.objective}</td>
                      <td>{imp.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>13.4 Limitações da simulação</h3>
            <p>{REPORT_DATA.sec13.simulationLimitations}</p>
          </section>

          {/* 14. REFERÊNCIAS E ANEXOS */}
          <section id="sec-14" className="report-section-card">
            <h2>
              <span className="sec-num">14</span>
              Referências e anexos
            </h2>
            <h3>14.1 Referências</h3>
            <ul>
              {REPORT_DATA.sec14.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>

            <h3>14.2 Relação de anexos</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Anexo</th>
                    <th>Conteúdo</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_DATA.sec14.annexes.map((a) => (
                    <tr key={a.code}>
                      <td className="mono"><strong>{a.code}</strong></td>
                      <td>{a.content}</td>
                      <td>{a.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Conclusão Técnica</h3>
            <p style={{ color: 'var(--text-primary)' }}>{REPORT_DATA.sec14.finalConclusion}</p>
          </section>
        </main>
      </div>
    </div>
  );
}
