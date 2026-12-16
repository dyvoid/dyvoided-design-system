import React from 'react';

export interface SliderProps {
  value?: number;
  min?: number;
  max?: number;
  /** Snap increment. With at most 40 stops, the tick rail shows one tick per stop. */
  step?: number;
  onChange?: (value: number) => void;
  label?: string;
  valueLabel?: string | number;
  accent?: 'primary' | 'secondary';
  disabled?: boolean;
  /** Tick-rail intervals. Default: (max - min) / step when discrete, else 20. `false` omits the rail. */
  ticks?: number | false;
  /** Every Nth tick is drawn tall. Default: ticks (ends only). Use ticks / 2 to mark zero on bipolar controls. */
  ticksMajor?: number;
}
