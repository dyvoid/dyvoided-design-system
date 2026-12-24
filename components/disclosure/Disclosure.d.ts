import React from 'react';

export interface DisclosureProps {
  /** What the row holds; with the summary it is the button's accessible name. */
  label: string;
  /** The current value in one line, shown while closed (ellipsis, full text on hover). */
  summary: string;
  open: boolean;
  onToggle: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}
