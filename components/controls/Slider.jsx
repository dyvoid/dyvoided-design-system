import React from 'react';

// Tick rail is recommended and on by default; `ticks={false}` omits it. Discrete sliders (step set, at most 40 stops) get one tick per stop;
// otherwise a decorative 20-interval scale. `ticks` / `ticksMajor` override.
const MAX_STOP_TICKS = 40;

function defaultTicks(min, max, step) {
  if (!step) return 20;
  const n = (max - min) / step;
  return Number.isInteger(n) && n <= MAX_STOP_TICKS ? n : 20;
}

export function Slider({ value = 50, min = 0, max = 100, step, onChange, label, valueLabel, accent = 'primary', disabled = false, ticks, ticksMajor }) {
  const pct = ((value - min) / (max - min)) * 100;
  const showTicks = ticks !== false;
  const n = typeof ticks === 'number' ? ticks : defaultTicks(min, max, step);
  const major = ticksMajor ?? n;
  const tickStep = `calc((100% - 1px) / ${n})`;
  const color = accent === 'secondary' ? 'var(--accent-1-500)' : 'var(--primary)';
  return (
    <div style={{ fontFamily: 'var(--font-body)', width: '100%', opacity: disabled ? 0.5 : 1 }}>
      {(label || valueLabel) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          {label && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>}
          {valueLabel !== undefined && <span style={{ fontSize: 'var(--text-base)', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', fontWeight: 500, fontFeatureSettings: 'var(--tnum)', letterSpacing: '-0.01em' }}>{valueLabel}</span>}
        </div>
      )}
      <div data-ds-track="" style={{ height: 4, borderRadius: 2, background: 'var(--control-track)', position: 'relative' }}>
        <div style={{ height: 4, borderRadius: 2, position: 'absolute', left: 0, top: 0, width: `${pct}%`, background: color }} />
        <div style={{ position: 'absolute', top: -5, left: `calc(${pct}% - 7px)`, width: 14, height: 14, boxSizing: 'border-box', borderRadius: '50%', background: 'linear-gradient(180deg,var(--gray-50),var(--gray-100))', boxShadow: 'var(--shadow-sm)', border: `2px solid ${color}` }} />
        <input
          type="range" min={min} max={max} step={step} value={value} disabled={disabled}
          onChange={(e) => onChange && onChange(Number(e.target.value))}
          style={{ position: 'absolute', inset: '-7px 0', width: '100%', height: 22, opacity: 0, cursor: disabled ? 'not-allowed' : 'pointer', margin: 0 }}
        />
      </div>
      {showTicks && <div aria-hidden="true" style={{
        height: 7, marginTop: 6, opacity: 0.5, pointerEvents: 'none',
        background: [
          `repeating-linear-gradient(to right,var(--gray-600) 0 1px,transparent 1px calc(${tickStep} * ${major})) 0 0/100% 7px no-repeat`,
          `repeating-linear-gradient(to right,var(--gray-600) 0 1px,transparent 1px ${tickStep}) 0 0/100% 4px no-repeat`,
        ].join(','),
      }} />}
    </div>
  );
}
