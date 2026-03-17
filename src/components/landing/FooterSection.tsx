const FooterSection = () => (
  <footer className="bg-surface-dark px-5 py-8">
    <div className="max-w-md mx-auto space-y-4 text-center">
      <div className="flex flex-wrap justify-center items-center gap-3 text-sm">
        <a href="https://www.meurestart.com/politica-de-privacidade" className="text-surface-dark-foreground/80 hover:text-surface-dark-foreground transition-colors">
          Política de Privacidade
        </a>
        <span className="text-surface-dark-foreground/30">|</span>
        <a href="https://www.meurestart.com/termos-de-uso" className="text-surface-dark-foreground/80 hover:text-surface-dark-foreground transition-colors">
          Termos de Uso
        </a>
        <span className="text-surface-dark-foreground/30">|</span>
        <a href="https://wa.me/message/QECXDQBDNTEJC1" target="_blank" rel="noopener noreferrer" className="text-surface-dark-foreground/80 hover:text-surface-dark-foreground transition-colors">
          Suporte
        </a>
        <span className="text-surface-dark-foreground/30">|</span>
        <a href="http://linkedin.com/company/meurestart" target="_blank" rel="noopener noreferrer" className="text-surface-dark-foreground/80 hover:text-surface-dark-foreground transition-colors">
          Trabalhe Conosco
        </a>
      </div>

      <p className="text-xs text-surface-dark-foreground/50 leading-relaxed max-w-sm mx-auto">
        Os conteúdos do MEU RESTART® têm caráter exclusivamente educativo e informativo, não substituem consulta com profissional habilitado e não se destinam a diagnosticar, tratar, curar ou prevenir doenças. Os resultados podem variar de pessoa para pessoa.
      </p>

      <p className="text-xs text-surface-dark-foreground/40 pt-2 border-t border-surface-dark-foreground/10">
        MEU RESTART® – CNPJ: 49.804.308/0001-89 – © 2025 Todos os direitos reservados
      </p>
    </div>
  </footer>
);

export default FooterSection;
