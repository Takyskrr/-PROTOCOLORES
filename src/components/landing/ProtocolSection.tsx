import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { Droplets, Apple } from "lucide-react";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const ProtocolSection = () => (
  <AnimatedSection className="bg-background px-5 py-12">
    <div className="max-w-md mx-auto space-y-8">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-foreground text-balance">
          O Protocolo Restart não é uma dieta
        </h2>
        <p className="text-foreground/80">Não é restrição. Não é sofrimento.</p>
        <p className="text-foreground/90 font-medium leading-relaxed">
          É um reset metabólico que ativa seu corpo para fazer o que ele realmente nasceu para fazer: queimar gordura como energia.
        </p>
        <p className="text-foreground/80 leading-relaxed">
          Diferente de tudo que você já tentou, o Restart combina dois elementos poderosos:
        </p>
      </div>

      {/* Two pillars */}
      <div className="space-y-4">
        <div className="rounded-2xl p-6 shadow-card bg-card">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <Apple className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Remoção de alimentos inflamatórios
          </h3>
          <p className="text-sm text-foreground/70 leading-relaxed">
            Você vai descobrir quais são os <strong className="text-foreground">8 alimentos que você come todos os dias</strong> e que estão travando seu metabolismo
          </p>
        </div>

        <div className="rounded-2xl p-6 shadow-card bg-card">
          <div className="w-10 h-10 rounded-lg bg-highlight/10 flex items-center justify-center mb-4">
            <Droplets className="w-5 h-5 text-highlight" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Hidratação estratégica
          </h3>
          <p className="text-sm text-foreground/70 leading-relaxed">
            Um protocolo científico de como beber água (timing, qualidade, quantidade) que{" "}
            <strong className="text-foreground">acelera seu metabolismo em até 30%</strong>
          </p>
        </div>
      </div>

      <div className="space-y-2 text-foreground/80 leading-relaxed">
        <p>Mesmo que você <strong className="text-foreground">nunca tenha feito isso antes…</strong></p>
        <p>Mesmo que você <strong className="text-foreground">não saiba por onde começar…</strong></p>
        <p>Mesmo que você já tenha tentado mil coisas e <strong className="text-foreground">nada funcionou…</strong></p>
      </div>

      <div className="rounded-2xl bg-primary/10 border border-primary/20 p-5 space-y-3">
        <p className="font-semibold text-foreground">
          O Restart foi feito especificamente para mulheres exatamente como você.
        </p>
        <p className="text-foreground/80 leading-relaxed text-sm">
          Porque aqui dentro eu coloquei <strong className="text-foreground">TODO o conhecimento que adquiri</strong> estudando centenas de 
          pesquisas científicas e aplicando com <strong className="text-foreground">20 mil mulheres reais….</strong>
        </p>
      </div>

      <p className="text-foreground/70 text-center">Mas não acredite apenas no que eu estou falando…</p>
    </div>
  </AnimatedSection>
);

export default ProtocolSection;
