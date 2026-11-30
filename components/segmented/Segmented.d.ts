import React from 'react';

export interface SegmentedOption<T = string> {
  value: T;
  label: React.ReactNode;
  /** Tooltip text. */
  title?: string;
  disabled?: boolean;
}
export interface SegmentedProps<T = string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange?: (value: T) => void;
  /** Accessible name of the group (there is no visible label of its own). */
  label: string;
  /** Disables every option. */
  disabled?: boolean;
}
