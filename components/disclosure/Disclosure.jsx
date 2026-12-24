import React from 'react';
/* The chevron inlines Lucide's ChevronRight path (see the note in Select.jsx); a real app imports
   it from lucide-react. */

export function Disclosure({ label, summary, open, onToggle, disabled = false, children }) {
  const bodyId = React.useId();
  return (
    <div className={`ds-disclosure${open ? ' open' : ''}`}>
      <button type="button" className="ds-disclosure-head" disabled={disabled}
        aria-expanded={open} aria-controls={open ? bodyId : undefined} onClick={onToggle}>
        <span className="ds-disclosure-label">{label}</span>
        {!open && <span className="ds-disclosure-summary" title={summary}>{summary}</span>}
        <svg className="ds-disclosure-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </button>
      {open && <div id={bodyId} className="ds-disclosure-body">{children}</div>}
    </div>
  );
}
