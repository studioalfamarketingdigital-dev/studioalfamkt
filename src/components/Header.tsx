import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoAlfa from "@/assets/logo-alfa.png";

const links = [
  { href: "/#inicio", label: "Início" },
  { href: "/#solucoes", label: "Soluções" },
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/#metodo", label: "Método" },
  { href: "/#sobre", label: "A agência" },
  { href: "/blog", label: "Conteúdo" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sa-header">
      <div className="sa-header-inner">
        <a href="/#inicio" className="sa-brand" aria-label="S.Alfa MKT — início" onClick={close}>
          <img src={logoAlfa} alt="S.Alfa MKT" />
        </a>
        <nav className="sa-nav" aria-label="Navegação principal">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <a className="sa-header-cta" href="https://wa.me/5561992380077?text=Olá! Quero conversar sobre comunicação e marketing para minha empresa." target="_blank" rel="noopener noreferrer">
          Fale com a equipe <ArrowUpRight size={16} />
        </a>
        <button className="sa-menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="sa-mobile-nav">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && <nav id="sa-mobile-nav" className="sa-mobile-nav" aria-label="Navegação móvel">
        {links.map((link) => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
        <a className="sa-mobile-cta" href="https://wa.me/5561992380077" target="_blank" rel="noopener noreferrer" onClick={close}>Fale com a equipe <ArrowUpRight size={16} /></a>
      </nav>}
    </header>
  );
}
