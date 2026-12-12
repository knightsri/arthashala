# Temple theme

The default theme for Arthashala - A school of Wealth: soft, warm pastels (peach, salmon, lavender, ochre, sage) on cream, with concentric circles, spirals and symmetric halves as decoration. "Temple Night" is the dark variant.

- Tokens live in `tokens.json`. The build turns them into CSS custom properties.
- Decorative geometry appears in headers, empty states and track cards, never behind numbers or charts.
- Every text and background pair in `contrast` must meet WCAG AA (4.5:1) in both modes. CI checks this (`tests/content/theme.test.ts`).
- Chart colors are a separate color-blind-safe palette in each mode.

New themes are a contribution type: copy this folder, change the tokens, and make the contrast test pass.
