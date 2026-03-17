import AnimatedSection from "./AnimatedSection";

const ScienceSection = () => (
  <AnimatedSection className="bg-surface px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-semibold text-foreground text-balance">
        A verdade que ninguém fala:
      </h2>

      <div className="rounded-2xl bg-primary/10 border border-primary/20 p-5">
        <p className="text-foreground font-medium text-lg">
          Obesidade não é só sobre calorias. É sobre inflamação crônica.
        </p>
      </div>

      <p className="text-foreground/80 leading-relaxed">
        Quando você come alimentos ultra processados, açúcar escondido, carboidratos refinados e gordura trans, 
        seu corpo entra em um estado de <strong className="text-foreground">inflamação silenciosa.</strong>
      </p>

      <div className="rounded-2xl bg-card p-6 shadow-card space-y-3">
        <p className="font-semibold text-foreground leading-relaxed">
          E quando você está inflamada, seu metabolismo trava.
        </p>
        <p className="text-foreground/80 leading-relaxed">
          Seu corpo começa a <strong className="text-foreground">reter líquido</strong> como mecanismo de defesa.
        </p>
        <p className="text-foreground/80 leading-relaxed">
          Você acumula gordura na barriga, na pochete, nos lugares mais difíceis de perder.
        </p>
        <p className="text-foreground/80 leading-relaxed">
          <strong className="text-foreground">Sua insulina fica desregulada.</strong> E por mais que você tente, 
          você não consegue emagrecer.
        </p>
      </div>

      <p className="text-foreground/80 leading-relaxed">
        É como se seu corpo tivesse um <strong className="text-foreground">modo de sobrevivência ligado.</strong> Ele está tão ocupado 
        tentando se defender da inflamação que ele bloqueia a queima de gordura.
      </p>

      <p className="text-foreground/80 leading-relaxed">
        Por isso você pode comer <strong className="text-foreground">1.200 calorias</strong>, <strong className="text-foreground">treinar 5 vezes na semana</strong> e 
        ainda assim não ter resultado nenhum.
      </p>

      <p className="font-semibold text-foreground leading-relaxed">
        Porque o problema não é a quantidade de comida. É a qualidade. É o tipo de alimento que está causando inflamação no seu corpo.
      </p>

      <div className="rounded-2xl bg-card p-6 shadow-card space-y-3">
        <p className="text-foreground/80 leading-relaxed">
          Quando eu entendi isso, eu comecei a trabalhar com um <strong className="text-foreground">protocolo diferente.</strong>
        </p>
        <p className="text-foreground/80 leading-relaxed">
          Um protocolo que <strong className="text-foreground">não era uma dieta restritiva.</strong> Um protocolo que combinava{" "}
          <strong className="text-foreground">remoção de alimentos inflamatórios com hidratação estratégica.</strong>
        </p>
        <p className="text-foreground/80 leading-relaxed">
          E o mais chocante de tudo: <strong className="text-foreground">era o mesmo protocolo que celebridades e artistas USAM</strong> quando 
          precisam secar RÁPIDO!
        </p>
      </div>

      <h3 className="text-xl font-bold text-primary text-center">
        E eu chamo isso de Protocolo Restart.
      </h3>
    </div>
  </AnimatedSection>
);

export default ScienceSection;
