import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Check } from "lucide-react";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const reasons = [
  "Porque eu já vi isso funcionar com 20 mil mulheres DIFERENTES.",
  "Porque eu sou contra atalhos perigosos como Ozempic, Wegovy e Mounjaro usados da forma errada.",
  "Porque eu acredito que você merece emagrecer de uma forma natural, saudável e principalmente definitiva.",
];

const GuaranteeSection = () => (
  <AnimatedSection className="bg-background px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-semibold text-foreground text-balance">
        Garantia Incondicional de 7 Dias — Você Não Tem Nada a Perder!
      </h2>

      <div className="flex gap-4 items-start">
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-8 h-8 text-primary" />
        </div>
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground/70">Aqui está como funciona:</p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Se você entrar no Protocolo Restart hoje e, nos próximos 7 dias, você não gostar do protocolo,{" "}
            <strong className="text-foreground">você pede seu dinheiro de volta.</strong> Sem perguntas. Sem complicações. Sem julgamentos.
          </p>
          <p className="font-semibold text-foreground text-sm">
            Você não tem absolutamente nada a perder.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <p className="font-semibold text-foreground text-sm">Porque eu sou tão confiante?</p>
        <ul className="space-y-2.5">
          {reasons.map((reason, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span className="text-sm text-foreground/80 leading-relaxed">{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="block">
        <Button variant="cta" size="lg" className="w-full h-14 text-base">
          QUERO MEU ACESSO AGORA!
        </Button>
      </a>
    </div>
  </AnimatedSection>
);

export default GuaranteeSection;
