import { swatchPair, paletteVisual, wheelVisual } from '../renderers.js';

export const questions = [
  {
    text: "Qual é a cor complementar do azul?",
    visual: () => swatchPair(["#3d9dff"]),
    options: [
      { label: "Verde", color: "#4cd97d" },
      { label: "Laranja", color: "#ff7a3d", correct: true },
      { label: "Roxo", color: "#b266ff" },
      { label: "Vermelho", color: "#ff5c5c" }
    ],
    explain: "O laranja é complementar ao azul — eles ficam em lados opostos do círculo cromático."
  },
  {
    text: "No círculo cromático, qual das cores abaixo é uma cor secundária?",
    visual: () => wheelVisual(),
    options: [
      { label: "Vermelho", color: "#ff5c5c" },
      { label: "Amarelo", color: "#ffd23d" },
      { label: "Verde", color: "#4cd97d", correct: true },
      { label: "Azul", color: "#3d9dff" }
    ],
    explain: "Verde é secundária: nasce da mistura de azul e amarelo."
  },
  {
    text: "Essa combinação de cores quentes (vermelho, laranja, amarelo) costuma transmitir qual sentimento?",
    visual: () => paletteVisual(["#ff5c5c","#ff7a3d","#ffd23d"]),
    options: [
      { label: "Calma", color: "#3d9dff" },
      { label: "Alegria", color: "#ffd23d", correct: true },
      { label: "Tristeza", color: "#6b7a99" },
      { label: "Mistério", color: "#5c3d99" }
    ],
    explain: "Cores quentes como laranja e amarelo estão associadas à energia e à alegria."
  },
  {
    text: "Essa paleta representa qual harmonia de cores?",
    visual: () => paletteVisual(["#ff7a3d","#3d9dff"]),
    options: [
      { label: "Análoga", color: "#b266ff" },
      { label: "Complementar", color: "#ff7a3d", correct: true },
      { label: "Triádica", color: "#4cd97d" },
      { label: "Monocromática", color: "#a79eb8" }
    ],
    explain: "Laranja e azul estão opostos no círculo cromático — harmonia complementar."
  },
  {
    text: "Misturando azul e amarelo (cores primárias), qual cor secundária é formada?",
    visual: () => swatchPair(["#3d9dff", "#ffd23d"]),
    options: [
      { label: "Verde", color: "#4cd97d", correct: true },
      { label: "Roxo", color: "#b266ff" },
      { label: "Laranja", color: "#ff7a3d" },
      { label: "Rosa", color: "#ff5c9d" }
    ],
    explain: "Azul + amarelo = verde."
  },
  {
    text: "Uma paleta com tons de vermelho, laranja-avermelhado e vermelho-violeta é um exemplo de harmonia:",
    visual: () => paletteVisual(["#ff5c5c","#ff7a5c","#ff5c8c"]),
    options: [
      { label: "Análoga", color: "#ff5c5c", correct: true },
      { label: "Complementar", color: "#4cd97d" },
      { label: "Triádica", color: "#3d9dff" },
      { label: "Monocromática", color: "#a79eb8" }
    ],
    explain: "Cores análogas ficam lado a lado no círculo cromático, gerando harmonia suave."
  },
  {
    text: "Tons escuros de roxo e violeta em uma imagem costumam sugerir qual sensação?",
    visual: () => paletteVisual(["#3d1d5c","#5c2d8c","#b266ff"]),
    options: [
      { label: "Raiva", color: "#ff5c5c" },
      { label: "Alegria", color: "#ffd23d" },
      { label: "Mistério", color: "#b266ff", correct: true },
      { label: "Calma", color: "#3d9dff" }
    ],
    explain: "Roxo e violeta são associados a mistério, luxo e espiritualidade."
  },
  {
    text: "Vermelho, amarelo e azul formam uma harmonia:",
    visual: () => paletteVisual(["#ff5c5c","#ffd23d","#3d9dff"]),
    options: [
      { label: "Monocromática", color: "#a79eb8" },
      { label: "Triádica", color: "#4cd97d", correct: true },
      { label: "Análoga", color: "#ff7a3d" },
      { label: "Complementar", color: "#b266ff" }
    ],
    explain: "As três cores primárias, igualmente espaçadas no círculo, formam a harmonia triádica."
  },
  {
    text: "Uma paleta feita apenas de variações de claro e escuro de uma única cor é:",
    visual: () => paletteVisual(["#1d3d5c","#3d9dff","#9dcfff"]),
    options: [
      { label: "Monocromática", color: "#3d9dff", correct: true },
      { label: "Análoga", color: "#b266ff" },
      { label: "Complementar", color: "#ff7a3d" },
      { label: "Triádica", color: "#4cd97d" }
    ],
    explain: "Monocromática usa apenas tons, tints e shades de uma mesma cor."
  },
  {
    text: "Qual cor é complementar ao vermelho?",
    visual: () => swatchPair(["#ff5c5c"]),
    options: [
      { label: "Verde", color: "#4cd97d", correct: true },
      { label: "Azul", color: "#3d9dff" },
      { label: "Amarelo", color: "#ffd23d" },
      { label: "Roxo", color: "#b266ff" }
    ],
    explain: "Vermelho e verde são opostos no círculo cromático."
  }
];
