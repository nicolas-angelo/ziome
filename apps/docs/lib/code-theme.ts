export const zonosCodeTheme = {
  name: "zonos",
  type: "dark" as const,
  colors: {
    "editor.foreground": "var(--syntax-text)",
    "editor.background": "var(--card)",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "var(--syntax-comment)" } },
    { scope: ["keyword", "storage", "constant"], settings: { foreground: "var(--syntax-keyword)" } },
    { scope: ["string", "entity.name.function.call.shell", "support.function.builtin.shell"], settings: { foreground: "var(--syntax-string)" } },
    { scope: ["string.unquoted.argument.shell", "meta.argument.shell"], settings: { foreground: "var(--syntax-text)" } },
    { scope: ["constant.other.option", "variable.parameter.option"], settings: { foreground: "var(--syntax-keyword)" } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: "var(--syntax-function)" } },
    { scope: ["variable", "entity.name.type"], settings: { foreground: "var(--syntax-declaration)" } },
    { scope: ["variable.other.property", "support.type.property-name"], settings: { foreground: "var(--syntax-property)" } },
  ],
};
