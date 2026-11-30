import { ExternalLink, Film } from 'lucide-react';
import { CASE_METADATA } from '../data/caseData';

export function VideoSection() {
  return (
    <section id="video" className="section-block video-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-kicker">
            <Film size={14} aria-hidden="true" />
            SEÇÃO 02 · VÍDEO ILUSTRATIVO
          </span>
          <h2 className="section-title">
            Uma visão audiovisual do case {CASE_METADATA.caseId}
          </h2>
          <p className="section-subtitle">
            Este vídeo ilustra o case descrito neste site e complementa a
            leitura do cenário, da investigação e das soluções apresentadas.
          </p>
        </div>

        <div className="video-layout video-layout-centered" data-reveal>
          <div className="video-stage">
            <div className="video-aspect">
              <iframe
                src={CASE_METADATA.vimeoEmbedUrl}
                title={`Vídeo ilustrativo do case ${CASE_METADATA.caseId}`}
                allow="autoplay; picture-in-picture; clipboard-write; encrypted-media"
                allowFullScreen
              />
            </div>
            <div className="video-caption">
              <span className="mono">VÍDEO DE REFERÊNCIA · CASE NEXALOG</span>
              <a
                href={CASE_METADATA.vimeoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir vídeo original <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
