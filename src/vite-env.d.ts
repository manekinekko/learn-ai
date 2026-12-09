declare const __BUILD_HASH__: string

declare module 'virtual:i18n-lines' {
  /** Line where each page's text starts, per language: `{ en: { basics: 380, 'math.fns.dot': 1440, … } }`. */
  const lines: Record<string, Record<string, number>>
  export default lines
}
