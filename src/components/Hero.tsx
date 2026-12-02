import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImage from "../../studioalfa-home.webp.jfif?url";

const Hero = () => (
  <section id="inicio" className="sa-hero">
    <img className="sa-hero-image" src={heroImage} alt="Campanha institucional da S.Alfa MKT em cenário urbano" fetchPriority="high" />
    <div className="sa-hero-shade" />
    <div className="sa-hero-content">
      <p className="sa-eyebrow"><span /> Comunicação que move negócios</p>
      <h1>Marcas fortes não acontecem <em>por acaso.</em></h1>
      <p className="sa-hero-copy">Estratégia, criatividade e execução conectadas para colocar sua marca no lugar certo — e fazer cada ponto de contato trabalhar a favor do seu negócio.</p>
      <div className="sa-hero-actions">
        <a className="sa-button sa-button-red" href="https://wa.me/5561992380077?text=Olá! Quero conversar sobre o marketing da minha empresa." target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight size={18} /></a>
        <a className="sa-text-link" href="#trabalhos">Conheça nossas frentes <ArrowDown size={16} /></a>
      </div>
      <div className="sa-hero-footnote"><span>ESTRATÉGIA</span><i /> <span>PUBLICIDADE</span><i /> <span>PERFORMANCE</span></div>
    </div>
    <div className="sa-hero-index"><span>01</span><i /> COMUNICAÇÃO INTEGRADA</div>
  </section>
);

export default Hero;
