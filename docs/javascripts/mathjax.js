// MathJax configuration for financial formulas
window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    packages: {'[+]': ['ams', 'newcommand', 'configmacros']},
    macros: {
      // Common financial notation
      PD: "\\text{PD}",
      LGD: "\\text{LGD}",
      EAD: "\\text{EAD}",
      EL: "\\text{EL}",
      UL: "\\text{UL}",
      RWA: "\\text{RWA}",
      VaR: "\\text{VaR}",
      ES: "\\text{ES}",
      // Greek letters commonly used
      rho: "\\rho",
      sigma: "\\sigma",
      mu: "\\mu",
      lambda: "\\lambda",
      // Functions
      Phi: "\\Phi",
      ln: "\\ln",
      exp: "\\exp",
      max: "\\max",
      min: "\\min"
    }
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

document$.subscribe(() => {
  MathJax.typesetPromise()
})
