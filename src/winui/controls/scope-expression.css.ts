export const scopeExpressionCss = String.raw`
/* Compound path editors use the existing TextBox brush and corner tokens.
   Height remains content-driven so wrapped paths keep the same field surface.
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/CommonStyles/TextBox_themeresources.xaml#L23-L30
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/CommonStyles/TextBox_themeresources.xaml#L48-L65
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/CommonStyles/TextBox_themeresources.xaml#L194-L199 */
.fwt-scope-editor {
  --fwt-scope-editor-border-width: 1px;
  --fwt-scope-editor-min-height: 34px;
  align-items: center;
  background: var(--winui-control-fill-default);
  border: var(--fwt-scope-editor-border-width) solid var(--winui-control-stroke-default);
  border-bottom-color: var(--winui-control-strong-stroke-default);
  border-radius: var(--winui-control-corner-radius);
  display: inline-flex;
  gap: 4px;
  min-height: var(--fwt-scope-editor-min-height);
  max-width: 100%;
  min-width: 240px;
  padding: 0 11px;
  position: relative;
  width: fit-content;
}

.fwt-scope-editor > .fwt-scope-expression {
  flex: 1;
}

/* Keep the small action in the last standard-height line when the path wraps.
   https://github.com/microsoft/fluentui/blob/4aa1084999a8c1ac7245724ad6c76210fe80acf6/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts */
.fwt-scope-editor > .fui-Button {
  --fwt-scope-editor-action-size: 24px;
  align-self: flex-end;
  height: var(--fwt-scope-editor-action-size);
  margin-block-end: calc((var(--fwt-scope-editor-min-height) - 2 * var(--fwt-scope-editor-border-width) - var(--fwt-scope-editor-action-size)) / 2);
}

.fwt-scope-editor:not([aria-disabled='true']),
.fwt-scope-expression[role='group'] .fwt-scope-expression-slash {
  cursor: text;
}

.fwt-scope-editor:hover:not([aria-disabled='true']) {
  background: var(--winui-control-fill-secondary);
}

.fwt-scope-editor:focus-within:not([aria-disabled='true']) {
  background: var(--winui-control-fill-input-active);
  border-color: var(--winui-control-stroke-default);
}

.fwt-scope-editor:focus-within::after {
  border-bottom: 2px solid var(--winui-accent-base);
  border-radius: inherit;
  content: '';
  inset: -1px;
  pointer-events: none;
  position: absolute;
}

.fwt-scope-editor[aria-disabled='true'] {
  background: var(--winui-control-fill-disabled);
  color: var(--winui-text-fill-disabled);
}

.fwt-scope-editor-header {
  align-items: baseline;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  margin-bottom: 8px;
  min-width: 0;
}

/* The inline mode switch shares its label's baseline; only the space below
   the tab text is retained for the selection indicator. */
.fwt-scope-editor-header .fui-TabList {
  align-items: baseline;
}

.fwt-scope-editor-header .fui-Tab.fui-Tab {
  align-items: baseline;
  min-height: 0;
  padding-top: 0;
}

.fwt-principal-picker.fui-Combobox:has(.fwt-principal-picker-avatar) {
  column-gap: 0;
  grid-template-columns: auto minmax(0, 1fr) auto;
}

.fwt-principal-picker.fui-Combobox:has(.fwt-principal-picker-avatar):has([data-combobox-clear-action]) {
  grid-template-columns: auto minmax(0, 1fr) auto auto;
}

.fwt-principal-picker-avatar {
  align-items: center;
  display: flex;
  grid-area: 1 / 1;
  padding-inline-start: 11px;
  pointer-events: none;
}

.fwt-principal-picker:has(.fwt-principal-picker-avatar) .fui-Combobox__input {
  grid-column: 2;
  grid-row: 1;
  padding-inline-start: 4px;
}

.fwt-principal-picker:has(.fwt-principal-picker-avatar) .fui-Combobox__expandIcon,
.fwt-principal-picker:has(.fwt-principal-picker-avatar) .fui-Combobox__clearIcon {
  grid-column: 3;
  grid-row: 1;
}

.fwt-principal-picker:has(.fwt-principal-picker-avatar):has([data-combobox-clear-action]) .fui-Combobox__expandIcon {
  grid-column: 4;
}

/* Path buttons use BreadcrumbBar item padding, line boxes and focus margin.
   Each separator wraps with its following item. The 4px separator padding and
   inter-segment gap are application choices, as is medium weight for type labels;
   resource identities retain their own typography.
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/Breadcrumb/BreadcrumbBar.xaml#L158-L168
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/Breadcrumb/BreadcrumbBar.xaml#L262-L272
   https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/Breadcrumb/BreadcrumbBar_themeresources.xaml#L7-L9 */
.fwt-scope-expression {
  --fwt-scope-part-padding-block: 3px;
  /* Keep syntax hues while following the secondary/primary and tertiary/primary
     TextFill alpha ratios used by plain parts.
     https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/CommonStyles/Common_themeresources_any.xaml#L209-L211 */
  --fwt-scope-expression-hover-opacity: calc(158 / 228);
  --fwt-scope-expression-pressed-opacity: calc(114 / 228);
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacingHorizontalXS);
  min-width: 0;
}

/* https://github.com/microsoft/microsoft-ui-xaml/blob/188f602b27cdb47572b28c380e9c087b02e1ccee/controls/dev/CommonStyles/Common_themeresources_any.xaml#L5-L7 */
@media (prefers-color-scheme: dark) {
  .fwt-scope-expression {
    --fwt-scope-expression-hover-opacity: calc(197 / 255);
    --fwt-scope-expression-pressed-opacity: calc(135 / 255);
  }
}

.fwt-scope-expression-segment {
  align-items: center;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
}

/* Keep the native input hit target across trailing editor space so pointer
   placement and drag selection continue beyond the rendered model text. */
.fwt-scope-expression-segment:last-child:has(.fwt-scope-expression-part-editor) {
  flex: 1 1 auto;
}

.fwt-scope-expression-segment:last-child > .fwt-scope-expression-part-editor:has(.fwt-scope-expression-part-control) {
  flex: 1 1 auto;
  width: 100%;
}

.fwt-scope-expression-segment:last-child > .fwt-scope-expression-part-editor > .fwt-scope-expression-part-control,
.fwt-scope-expression-segment:last-child > .fwt-scope-expression-part-editor > .fwt-scope-expression-part-control > .fwt-scope-expression-part,
.fwt-scope-expression-segment:last-child > .fwt-scope-expression-part-editor > .fwt-scope-expression-part-control > .fwt-scope-expression-part > .fui-Combobox {
  flex: 1 1 auto;
  width: 100%;
}

.fwt-scope-expression-segment[data-scope-part='model'],
.fwt-scope-expression-segment[data-scope-part='model'] .fwt-scope-expression-part,
.fwt-scope-expression-segment[data-scope-part='model'] .fwt-scope-expression-part-control {
  align-items: flex-start;
}

.fwt-scope-expression-segment[data-scope-part='model'] > .fwt-scope-expression-slash {
  padding-block: var(--fwt-scope-part-padding-block);
}

/* Preserve the rendered token's footprint on activation. Typing releases that
   sizing reference so the draft can grow and shrink with its contents. */
.fwt-scope-expression-part-editor {
  display: inline-grid;
  max-width: 100%;
  min-width: 0;
  position: relative;
}

.fwt-scope-expression-part-preview {
  display: flex;
  min-width: 0;
  visibility: hidden;
}

.fwt-scope-expression-part-control {
  align-items: center;
  display: flex;
  max-width: 100%;
  min-width: 0;
}

.fwt-scope-expression-part-editor[data-pristine] > .fwt-scope-expression-part-control {
  inset: 0;
  position: absolute;
}

.fwt-scope-expression-part {
  align-items: center;
  border-radius: var(--borderRadiusMedium);
  display: inline-flex;
  font-weight: var(--fontWeightRegular);
  gap: var(--spacingHorizontalXS);
  line-height: var(--lineHeightBase300);
  max-width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: var(--fwt-scope-part-padding-block) 1px;
  text-align: start;
}

button.fwt-scope-expression-part {
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
}

.fwt-scope-expression-part.fwt-scope-expression-kind {
  font-weight: 500;
}

button.fwt-scope-expression-part:hover {
  color: var(--winui-text-fill-secondary);
}

button.fwt-scope-expression-part:hover .fwt-scope-expression-regex {
  opacity: var(--fwt-scope-expression-hover-opacity);
}

button.fwt-scope-expression-part:active {
  color: var(--winui-text-fill-tertiary);
}

button.fwt-scope-expression-part:active .fwt-scope-expression-regex {
  opacity: var(--fwt-scope-expression-pressed-opacity);
}

button.fwt-scope-expression-part:focus-visible {
  box-shadow: 0 0 0 var(--winui-focus-visual-secondary-thickness) var(--winui-focus-stroke-inner);
  outline: var(--winui-focus-visual-primary-thickness) solid var(--winui-focus-stroke-outer);
  outline-offset: var(--winui-focus-visual-secondary-thickness);
}

.fwt-scope-expression-slash {
  color: var(--winui-text-fill-secondary);
  display: flex;
  flex: none;
  line-height: var(--lineHeightBase300);
  padding: 0 4px;
}

.fwt-scope-expression-segment > .fwt-scope-expression-slash:first-child {
  padding-inline-start: 0;
}

.fwt-scope-expression-append > svg {
  height: var(--lineHeightBase300);
  width: 16px;
}

.fwt-scope-expression-dimmed {
  color: var(--winui-text-fill-secondary);
}

.fwt-scope-expression-option {
  align-items: flex-start;
  display: inline-flex;
  gap: var(--spacingHorizontalXS);
  max-width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
}

.fwt-scope-expression-regex {
  overflow-wrap: anywhere;
}

.fwt-scope-expression-model-icon {
  --fwt-scope-model-icon-size: 18px;
  flex: none;
  font-size: var(--fwt-scope-model-icon-size);
  height: var(--fwt-scope-model-icon-size);
  margin-block-start: calc((var(--lineHeightBase300) - var(--fwt-scope-model-icon-size)) / 2);
  width: var(--fwt-scope-model-icon-size);
}
`;
