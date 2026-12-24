import React from 'react';

export interface KnobProps {
  label: string;
  /** Shown beside the label, e.g. a help icon with a Tooltip. */
  aside?: React.ReactNode;
  value: number;
  min: number;
  max: number;
  /** Value step for keys and the wheel; log knobs step 1% of the range in log space. */
  step?: number;
  /** "log" for frequencies and Q; "quad" turns finely near the minimum (fade times). */
  scale?: 'linear' | 'log' | 'quad';
  /** What double-click and Ctrl/Cmd+click reset to. Default: min. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** The value as text, e.g. "-3.0 dB". */
  format?: (value: number) => string;
  /** Reads a typed value; null rejects it. Default: the number in the text, units ignored. */
  parse?: (text: string) => number | null;
  disabled?: boolean;
}
