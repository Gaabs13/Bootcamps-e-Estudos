import { useState } from 'react';
import { List, X } from 'lucide-react';
import { GLOBAL_INDEX_ITEMS, type GlobalNavItem } from '../data/caseData';

interface GlobalIndexProps {
  onNavigate: (item: GlobalNavItem) => void;
}

export function GlobalIndex({ onNavigate }: GlobalIndexProps) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        className="global-index-toggle no-print"
        onClick={() => setOpen(true)}
        aria-label="Abrir índice geral de navegação"
      >
        <List size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
        Índice geral (11)
      </button>
    );
  }

  return (
    <aside
      className="global-index-panel no-print"
      aria-label="Índice geral da apresentação"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>
          ÍNDICE GERAL DO CASE
        </span>
        <button
          type="button"
          className="btn-ghost"
          style={{ padding: '4px 6px' }}
          onClick={() => setOpen(false)}
          aria-label="Fechar índice geral"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <nav className="global-index-list">
        {GLOBAL_INDEX_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="global-index-btn"
            onClick={() => {
              onNavigate(item);
              setOpen(false);
            }}
          >
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
              {item.number}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
