Numeric parameter control (volume, opacity, zoom, pan, quality). The filled track shows progress toward max. Track uses `--inset-rail` for a recessed appearance; fill gets a self-edge so the active portion reads as a lit segment.

**The tick rail is recommended, and on by default.** It is drawn by the track's `::after` and needs no markup. Keep it unless a slider has a reason not to, and decide per slider. Never hand-roll a range input outside `.ds-slider-track`. Two custom properties control it, set on `.ds-slider-track` or any ancestor:

- `--ticks`: number of intervals; the rail shows `--ticks + 1` ticks, both ends included. Default 20 (a 5% scale).
- `--ticks-major`: every Nth tick is drawn tall. Default: equal to `--ticks`, so only the two ends are tall.

Make the ticks mean something:

| Slider | Setting | Why |
|---|---|---|
| Continuous (opacity, volume) | default | 5% reference scale |
| Discrete, ≤ 40 stops (`step` set) | `--ticks: (max - min) / step`, with `step` on the input | every tick is a value the knob can land on |
| Bipolar (pan, exposure ±) | `--ticks-major: 10` | tall tick marks zero |
| Discrete with natural groups | e.g. `--ticks: 24; --ticks-major: 6` | groups read at a glance |

Discrete with more than 40 stops: keep the default scale. Ticks must never imply stops that don't exist.

**When to omit the rail** (add `.no-ticks` to `.ds-slider-track`, or `ticks={false}` on `<Slider>`):

- The slider is continuous or very dense, and a generic 5% scale tells the reader nothing about its unit (milliseconds, dB).
- Its position-to-value mapping is non-linear, so evenly spaced ticks would misstate the scale.
- The control already has its own scale or labelled marks next to it (a vertical fader with a dB scale).
- Its row is tight, and the rail's added height (about 13px) would break alignment with neighbouring labels and readouts.

An app that omits the rail should note the decision in its own design docs.

```html
<div class="ds-slider-field">
  <div class="ds-slider-head"><span class="ds-slider-label">Quality</span><span class="ds-slider-value">7</span></div>
  <div class="ds-slider-track" data-ds-track style="--ticks:9">
    <div class="ds-slider-fill" style="width:66.667%"></div>
    <div class="ds-slider-knob" style="left:calc(66.667% - 7px)"></div>
    <input type="range" min="1" max="10" step="1" value="7" aria-label="Quality">
  </div>
</div>
```

```jsx
<Slider label="Opacity" value={opacity} onChange={setOpacity} valueLabel={`${opacity}%`} />
<Slider label="Quality" value={q} min={1} max={10} step={1} onChange={setQ} valueLabel={q} />   {/* ticks derived: 9 */}
<Slider label="Pan" value={pan} min={-100} max={100} ticksMajor={10} onChange={setPan} />
```

Use `accent="secondary"` sparingly to mark a parameter as "live"/recording.
