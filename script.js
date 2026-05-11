/**
 * Lógica encapsulada na classe Calculadora (POO).
 * Estado: valorAtual, valorAnterior, operacao.
 */

const MAX_DECIMALS = 8;
const HISTORICO_MAX = 5;

class Calculadora {
  constructor(displayOperacaoEl, displayValorEl, historicoEl, displaySectionEl) {
    this.displayOperacao = displayOperacaoEl;
    this.displayValor = displayValorEl;
    this.historicoEl = historicoEl;
    this.displaySection = displaySectionEl;
    this.valorAtual = "0";
    this.valorAnterior = "";
    this.operacao = null;
    /** Após "=" ou após escolher operador, o próximo dígito substitui o valor atual. */
    this.aguardandoNovoDigito = false;
    this.erro = false;
    /** @type {string[]} */
    this.historico = [];
  }

  simboloDisplay(op) {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "-") return "−";
    return op ?? "";
  }

  /** @param {number} n */
  formatarResultado(n) {
    if (!Number.isFinite(n)) return "Erro";
    const s = n.toFixed(MAX_DECIMALS);
    const trimmed = s.replace(/\.?0+$/, "");
    return trimmed === "" || trimmed === "-0" ? "0" : trimmed;
  }

  appendNumber(number) {
    if (this.erro) this.limparTudo();

    if (number === "." && this.valorAtual.includes(".")) return;

    if (this.aguardandoNovoDigito) {
      this.valorAtual = number === "." ? "0." : number;
      this.aguardandoNovoDigito = false;
      this.updateDisplay();
      return;
    }

    if (number === ".") {
      if (this.valorAtual === "" || this.valorAtual === "0") {
        this.valorAtual = "0.";
        this.updateDisplay();
        return;
      }
    }

    if (this.valorAtual === "0" && number !== ".") {
      this.valorAtual = number;
    } else {
      this.valorAtual += number;
    }
    this.updateDisplay();
  }

  deveEncadearOperacao() {
    return (
      this.valorAnterior !== "" &&
      this.operacao !== null &&
      this.valorAtual !== "" &&
      !this.aguardandoNovoDigito
    );
  }

  /**
   * @param {string} op
   */
  chooseOperation(op) {
    if (this.erro) return;

    if (this.deveEncadearOperacao()) {
      if (!this.compute(false)) return;
    }

    this.operacao = op;
    if (this.valorAtual !== "") {
      this.valorAnterior = this.valorAtual;
    }
    this.valorAtual = "";
    this.aguardandoNovoDigito = true;
    this.updateDisplay();
  }

  /**
   * @param {boolean} registrarHistorico
   * @returns {boolean} false se divisão por zero / erro
   */
  compute(registrarHistorico) {
    if (this.erro) return false;
    if (this.operacao === null || this.valorAnterior === "") return true;

    const prev = parseFloat(this.valorAnterior);
    const atualStr = this.valorAtual === "" ? "0" : this.valorAtual;
    const cur = parseFloat(atualStr);

    if (this.operacao === "/" && cur === 0) {
      this.mostrarErro();
      return false;
    }

    let resultado;
    switch (this.operacao) {
      case "+":
        resultado = prev + cur;
        break;
      case "-":
        resultado = prev - cur;
        break;
      case "*":
        resultado = prev * cur;
        break;
      case "/":
        resultado = prev / cur;
        break;
      default:
        return true;
    }

    const textoResultado = this.formatarResultado(resultado);
    if (textoResultado === "Erro") {
      this.mostrarErro();
      return false;
    }

    if (registrarHistorico) {
      const linha = `${this.valorAnterior} ${this.simboloDisplay(this.operacao)} ${atualStr} = ${textoResultado}`;
      this.adicionarHistorico(linha);
    }

    if (registrarHistorico) {
      this.valorAtual = textoResultado;
      this.valorAnterior = "";
      this.operacao = null;
      this.aguardandoNovoDigito = true;
    } else {
      this.valorAnterior = textoResultado;
      this.valorAtual = "";
      this.operacao = null;
      this.aguardandoNovoDigito = true;
    }

    this.updateDisplay();
    return true;
  }

  igual() {
    if (this.erro) return;
    if (this.valorAnterior === "" || this.operacao === null) return;
    if (this.valorAtual === "") {
      this.valorAtual = "0";
    }
    this.compute(true);
  }

  mostrarErro() {
    this.erro = true;
    this.valorAtual = "Erro";
    this.valorAnterior = "";
    this.operacao = null;
    this.aguardandoNovoDigito = true;
    this.displaySection.classList.add("display--erro");
    this.updateDisplay();
  }

  limparTudo() {
    this.valorAtual = "0";
    this.valorAnterior = "";
    this.operacao = null;
    this.aguardandoNovoDigito = false;
    this.erro = false;
    this.displaySection.classList.remove("display--erro");
    this.updateDisplay();
  }

  deletarUltimo() {
    if (this.erro) {
      this.limparTudo();
      return;
    }
    if (this.aguardandoNovoDigito && this.valorAtual === "") return;

    this.valorAtual = this.valorAtual.slice(0, -1);
    if (this.valorAtual === "" || this.valorAtual === "-") {
      this.valorAtual = "0";
    }
    this.updateDisplay();
  }

  porcentagem() {
    if (this.erro) return;
    const n = parseFloat(this.valorAtual);
    if (Number.isNaN(n)) return;
    this.valorAtual = this.formatarResultado(n / 100);
    this.aguardandoNovoDigito = true;
    this.updateDisplay();
  }

  alternarSinal() {
    if (this.erro) return;
    if (this.valorAtual === "" || this.valorAtual === "0") return;
    if (this.valorAtual.startsWith("-")) {
      this.valorAtual = this.valorAtual.slice(1);
    } else {
      this.valorAtual = "-" + this.valorAtual;
    }
    this.updateDisplay();
  }

  /** @param {string} linha */
  adicionarHistorico(linha) {
    this.historico.unshift(linha);
    if (this.historico.length > HISTORICO_MAX) {
      this.historico.length = HISTORICO_MAX;
    }
    this.renderHistorico();
  }

  renderHistorico() {
    this.historicoEl.innerHTML = "";
    this.historico.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      this.historicoEl.appendChild(li);
    });
  }

  updateDisplay() {
    const opSim = this.simboloDisplay(this.operacao);
    const parteOp =
      this.valorAnterior !== "" && this.operacao !== null
        ? `${this.valorAnterior} ${opSim}`
        : "";
    this.displayOperacao.textContent = this.erro ? "" : parteOp;

    if (this.erro) {
      this.displayValor.textContent = "Erro";
      return;
    }

    this.displayValor.textContent = this.valorAtual === "" ? "0" : this.valorAtual;
  }
}

