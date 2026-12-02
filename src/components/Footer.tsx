import { ArrowUpRight, Instagram, Phone } from "lucide-react";
import logoAlfa from "@/assets/logo-alfa.png";

const Footer = () => (
  <footer className="sa-footer">
    <div className="sa-container">
      <div className="sa-footer-main">
        <div className="sa-footer-brand">
          <img src={logoAlfa} alt="S.Alfa MKT" />
          <p>Estratégia, criatividade e comunicação integrada para aproximar marcas, pessoas e oportunidades.</p>
          <div className="sa-footer-social">
            <a href="https://wa.me/5561992380077" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Phone size={17} /></a>
            <a href="https://instagram.com/studioalfamkt" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
          </div>
        </div>
        <div><h4>Navegação</h4><a href="/#solucoes">Soluções</a><a href="/#trabalhos">Trabalhos</a><a href="/#metodo">Método</a><a href="/#sobre">A agência</a><a href="/blog">Conteúdo</a><a href="/#contato">Contato</a></div>
        <div><h4>Frentes</h4><span>Estratégia e branding</span><span>Publicidade e mídia</span><span>Filmes e conteúdo</span><span>Sites e experiências digitais</span><span>Performance e conversão</span></div>
        <div><h4>Ecossistema</h4><a href="https://midiamap.studioalfamkt.online" target="_blank" rel="noopener noreferrer">MídiaMap <ArrowUpRight size={13} /></a><a href="https://sites.studioalfamkt.online" target="_blank" rel="noopener noreferrer">Studio Alfa Sites <ArrowUpRight size={13} /></a><a href="https://elevdigital.online" target="_blank" rel="noopener noreferrer">ELEV <ArrowUpRight size={13} /></a></div>
      </div>
      <div className="sa-footer-bottom"><span>© {new Date().getFullYear()} S.Alfa MKT. Todos os direitos reservados.</span><span>Luziânia · Goiás · Atendimento no Brasil</span><a href="#inicio">Voltar ao topo ↑</a></div>
    </div>
  </footer>
);

export default Footer;
