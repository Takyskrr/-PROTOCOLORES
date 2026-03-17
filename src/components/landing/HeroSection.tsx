import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const CTA_LINK = "https://pay.segurofacil.online/wKM9RHYY";

const HeroSection = () => {
  useEffect(() => {
    // Load vturb/converteai player script
    const s = document.createElement("script");
    s.src =
      "https://scripts.converteai.net/a0a6e1c1-8d32-40e0-89b5-0ca35553590e/players/695e7401766bc0a605c4f8ae/v4/player.js";
    s.async = true;
    document.head.appendChild(s);

    return () => {
      // Cleanup script on unmount
      if (s.parentNode) s.parentNode.removeChild(s);
    };
  }, []);

  return (
    <section className="bg-background pt-10 pb-8 px-5">
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Vturb Video Player */}
        <div className="w-full mb-6 rounded-xl overflow-hidden shadow-elevated">
          <div
            dangerouslySetInnerHTML={{
              __html: `<vturb-smartplayer id="vid-695e7401766bc0a605c4f8ae" style="display:block;margin:0 auto;width:100%;max-width:400px;"></vturb-smartplayer>`,
            }}
          />
        </div>

        <a href={CTA_LINK} target="_blank" rel="noopener noreferrer" className="w-full">
          <Button variant="cta" size="lg" className="w-full h-14 text-base">
            QUERO ACESSO IMEDIATO!
          </Button>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