/**
 * Ignora atalhos quando o foco está em campo editável (extensibilidade da página).
 * @param {EventTarget | null} target
 */
function focoEmCampoEditavel(target) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

/**
 * @param {Calculadora} calc
 * @param {KeyboardEvent} e
 * @returns {boolean} true se a tecla foi consumida pela calculadora
 */
function tratarTeclado(calc, e) {
  if (e.isComposing) return false;
  if (focoEmCampoEditavel(e.target)) return false;
  if (e.ctrlKey || e.metaKey || e.altKey) return false;

  const { key, code } = e;

  if (/^[0-9]$/.test(key)) {
    calc.appendNumber(key);
    return true;
  }

  if (key === "." || key === ",") {
    calc.appendNumber(".");
    return true;
  }

  if (code === "NumpadDecimal") {
    calc.appendNumber(".");
    return true;
  }

  switch (key) {
    case "+":
      calc.chooseOperation("+");
      return true;
    case "-":
      calc.chooseOperation("-");
      return true;
    case "*":
      calc.chooseOperation("*");
      return true;
    case "/":
      calc.chooseOperation("/");
      return true;
    case "Enter":
    case "=":
      calc.igual();
      return true;
    case "Escape":
      calc.limparTudo();
      return true;
    case "Backspace":
      calc.deletarUltimo();
      return true;
    case "%":
      calc.porcentagem();
      return true;
    case "F9":
      calc.alternarSinal();
      return true;
    default:
      break;
  }

  switch (code) {
    case "NumpadAdd":
      calc.chooseOperation("+");
      return true;
    case "NumpadSubtract":
      calc.chooseOperation("-");
      return true;
    case "NumpadMultiply":
      calc.chooseOperation("*");
      return true;
    case "NumpadDivide":
      calc.chooseOperation("/");
      return true;
    case "NumpadEnter":
      calc.igual();
      return true;
    default:
      return false;
  }
}

/**
 * @param {Calculadora} calc
 */
function bindTecladoFisico(calc) {
  document.addEventListener("keydown", (e) => {
    if (tratarTeclado(calc, e)) {
      e.preventDefault();
    }
  });
}

function init() {
  const displayOperacao = document.querySelector("[data-display-operacao]");
  const displayValor = document.querySelector("[data-display-valor]");
  const historico = document.querySelector("[data-historico]");
  const displaySection = document.querySelector(".display");

  if (!displayOperacao || !displayValor || !historico || !displaySection) return;

  const calc = new Calculadora(displayOperacao, displayValor, historico, displaySection);

  document.querySelectorAll("[data-num]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const n = btn.getAttribute("data-num");
      if (n !== null) calc.appendNumber(n);
    });
  });

  document.querySelectorAll("[data-op]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const op = btn.getAttribute("data-op");
      if (op) calc.chooseOperation(op);
    });
  });

  const igual = document.querySelector("[data-igual]");
  if (igual) igual.addEventListener("click", () => calc.igual());

  const ac = document.querySelector("[data-ac]");
  if (ac) ac.addEventListener("click", () => calc.limparTudo());

  const del = document.querySelector("[data-del]");
  if (del) del.addEventListener("click", () => calc.deletarUltimo());

  const pct = document.querySelector("[data-percent]");
  if (pct) pct.addEventListener("click", () => calc.porcentagem());

  const toggle = document.querySelector("[data-toggle]");
  if (toggle) toggle.addEventListener("click", () => calc.alternarSinal());

  bindTecladoFisico(calc);
}

document.addEventListener("DOMContentLoaded", init);
