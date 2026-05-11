# Documento de Design de Software (SDD): Calculadora Web Moderna

## 1. Visão Geral
Este documento detalha as especificações técnicas para o desenvolvimento de uma calculadora web funcional, responsiva e com design moderno. O objetivo é fornecer uma base lógica e visual completa para que um modelo de IA gere o código-fonte (HTML, CSS e JavaScript) sem ambiguidades.

## 2. Requisitos de Negócio (O Que Deve Fazer)
- Realizar operações aritméticas básicas: Adição, Subtração, Multiplicação e Divisão.
- Suporte a números decimais.
- Função de limpeza total (AC - All Clear) e limpeza de último caractere (DEL).
- Cálculo de porcentagem.
- Troca de sinal (positivo/negativo).
- Histórico das últimas 5 operações realizadas.
- Entrada pelo **teclado físico** do computador (atalhos definidos na seção 4.1), além do teclado na tela.

## 3. Especificações Técnicas (O "Stack")
- **Frontend:** HTML5 (Semântico), CSS3 (Flexbox/Grid), JavaScript (ES6+).
- **Paradigma de Codificação:** Programação Orientada a Objetos (POO) ou Módulos Funcionais.
- **Responsividade:** Mobile-first (ajustável para desktop e dispositivos móveis).

## 4. Arquitetura do Sistema e Componentes

### 4.1. Interface do Usuário (UI)
A interface deve seguir um estilo "Neumorphism" ou "Glassmorphism".
- **Display:** Área superior para mostrar a operação atual e o resultado.
- **Teclado na tela (Grid):**
  - Números (0-9)
  - Operadores (+, -, *, /)
  - Funções Especiais (%, AC, DEL, +/-)
  - Botão de Igual (=) - Destaque visual.
- **Teclado físico:** As mesmas ações do grid devem estar disponíveis pelo teclado do computador (incluindo teclado numérico quando aplicável), exceto quando o foco estiver em um campo editável da página (`input`, `textarea`, `select` ou `contenteditable`), para não interferir na digitação normal.

| Ação | Teclas |
|------|--------|
| Dígitos `0`–`9` | mesmos caracteres |
| Decimal | `.` ou `,` (vírgula tratada como separador decimal); teclado numérico: `Decimal` |
| Operadores `+`, `-`, `*`, `/` | mesmas teclas; no teclado numérico: `+`, `-`, `*`, `/` |
| Igual | `Enter` ou `=` |
| AC (limpar tudo) | `Escape` |
| DEL (apagar último) | `Backspace` |
| Porcentagem | `%` |
| Troca de sinal (±) | `F9` |

### 4.2. Lógica de Negócio (Script)
A lógica deve ser encapsulada em uma classe `Calculadora` ou um objeto de estado.
- **Variáveis de Estado:**
  - `valorAtual`: String com o número sendo digitado.
  - `valorAnterior`: String com o número da operação anterior.
  - `operacao`: O operador selecionado.
- **Métodos Principais:**
  - `appendNumber(number)`: Adiciona dígitos ao display.
  - `chooseOperation(op)`: Define a operação e move o valor atual para o anterior.
  - `compute()`: Realiza o cálculo baseado no operador.
  - `updateDisplay()`: Atualiza a interface gráfica.
- **Entrada:** O `script.js` deve associar os cliques do grid **e** o teclado físico (conforme tabela em 4.1) aos mesmos métodos da classe, evitando duplicar regras de negócio.

## 5. Regras de Fluxo e Casos de Borda
1. **Divisão por Zero:** Exibir mensagem "Erro" no display e resetar o estado.
2. **Múltiplos Pontos Decimais:** Impedir que o usuário insira mais de um "." por número.
3. **Encadeamento de Operações:** Se o usuário clicar em `5 + 5 +`, a calculadora deve processar o primeiro `10` antes de prosseguir.
4. **Precisão Decimal:** Limitar o resultado a no máximo 8 casas decimais para evitar quebras de layout.

## 6. Design Visual (Referência de CSS)
- **Cores Sugeridas:**
  - Fundo: `#f4f4f9`
  - Display: Fundo escuro (`#252525`) com texto verde neon ou branco.
  - Botões Numéricos: Cinza claro.
  - Operadores: Laranja ou Azul para destaque.
- **Interatividade:** Efeito de "clique" (active state) e hover nos botões.

## 7. Estrutura de Arquivos Proposta
```text
/calculadora-app
│
├── index.html      # Estrutura do DOM e containers
├── style.css       # Estilização, variáveis de cores e animações
└── script.js      # Lógica, manipuladores de eventos e cálculos