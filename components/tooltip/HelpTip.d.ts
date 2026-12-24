import React from 'react';

export interface HelpTipProps {
  /** The explanation shown in the bubble. */
  text: string;
  /** What it explains; prefixes the accessible name. */
  label?: string;
  /** Replaces the `ds-helptip` class on the anchor, for a readout that keeps its own look. */
  className?: string;
  /** What the bubble explains, in place of the help icon. */
  children?: React.ReactNode;
}
