import React from 'react';

/* KEYBOARD CONTRACT: the dial is a role="slider".
     Arrow keys step (Shift: a tenth), PageUp/PageDown take ten steps, Home/End go to the ends.
     Handled keys do not bubble; unhandled ones pass on to the app's own shortcuts.
     Enter commits a typed value, Escape drops it; both return focus to the dial.
   POINTER: drag up/down (Shift: fine), wheel steps, double-click or Ctrl/Cmd+click resets,
   a click on the readout types a value. */

const SWEEP = 270; // degrees from min to max
const DRAG_PX = 200; // pixels of vertical drag for the whole range

function toNorm(v, min, max, curve) {
  if (curve === 'log') return Math.log(v / min) / Math.log(max / min);
  const t = (v - min) / (max - min);
  return curve === 'quad' ? Math.sqrt(Math.max(0, t)) : t;
}

function fromNorm(n, min, max, curve) {
  const t = Math.max(0, Math.min(1, n));
  if (curve === 'log') return min * Math.pow(max / min, t);
  return min + (curve === 'quad' ? t * t : t) * (max - min);
}

function arcPath(cx, cy, r, a0, a1) {
  const p = (a) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
}

export function Knob({ label, aside, value, min, max, step, scale = 'linear', defaultValue = min, onChange, format = String, parse, disabled = false }) {
  const log = scale === 'log' && min > 0;
  const curve = log ? 'log' : scale === 'quad' ? 'quad' : 'linear';
  const drag = React.useRef(null);
  const [typing, setTyping] = React.useState(null);
  const cancelled = React.useRef(false);

  const clampStep = (v, fine = false) => {
    const c = Math.max(min, Math.min(max, v));
    if (!log && step) {
      const qStep = fine ? step / 10 : step;
      const q = Math.round((c - min) / qStep) * qStep + min;
      return Math.max(min, Math.min(max, Number(q.toFixed(8))));
    }
    return log ? Number(c.toPrecision(fine ? 5 : 4)) : c;
  };
  const set = (v, fine = false) => {
    const next = clampStep(v, fine);
    if (next !== value && onChange) onChange(next);
  };
  /* One key or wheel step: in value terms for linear knobs, in log space for log ones. */
  const nudge = (steps) => {
    const fine = !Number.isInteger(steps);
    if (log) set(fromNorm(toNorm(value, min, max, curve) + steps * 0.01, min, max, curve), fine);
    else set(value + steps * (step ?? (max - min) / 100), fine);
  };

  /* A native wheel listener: React's are passive, so they could not stop the page scrolling. */
  const dial = React.useRef(null);
  const nudgeRef = React.useRef(nudge);
  nudgeRef.current = nudge;
  React.useEffect(() => {
    const el = dial.current;
    if (!el || disabled) return;
    const onWheel = (e) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      e.stopPropagation();
      nudgeRef.current((e.deltaY < 0 ? 1 : -1) * (e.shiftKey ? 0.1 : 1));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [disabled]);

  const n = Math.max(0, Math.min(1, toNorm(value, min, max, curve)));
  const a0 = -SWEEP / 2;
  const a = a0 + n * SWEEP;
  // Bipolar ranges (e.g. -24..+24 dB) draw their arc from the centre.
  const zero = min < 0 && max > 0 ? a0 + toNorm(0, min, max, curve) * SWEEP : a0;
  const [arcFrom, arcTo] = a >= zero ? [zero, a] : [a, zero];
  const rad = ((a - 90) * Math.PI) / 180;

  const commitTyped = () => {
    if (cancelled.current) { cancelled.current = false; return; }
    if (typing !== null) {
      const v = parse ? parse(typing) : Number(typing.replace(',', '.').replace(/[^\d.+\-eE]/g, ''));
      if (v !== null && Number.isFinite(v) && typing.trim() !== '') set(v);
    }
    setTyping(null);
  };
  const backToDial = () => queueMicrotask(() => dial.current?.focus({ preventScroll: true }));

  const onKeyDown = (e) => {
    if (disabled || e.ctrlKey || e.metaKey || e.altKey) return;
    const fine = e.shiftKey ? 0.1 : 1;
    switch (e.key) {
      case 'ArrowUp': case 'ArrowRight': nudge(fine); break;
      case 'ArrowDown': case 'ArrowLeft': nudge(-fine); break;
      case 'PageUp': nudge(10); break;
      case 'PageDown': nudge(-10); break;
      case 'Home': set(min); break;
      case 'End': set(max); break;
      default: return;
    }
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className={`ds-knob${disabled ? ' disabled' : ''}`}>
      <div
        ref={dial} role="slider" tabIndex={disabled ? -1 : 0} className="ds-knob-dial"
        aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value}
        aria-valuetext={format(value)} aria-disabled={disabled || undefined}
        title={`${label}: ${format(value)} (drag, wheel or arrows; Shift: fine; double-click or Ctrl+click: reset)`}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (disabled || e.button !== 0) return;
          if (e.ctrlKey || e.metaKey) { e.preventDefault(); set(defaultValue); return; }
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.focus({ preventScroll: true });
          drag.current = { y: e.clientY, n, id: e.pointerId };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const next = d.n + ((d.y - e.clientY) / DRAG_PX) * (e.shiftKey ? 0.1 : 1);
          // Re-anchor so Shift can be pressed mid-drag without a jump.
          drag.current = { ...d, y: e.clientY, n: Math.max(0, Math.min(1, next)) };
          set(fromNorm(next, min, max, curve), e.shiftKey);
        }}
        onPointerUp={(e) => { if (drag.current?.id === e.pointerId) drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onDoubleClick={() => !disabled && set(defaultValue)}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path className="ds-knob-track" d={arcPath(24, 24, 18, a0, a0 + SWEEP)} />
          {arcTo - arcFrom > 0.5 && <path className="ds-knob-value" d={arcPath(24, 24, 18, arcFrom, arcTo)} />}
          <circle className="ds-knob-cap" cx="24" cy="24" r="12.5" />
          <line className="ds-knob-pointer" x1="24" y1="24" x2={24 + 10 * Math.cos(rad)} y2={24 + 10 * Math.sin(rad)} />
        </svg>
      </div>
      <span className="ds-knob-label-row">
        <span className="ds-knob-label">{label}</span>
        {aside}
      </span>
      {typing === null ? (
        <button type="button" className="ds-knob-value-text ds-tnum" disabled={disabled}
          aria-label={`${label} value, type to set`}
          onClick={() => { cancelled.current = false; setTyping(String(Number(value.toPrecision(6)))); }}>
          {format(value)}
        </button>
      ) : (
        <input className="ds-knob-input ds-tnum" aria-label={`${label} value`} autoFocus value={typing} size={7}
          onChange={(e) => setTyping(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); commitTyped(); cancelled.current = true; backToDial(); }
            else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancelled.current = true; setTyping(null); backToDial(); }
          }}
          onBlur={commitTyped} />
      )}
    </div>
  );
}
