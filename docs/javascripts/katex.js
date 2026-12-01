// Vykreslení matematiky ($…$ a $$…$$) na webu dokumentace pomocí KaTeXu.
// Načítá se ze zensical.toml (extra_javascript). document$ poskytuje téma Zensicalu.
document$.subscribe(({ body }) => {
  renderMathInElement(body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
  });
});
