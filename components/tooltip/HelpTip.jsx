import React from 'react';
import { createPortal } from 'react-dom';
/* The icon inlines Lucide's CircleHelp paths (see the note in select/Select.jsx); a real app imports
   it from lucide-react. */

/* The bubble is drawn in the page body at a fixed position, so scrolling or clipping containers
   don't cut it off. It shows on hover or keyboard focus. Escape hides it and goes on to do
   whatever else it does there. With `children`, they are what the bubble explains (a readout)
   in place of the icon. */
export function HelpTip({ text, label, className, children }) {
  const anchor = React.useRef(null);
  const bubble = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const [pos, setPos] = React.useState(null);

  React.useLayoutEffect(() => {
    if (!open) { setPos(null); return; }
    const update = () => {
      const anchorEl = anchor.current;
      const bubbleEl = bubble.current;
      if (!anchorEl || !bubbleEl) return;
      if (anchorEl.getClientRects().length === 0) { setOpen(false); return; }
      const a = anchorEl.getBoundingClientRect();
      if (a.bottom < 0 || a.top > window.innerHeight || a.right < 0 || a.left > window.innerWidth) { setOpen(false); return; }
      const b = bubbleEl.getBoundingClientRect();
      const margin = 8;
      const left = Math.max(margin, Math.min(a.left, window.innerWidth - b.width - margin));
      // Above the icon when there is room, else below it.
      const top = a.top - b.height - 7 >= margin ? a.top - b.height - 7 : a.bottom + 7;
      setPos((prev) => (prev && prev.left === left && prev.top === top ? prev : { left, top }));
    };
    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, text]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);

  return (
    <span ref={anchor} className={className ?? 'ds-helptip'} tabIndex={0} role="img"
      aria-label={label ? `${label}: ${text}` : text}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children ?? (
        <svg className="ds-helptip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg>
      )}
      {open && createPortal(
        <span ref={bubble} role="tooltip" className="ds-helptip-bubble floating"
          style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden' }}>{text}</span>,
        document.body
      )}
    </span>
  );
}
