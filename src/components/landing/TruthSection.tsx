import AnimatedSection from "./AnimatedSection";

const TruthSection = () => (
  <AnimatedSection className="bg-surface px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-semibold text-foreground text-balance">
        E sabe o que é pior?
      </h2>
      <p className="text-foreground/90 leading-relaxed">
        Você não falhou. Você não é fraca. Você não é indisciplinada.
      </p>

      <div className="rounded-2xl bg-card p-6 shadow-card space-y-4">
        <p className="text-foreground/80 leading-relaxed">
          A verdade que a indústria das dietas não quer que você saiba é:
        </p>
        <p className="text-xl font-bold text-foreground">
          O problema não é você.
        </p>
        <p className="text-foreground/80 leading-relaxed">
          O problema é que ninguém te contou a verdade.
        </p>
      </div>
    </div>
  </AnimatedSection>
);

export default TruthSection;
