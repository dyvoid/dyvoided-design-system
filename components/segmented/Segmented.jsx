import React from 'react';

/**
 * Pick one of a few short options in place: a toggle group of buttons with
 * aria-pressed. For switching views use Tabs; for long lists use Select.
 */
export function Segmented({ options, value, onChange, label, disabled }) {
  return (
    <div className={`ds-segmented${disabled ? ' disabled' : ''}`} role="group" aria-label={label}>
      {options.map((opt) => {
        const selected = opt.value === value;
        const off = disabled || opt.disabled;
        return (
          <button
            key={String(opt.value)}
            type="button"
            className="ds-segmented-item"
            aria-pressed={selected}
            disabled={off}
            title={opt.title}
            onClick={() => !off && onChange && onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
