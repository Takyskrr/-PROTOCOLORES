import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const faqs = [
  {
    q: "Preciso fazer exercício enquanto faço o Protocolo Restart?",
    a: "Não. O foco é 100% em alimentação e hidratação. Você não precisa se exercitar 2 horas por dia. Se você quiser fazer exercício leve, pode, mas não é obrigatório.",
  },
  {
    q: "Vou passar fome?",
    a: "Não. Você vai comer comida de verdade, comida gostosa, comida que nutre. Você não vai sofrer. Eu prometo.",
  },
  {
    q: "Vou precisar de suplementos caros?",
    a: "Não. Tudo que você precisa você encontra em qualquer mercado. Não precisa de alimentos exóticos ou caros.",
  },
  {
    q: "Já tentei tudo e nada funcionou. Será que vai funcionar comigo?",
    a: "Sim. Porque você nunca tinha tratado a causa real (inflamação). Você estava tratando o sintoma (peso). Agora você vai fazer diferente.",
  },
  {
    q: "Tenho 40+ anos. Meu metabolismo já era. Vai funcionar?",
    a: "Sim. Não importa sua idade. O Protocolo Restart funciona porque trata a inflamação, não porque depende de idade.",
  },
  {
    q: "Quanto tempo leva para ver resultados?",
    a: "Você começa a sentir a diferença em 2-3 dias. Do dia 4 ao 6 seu metabolismo acelera. Do dia 7 ao 9 você vê a transformação no espelho.",
  },
  {
    q: "O que acontece depois dos 9 dias?",
    a: "Você continua aplicando os princípios que aprendeu. Você pode usar o protocolo sempre que quiser desinflamar, desinchar e voltar a emagrecer de verdade.",
  },
  {
    q: "Tenho rotina corrida, filhos, trabalho. Vou conseguir aplicar?",
    a: "Sim. O Protocolo Restart foi feito especificamente para mulheres com vidas reais. Não precisa de tempo livre. Não precisa de dedicação extrema.",
  },
  {
    q: "Qual é a diferença do Restart para outras dietas?",
    a: "Outras dietas tratam o sintoma (peso). O Restart trata a causa (inflamação). Por isso funciona de verdade e sem efeito rebote.",
  },
  {
    q: "Posso fazer o Protocolo Restart mais de uma vez?",
    a: "Sim. Você pode usar o protocolo sempre que quiser. Muitas alunas fazem a cada 3-6 meses para manter os resultados.",
  },
  {
    q: "E se eu quebrar o protocolo?",
    a: "Não é o fim do mundo. Você volta ao protocolo no próximo dia. Mas dentro do programa eu te ensino como lidar com tentações e como manter o foco.",
  },
];

const FAQSection = () => (
  <AnimatedSection className="bg-surface px-5 py-12">
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-semibold text-foreground text-balance">
        Ainda tem dúvidas? Talvez elas estejam respondidas aqui!
      </h2>

      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="rounded-xl bg-card shadow-card border-none px-4"
          >
            <AccordionTrigger className="text-left text-sm font-medium text-foreground py-4 hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-foreground/70 leading-relaxed pb-4">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="block">
        <Button variant="cta" size="lg" className="w-full h-14 text-base">
          QUERO MEU ACESSO AGORA!
        </Button>
      </a>
    </div>
  </AnimatedSection>
);

export default FAQSection;
