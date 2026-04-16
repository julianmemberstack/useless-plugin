import { useState, useEffect } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const _w = window as any;

function useTheme() {
  const React = _w.__SHIPSTUDIO_REACT__;
  const CtxRef = _w.__SHIPSTUDIO_PLUGIN_CONTEXT_REF__;
  if (CtxRef && React?.useContext) {
    const ctx = React.useContext(CtxRef);
    if (ctx) return ctx.theme;
  }
  // Fall back to legacy global
  const directCtx = _w.__SHIPSTUDIO_PLUGIN_CONTEXT__;
  if (directCtx) return directCtx.theme;
  throw new Error('Plugin context not available.');
}

// ---------------------------------------------------------------------------
// Modal
// ---------------------------------------------------------------------------

function UselessModal({ onClose }: { onClose: () => void }) {
  const theme = useTheme();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 360,
          borderRadius: 12,
          background: theme.bgPrimary,
          color: theme.textPrimary,
          border: `1px solid ${theme.border}`,
          padding: '32px 24px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>🙃</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
          This plugin is useless
        </div>
        <div style={{ fontSize: 13, color: theme.textMuted, marginBottom: 24 }}>
          It does absolutely nothing. You're welcome.
        </div>
        <button
          onClick={onClose}
          className="btn-secondary"
          style={{ fontSize: 13, cursor: 'pointer' }}
        >
          OK
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Toolbar Button
// ---------------------------------------------------------------------------

function ToolbarButton() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        title="Useless Plugin"
        className="toolbar-icon-btn"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      </button>
      {modalOpen && <UselessModal onClose={() => setModalOpen(false)} />}
    </>
  );
}

// ---------------------------------------------------------------------------
// Module exports
// ---------------------------------------------------------------------------

export const name = 'Useless Plugin';

export const slots = {
  toolbar: ToolbarButton,
};

export function onActivate() {
  console.log('[useless-plugin] Activated. Not that it matters.');
}

export function onDeactivate() {
  console.log('[useless-plugin] Deactivated. You won\'t notice a difference.');
}
