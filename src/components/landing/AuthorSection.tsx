import AnimatedSection from "./AnimatedSection";

const AuthorSection = () => (
  <AnimatedSection className="bg-background px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h3 className="text-lg font-semibold text-foreground/70 text-center">
        (Sim, essa sou eu ANTES)
      </h3>

      <div className="space-y-4 text-foreground/80 leading-relaxed">
        <p>
          Meu nome é Isadora e durante anos eu vi mulheres exatamente como você sofrendo. 
          Mulheres frustradas, cansadas, desesperadas.
        </p>
        <p>
          Mulheres que <strong className="text-foreground">tentavam tudo e nada funcionava.</strong>
        </p>
        <p>
          Na verdade, eu <strong className="text-foreground">PASSEI por isso.</strong>
        </p>
        <p>
          Mesmo contando calorias, indo pra academia, me enchendo de suplementos caros…
        </p>
        <p>
          Então eu comecei a estudar… <strong className="text-foreground">Mergulhei em pesquisas científicas,</strong> estudos 
          publicados em revistas com mais de 800 citações, e descobri algo que mudou tudo…
        </p>
      </div>
    </div>
  </AnimatedSection>
);

export default AuthorSection;
