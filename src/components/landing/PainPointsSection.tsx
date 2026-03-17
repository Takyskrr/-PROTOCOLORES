import AnimatedSection from "./AnimatedSection";
import { CheckCircle } from "lucide-react";

const painPoints = [
  "Você se mata de fome, come salada, vai para a academia, sofre, passa vontade… e na semana seguinte o peso volta todo de novo.",
  "Aquela pochete teimosa continua ali, não sai de jeito nenhum.",
  "Aquela barriga inchada que parece que você está grávida de 6 meses, mesmo sem estar, continua lá.",
];

const spentOn = [
  "Nutricionistas que te dão cardápios impossíveis de seguir",
  "Suplementos caríssimos que não fazem diferença nenhuma",
  "Dietas restritivas que te deixam miserável",
  "Academias onde você se mata de treinar",
  "Soluções que prometem milagres mas entregam frustração",
];

const PainPointsSection = () => (
  <AnimatedSection className="bg-background px-5 py-12">
    <div className="max-w-md mx-auto space-y-8">
      {/* Pain points */}
      <div className="space-y-4">
        {painPoints.map((point, i) => (
          <div key={i} className="rounded-2xl p-5 shadow-card bg-card">
            <p className="text-foreground/90 leading-relaxed text-sm">{point}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-foreground text-left text-balance">
          E o pior: você se sente culpada
        </h2>
        <p className="text-xl font-medium text-foreground/80">
          como se o problema fosse sua falta de disciplina.
        </p>
      </div>

      <div className="space-y-3">
        <p className="font-semibold text-foreground">Você já gastou dinheiro com:</p>
        <ul className="space-y-2.5">
          {spentOn.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-destructive mt-1 shrink-0" />
              <span className="text-foreground/80 text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </AnimatedSection>
);

export default PainPointsSection;
