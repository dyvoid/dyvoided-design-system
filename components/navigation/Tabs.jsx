import React from 'react';

export function Tabs({ items, activeId, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4, borderBottom: 'var(--border-width) solid var(--border-subtle)', fontFamily: 'var(--font-body)' }}>
      {items.map((item) => {
        const active = item.id === activeId;
        const off = !!item.disabled;
        return (
          <button key={item.id} disabled={off} onClick={() => !off && onChange && onChange(item.id)} data-ds-focus="" style={{
            background: 'none', border: 'none', cursor: off ? 'not-allowed' : 'pointer', position: 'relative',
            padding: '8px 4px', marginBottom: -1,
            fontSize: 'var(--text-sm)', fontWeight: active ? 600 : 500,
            color: off ? 'var(--text-disabled)' : active ? 'var(--text-primary)' : 'var(--text-tertiary)',
            display: 'flex', alignItems: 'center', gap: 8,
            transition: `color var(--duration-fast) var(--ease-standard)`,
          }}>
            {item.label}
            {active && <span style={{
              position: 'absolute', left: 4, right: 4, bottom: -1, height: 2, borderRadius: 1,
              background: 'var(--primary)',
            }} />}
          </button>
        );
      })}
    </div>
  );
}
