import AnimatedSection from "./AnimatedSection";

const ProblemSection = () => (
  <AnimatedSection className="bg-surface-dark px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-semibold text-surface-dark-foreground text-left text-balance">
        Até quando você vai continuar nesse ciclo infernal?
      </h2>
      <p className="text-surface-dark-foreground/80 leading-relaxed text-left">
        Você já deve ter ouvido a mesma história repetida mil vezes:
      </p>

      <div className="rounded-xl bg-foreground/5 p-5 space-y-2">
        <p className="italic text-surface-dark-foreground/70">"Coma menos e se exercite mais"</p>
        <p className="italic text-surface-dark-foreground/70">"Fecha a boca, treine, tenha disciplina."</p>
      </div>

      <p className="text-surface-dark-foreground/80 leading-relaxed">
        É o que todos os nutricionistas repetem, é o que você vê em todo lugar.
      </p>

      <p className="text-surface-dark-foreground/90 font-medium leading-relaxed">
        Mas deixa eu te fazer uma pergunta bem sincera:
      </p>

      <div className="rounded-xl bg-primary/10 border border-primary/20 p-5">
        <p className="text-surface-dark-foreground font-semibold text-lg leading-snug">
          Se fosse tão simples assim, por que você já tentou tantas vezes e nada funcionou?
        </p>
      </div>
    </div>
  </AnimatedSection>
);

export default ProblemSection;
