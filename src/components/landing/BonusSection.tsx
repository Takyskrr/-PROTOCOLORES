import AnimatedSection from "./AnimatedSection";
import { CheckCircle, Gift } from "lucide-react";

const bonuses = [
  {
    emoji: "🎁",
    number: 1,
    title: "GUIA DO JEJUM ANTI-INFLAMATÓRIO",
    value: "R$ 267,00",
    description: "Você já deve ter ouvido falar de jejum intermitente. Mas o que você provavelmente não sabe é que fazer jejum do jeito errado pode te fazer engordar.",
    items: [
      "O protocolo de jejum anti-inflamatório (diferente de tudo que você já ouviu falar)",
      "Como o jejum desliga os gatilhos inflamatórios e acelera a queima de gordura",
      "O que você pode consumir e o que não pode durante o jejum",
      "Uma ferramenta prática para saber se algo quebra ou não seu jejum",
      "Um timer do jejum para acompanhar sua evolução em tempo real",
    ],
    quote: "É literalmente como ter um nutricionista no seu bolso 24 horas por dia.",
  },
  {
    emoji: "🎁",
    number: 2,
    title: "DESAFIO ZERO AÇÚCAR",
    value: "R$ 147,00",
    description: "O açúcar é o maior vilão da inflamação. E sabe o pior? Ele está escondido em absolutamente tudo.",
    items: [
      "Descobrir quais produtos do mercado têm açúcar escondido",
      "Encontrar alternativas saudáveis para substituir cada um deles",
      "Aprender a ler rótulos e identificar açúcares disfarçados",
      "100+ receitas zero açúcar para você não ficar passando vontade",
    ],
    quote: "É como ter um manual de identificação de açúcar escondido na sua mão.",
  },
  {
    emoji: "🎁",
    number: 3,
    title: "PRESENTE SURPRESA",
    value: "Incrível!",
    description: "Eu tenho algo muito especial que pode te ajudar a potencializar ainda mais seus resultados. Você só vai descobrir quando entrar no programa.",
    items: [],
    quote: "Não é um livro. Não é um curso. Não é absolutamente nada do que você está pensando.",
  },
];

const BonusSection = () => (
  <AnimatedSection className="bg-surface px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      {bonuses.map((bonus, i) => (
        <div key={i} className="rounded-2xl bg-card p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">BÔNUS #{bonus.number}</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">{bonus.title}</h3>
          <p className="text-sm font-semibold text-foreground/60">
            Valor: <span className="line-through">{bonus.value}</span>
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed">{bonus.description}</p>

          {bonus.items.length > 0 && (
            <ul className="space-y-2">
              {bonus.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="text-sm italic text-foreground/70">{bonus.quote}</p>
          <p className="text-sm font-bold text-highlight">
            Quando você SE INSCREVER AGORA VAI RECEBER DE GRAÇA!
          </p>
        </div>
      ))}
    </div>
  </AnimatedSection>
);

export default BonusSection;
