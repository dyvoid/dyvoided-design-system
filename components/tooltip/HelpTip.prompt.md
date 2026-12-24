An explanation of a sentence or two behind a help icon or a readout. Use Tooltip instead for a short name of an icon button.

The bubble wraps at a fixed width. `HelpTip` draws it in the page body, so clipping or scrolling containers don't cut it off; it goes above the anchor, or below when there is no room. Where nothing can clip it, the CSS alone is enough: put the bubble inside the anchor and it shows on hover and focus.

**Keyboard:** the anchor is a tab stop whose accessible name carries the text. Escape hides the bubble and is not swallowed.

```html
<span class="ds-helptip" tabindex="0" role="img" aria-label="Ratio: how hard the peaks are held">
  <svg class="ds-helptip-icon">…</svg>
  <span class="ds-helptip-bubble">How hard the peaks are held.</span>
</span>
```

```jsx
<HelpTip label="Ratio" text="How hard the peaks are held." />
```
