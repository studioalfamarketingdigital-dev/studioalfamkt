import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImage from "../../studioalfa-home.webp.jfif?url";

const Hero = () => (
  <section id="inicio" className="sa-hero" aria-label="Apresentação S.Alfa MKT">
    {/* Fotografia institucional já existente no repositório: imagem principal do topo. */}
    <img
      className="sa-hero-image"
      src={heroImage}
      alt="Imagem institucional da S.Alfa MKT"
      fetchPriority="high"
      decoding="async"
    />
    <div className="sa-hero-shade" aria-hidden="true" />
    <div className="sa-hero-content">
      <p className="sa-eyebrow"><span /> Estratégia · Criação · Comunicação integrada</p>
      <h1>Ideias que conectam.<br /><em>Marcas que avançam.</em></h1>
      <p className="sa-hero-copy">
        Unimos estratégia, criatividade e execução para aproximar marcas e pessoas,
        conectar todos os pontos de contato e transformar comunicação em movimento para o negócio.
      </p>
      <div className="sa-hero-actions">
        <a className="sa-button sa-button-red" href="https://wa.me/5561992380077?text=Olá! Quero conversar sobre um projeto para minha empresa." target="_blank" rel="noopener noreferrer">
          Vamos conversar <ArrowUpRight size={18} />
        </a>
        <a className="sa-text-link" href="#trabalhos">Conheça nosso trabalho <ArrowDown size={16} /></a>
      </div>
      <div className="sa-hero-footnote"><span>ESTRATÉGIA</span><i /> <span>PUBLICIDADE</span><i /> <span>AUDIOVISUAL</span><i /> <span>PERFORMANCE</span></div>
    </div>
    <div className="sa-hero-index"><span>01</span><i /> COMUNICAÇÃO INTEGRADA</div>
  </section>
);

export default Hero;
