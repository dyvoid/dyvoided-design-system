A row that opens in place. Closed, it shows its label and current value, so a choice is folded, never hidden. Use it for secondary settings in a dialog or side panel; use Tabs when the sections are alternatives.

Stack rows in `.ds-disclosure-group` (top hairline plus one under each row). Each row opens on its own: the component is controlled, so an app that wants one open at a time keeps that in its state.

**Keyboard:** the head is a `<button>` with `aria-expanded`; Enter and Space toggle it. The body is rendered only while open, so closed content is out of the tab order.

```jsx
<div className="ds-disclosure-group">
  <Disclosure label="Format" summary="WAV, 24-bit" open={open} onToggle={() => setOpen(!open)}>
    {fields}
  </Disclosure>
</div>
```
