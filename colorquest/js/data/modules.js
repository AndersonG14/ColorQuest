import { swatchPair, paletteVisual, wheelVisual, mixVisual } from '../renderers.js';

export const modules = [
  {
    icon: "🎨", color: "var(--orange)",
    title: "Cores Primárias e Secundárias",
    summary: "A base de tudo: as cores que não se misturam e as que nascem delas.",
    slides: [
      {
        title: "Cores Primárias",
        text: "Vermelho, azul e amarelo são as <b>cores primárias</b>. Elas não podem ser criadas misturando outras cores — são o ponto de partida de toda a teoria das cores.",
        visual: () => swatchPair(["#ff5c5c","#3d9dff","#ffd23d"])
      },
      {
        title: "Cores Secundárias",
        text: "Misturando duas primárias em partes iguais, criamos as <b>cores secundárias</b>: azul + amarelo = verde; vermelho + amarelo = laranja; vermelho + azul = roxo.",
        visual: () => mixVisual("#3d9dff","#ffd23d","#4cd97d")
      },
      {
        title: "Cores Terciárias",
        text: "Misturando uma primária com a secundária vizinha no círculo, chegamos às <b>cores terciárias</b> — como o laranja-avermelhado ou o azul-esverdeado.",
        visual: () => mixVisual("#ff5c5c","#ff7a3d","#ff6449")
      }
    ]
  },
  {
    icon: "⭕", color: "var(--blue)",
    title: "O Círculo Cromático",
    summary: "Como as cores se organizam e por que posição importa.",
    slides: [
      {
        title: "O que é o círculo cromático",
        text: "O círculo cromático organiza todas as cores em sequência, mostrando como elas se relacionam. Primárias, secundárias e terciárias se distribuem ao redor dele em ordem.",
        visual: () => wheelVisual()
      },
      {
        title: "Cores Complementares",
        text: "São cores <b>opostas</b> no círculo, como azul e laranja. Juntas, criam alto contraste — por isso são usadas para destacar elementos importantes.",
        visual: () => swatchPair(["#3d9dff","#ff7a3d"])
      },
      {
        title: "Cores Análogas",
        text: "São cores <b>vizinhas</b> no círculo, como vermelho, laranja-avermelhado e laranja. Combinações análogas são suaves e harmoniosas, sem alto contraste.",
        visual: () => paletteVisual(["#ff5c5c","#ff7a5c","#ff9a3d"])
      }
    ]
  },
  {
    icon: "🔺", color: "var(--violet)",
    title: "Harmonias de Cores",
    summary: "Fórmulas de combinação usadas em design e arte.",
    slides: [
      {
        title: "Harmonia Complementar",
        text: "Usa duas cores opostas no círculo. Gera contraste forte e chamativo — ótima para destacar um elemento sobre um fundo.",
        visual: () => paletteVisual(["#3d9dff","#ff7a3d"])
      },
      {
        title: "Harmonia Triádica",
        text: "Usa três cores igualmente espaçadas no círculo, como vermelho, amarelo e azul. Resulta em paletas vibrantes e equilibradas.",
        visual: () => paletteVisual(["#ff5c5c","#ffd23d","#3d9dff"])
      },
      {
        title: "Harmonia Monocromática",
        text: "Usa apenas variações de <b>uma única cor</b> — tons mais claros (tints) e mais escuros (shades). Cria um visual elegante e coeso.",
        visual: () => paletteVisual(["#1d3d5c","#3d9dff","#9dcfff"])
      }
    ]
  },
  {
    icon: "🧠", color: "var(--green)",
    title: "Psicologia das Cores",
    summary: "O que cada cor comunica e como isso é usado no design.",
    slides: [
      {
        title: "Cores Quentes",
        text: "Vermelho, laranja e amarelo transmitem <b>energia, paixão e alegria</b>. São usadas para chamar atenção e criar urgência — comum em promoções.",
        visual: () => paletteVisual(["#ff5c5c","#ff7a3d","#ffd23d"])
      },
      {
        title: "Cores Frias",
        text: "Azul, verde e roxo transmitem <b>calma, confiança e mistério</b>. São muito usadas em marcas de tecnologia e saúde, por passarem segurança.",
        visual: () => paletteVisual(["#3d9dff","#4cd97d","#b266ff"])
      },
      {
        title: "Na prática",
        text: "Um designer escolhe cores pensando no <b>sentimento</b> que quer transmitir — não só na estética. Isso é o que o quiz vai testar a seguir!",
        visual: () => wheelVisual()
      }
    ]
  }
];
