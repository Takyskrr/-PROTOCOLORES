import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const achievements = [
  "Ajudei mais 20 mil mulheres já aplicaram o Protocolo Restart",
  "Milhares de relatos diários no meu Instagram",
  "95% de taxa de sucesso em 9 dias",
  "Mulheres transformadas em suas vidas pessoais e profissionais",
];

const AboutSection = () => (
  <AnimatedSection className="bg-surface px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-semibold text-foreground text-balance">
        EM APENAS 3 PASSOS É ISSO QUE VAI ACONTECER…
      </h2>

      <div className="text-foreground/80 leading-relaxed space-y-3">
        <p><strong className="text-foreground">Meu nome é Isadora Nogueira.</strong></p>
        <p>Sou especialista em hábitos saudáveis e formada tecnicamente em especialização na área da saúde.</p>
        <p>
          Hoje tenho mais de <strong className="text-foreground">2M de seguidores no Instagram</strong> onde diariamente compartilho 
          informações importantes sobre emagrecimento saudável.
        </p>
      </div>

      <div className="rounded-2xl bg-card p-5 shadow-card space-y-2.5">
        {achievements.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-sm text-foreground/80 leading-relaxed">{item}</span>
          </div>
        ))}
      </div>

      <p className="text-foreground/80 leading-relaxed">
        Hoje, meu objetivo é simples: <strong className="text-foreground">Ajudar você a entender que o problema não é você.</strong> E que 
        existe uma forma natural, saudável e definitiva de emagrecer.
      </p>

      <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="block">
        <Button variant="cta" size="lg" className="w-full h-14 text-base">
          QUERO MEU ACESSO AGORA!
        </Button>
      </a>
    </div>
  </AnimatedSection>
);

export default AboutSection;
