Pick one of a few short options, in place: format, bit depth, a mode. A toggle group of separate pill buttons (no shared track); the chosen one carries `aria-pressed="true"` (or the `.active` class).

```jsx
<Segmented label="Format" options={[{ value: 'wav', label: 'WAV' }, { value: 'flac', label: 'FLAC' }]} value={format} onChange={setFormat} />
```

Use Tabs to switch between views, Select for more than about six options or long labels, and a Switch for on/off. Items wrap onto a second row when they run out of width. Pass `disabled` on an option, or on the whole group: the chosen option stays visible, dimmed, so the current value is still readable. With plain markup, use `role="radiogroup"` and `role="radio"` with `aria-checked` instead when arrow-key movement between options is implemented.
