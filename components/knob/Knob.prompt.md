Rotary numeric control for dense parameter racks (audio effects, image adjustments). Use a Slider where there is a full row to spare; use a Knob where many parameters sit side by side.

The arc is `--primary`. A range that crosses zero draws its arc from zero, not from the minimum. The readout has one fixed width, so a rack keeps its size while values change.

**Keyboard:** the dial is a `role="slider"`. Arrows step (Shift: a tenth), PageUp/PageDown take ten steps, Home/End go to the ends. Handled keys stop there; others reach the app's shortcuts. In the type-in field Enter commits and Escape cancels, and both return focus to the dial.

**Pointer:** drag up or down (Shift: fine), wheel to step, double-click or Ctrl/Cmd+click to reset, click the readout to type.

```html
<div class="ds-knob">
  <div class="ds-knob-dial" role="slider" tabindex="0" aria-label="Gain" aria-valuemin="-24" aria-valuemax="24" aria-valuenow="0" aria-valuetext="0.0 dB">
    <svg viewBox="0 0 48 48" aria-hidden="true">…track, value arc, cap, pointer…</svg>
  </div>
  <span class="ds-knob-label-row"><span class="ds-knob-label">Gain</span></span>
  <button type="button" class="ds-knob-value-text ds-tnum" aria-label="Gain value, type to set">0.0 dB</button>
</div>
```

```jsx
<Knob label="Gain" value={gain} min={-24} max={24} step={0.1} defaultValue={0}
  format={(v) => `${v.toFixed(1)} dB`} onChange={setGain} />
<Knob label="Freq" value={hz} min={20} max={20000} scale="log" defaultValue={1000} onChange={setHz} />
```
