import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { Lock, Zap } from "lucide-react";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const PricingSection = () =>
<AnimatedSection className="bg-background px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-2xl font-semibold text-foreground text-balance text-center">
        Entrando hoje no Protocolo Restart você vai receber:
      </h2>

      <div className="rounded-2xl bg-card p-6 shadow-card space-y-3">
        <p className="text-sm text-foreground/80">
          ✅ <strong className="text-foreground">Protocolo Restart Completo</strong> (5 módulos + cardápios + receitas) — Valor: R$ 1.970,00
        </p>
        <p className="text-sm text-foreground/80">
          ✅ <strong className="text-foreground">Bônus #1:</strong> Guia do Jejum Anti-Inflamatório — Valor: R$ 267,00
        </p>
        <p className="text-sm text-foreground/80">
          ✅ <strong className="text-foreground">Bônus #2:</strong> Desafio Zero Açúcar — Valor: R$ 147,00
        </p>
        <p className="text-sm text-foreground/80">
          ✅ <strong className="text-foreground">Bônus #3:</strong> Presente Surpresa — Valor: Inestimável
        </p>
        <p className="text-sm text-foreground/80">
          ✅ Garantia Incondicional de 7 Dias
        </p>
      </div>

      <div className="rounded-2xl bg-primary/5 border-2 border-primary p-8 text-center space-y-4">
        <p className="text-sm text-foreground/60">
          De: <span className="line-through text-destructive">R$ 297,00</span>
        </p>
        <p className="text-foreground/70 text-sm">Por apenas…</p>
        <p className="text-xs font-bold text-foreground/60 uppercase">À VISTA</p>
        <p className="text-5xl font-bold text-foreground tabular-nums font-display">
          R$67<span className="text-3xl">,99</span>
        </p>

        <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="block">
          <Button variant="cta" size="lg" className="w-full h-14 text-base">
            QUERO MEU ACESSO AGORA!
          </Button>
        </a>

        <div className="flex items-center justify-center gap-4 text-xs text-foreground/50">
          <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Pagamento 100% Seguro</span>
          <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Acesso Imediato</span>
        </div>
      </div>
    </div>
  </AnimatedSection>;


export default PricingSection;