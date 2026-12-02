import { ArrowRight, ArrowUpRight, Clapperboard, Compass, Layers3, Megaphone, MonitorPlay, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import logoAlfa from "@/assets/logo-alfa.png";
import { articles } from "@/data/blog";

const solutions = [
  { n: "01", icon: Compass, title: "Estratégia & marca", text: "Posicionamento, planejamento e direção para sua comunicação ter intenção, consistência e personalidade." },
  { n: "02", icon: Megaphone, title: "Publicidade & mídia", text: "Campanhas online e offline, planejamento de mídia e presença nos canais que fazem sentido para seu público." },
  { n: "03", icon: Clapperboard, title: "Filmes & conteúdo", text: "Produção audiovisual, fotografia e conteúdo criativo para apresentar sua marca com força e verdade." },
  { n: "04", icon: MonitorPlay, title: "Digital & performance", text: "Sites, landing pages, mídia de performance e experiências digitais conectadas à jornada do consumidor." },
];
const disciplines = ["Planejamento e estratégia", "Branding e identidade", "Campanhas publicitárias", "Mídia online e offline", "Produção de filmes comerciais", "Conteúdo e redes sociais", "Sites e landing pages", "Performance e otimização"];

export default function Index() {
  return <div className="sa-site">
    <Header />
    <main>
      <Hero />
      <section className="sa-intro-band"><div className="sa-container sa-intro-grid">
        <p className="sa-overline">STUDIO ALFA · DESDE 2019</p>
        <p className="sa-intro-statement">Uma agência de comunicação que conecta <strong>ideias, marcas e pessoas</strong> — do planejamento à rua, da tela ao resultado.</p>
        <a href="#sobre" className="sa-round-link" aria-label="Conheça a S.Alfa"><ArrowUpRight size={23} /></a>
      </div></section>

      <section id="solucoes" className="sa-section sa-solutions"><div className="sa-container">
        <div className="sa-section-heading"><div><p className="sa-eyebrow sa-eyebrow-dark"><span /> O que fazemos</p><h2>Comunicação completa.<br /><em>Execução conectada.</em></h2></div>
          <p>Não começamos pelo formato. Entendemos o momento da empresa, o público e o objetivo para então desenhar a combinação certa de estratégia, criação e canais.</p></div>
        <div className="sa-solution-grid">{solutions.map(({n,icon:Icon,title,text}) => <article className="sa-solution-card" key={n}>
          <div className="sa-card-top"><span>{n}</span><Icon size={25} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><a href="#contato" aria-label={`Converse sobre ${title}`}><ArrowUpRight size={19} /></a>
        </article>)}</div>
      </div></section>

      <section id="trabalhos" className="sa-work-section"><div className="sa-container">
        <div className="sa-work-heading"><div><p className="sa-eyebrow"><span /> Frentes de atuação</p><h2>Uma ideia pode<br />ganhar <em>muitas formas.</em></h2></div><p>Uma visão 360º para escolher os pontos de contato certos e manter a mensagem da marca coerente em todos eles.</p></div>
        <div className="sa-work-grid">
          <article className="sa-work-card sa-work-brand"><div className="sa-work-meta"><span>01 / MARCA</span><Layers3 size={21} /></div><div><p>Identidade e posicionamento</p><h3>Marcas que<br />deixam marca.</h3></div><span className="sa-work-caption">ESTRATÉGIA · BRANDING · CAMPANHA</span></article>
          <article className="sa-work-card sa-work-film"><div className="sa-work-meta"><span>02 / AUDIOVISUAL</span><Clapperboard size={21} /></div><div><p>Filmes comerciais e conteúdo</p><h3>Histórias que<br />merecem tela.</h3></div><span className="sa-work-caption">FILMES · FOTOGRAFIA · CONTEÚDO</span></article>
          <article className="sa-work-card sa-work-media"><div className="sa-work-meta"><span>03 / MÍDIA</span><Megaphone size={21} /></div><div><p>Presença e alcance</p><h3>Sua marca<br />em movimento.</h3></div><span className="sa-work-caption">OOH · DIGITAL · MÍDIA INTEGRADA</span></article>
          <article className="sa-work-card sa-work-digital"><div className="sa-work-meta"><span>04 / DIGITAL</span><TrendingUp size={21} /></div><div><p>Experiência e performance</p><h3>Ideias que<br />viram ação.</h3></div><span className="sa-work-caption">SITES · PERFORMANCE · CONVERSÃO</span></article>
        </div>
      </div></section>

      <section className="sa-disciplines"><div className="sa-container sa-disciplines-grid">
        <div><p className="sa-eyebrow sa-eyebrow-dark"><span /> Nosso repertório</p><h2>Da primeira conversa<br />à <em>campanha no ar.</em></h2><p className="sa-muted-copy">Uma estrutura multidisciplinar para tirar projetos do papel e manter cada etapa alinhada ao objetivo do negócio.</p><a className="sa-button sa-button-dark" href="#contato">Fale sobre seu projeto <ArrowUpRight size={17} /></a></div>
        <div className="sa-discipline-list">{disciplines.map((item,index)=><div key={item}><span>0{index+1}</span><strong>{item}</strong><ArrowUpRight size={17}/></div>)}</div>
      </div></section>

      <section id="metodo" className="sa-method"><div className="sa-container">
        <div className="sa-method-heading"><p className="sa-eyebrow"><span /> Como trabalhamos</p><h2>Menos fórmula pronta.<br /><em>Mais estratégia aplicada.</em></h2><p>Um processo claro, construído em torno da realidade de cada cliente.</p></div>
        <div className="sa-steps">
          <article><span>01</span><h3>Imersão</h3><p>Entendemos negócio, público, cenário e desafios antes de propor qualquer formato.</p></article>
          <article><span>02</span><h3>Direção</h3><p>Definimos prioridades, mensagem, canais, entregas e indicadores de acompanhamento.</p></article>
          <article><span>03</span><h3>Criação</h3><p>Transformamos estratégia em conceito, peças, conteúdo e experiências relevantes.</p></article>
          <article><span>04</span><h3>Movimento</h3><p>Colocamos o plano em prática, acompanhamos os sinais e ajustamos o que for necessário.</p></article>
        </div>
      </div></section>

      <section id="sobre" className="sa-about"><div className="sa-container sa-about-grid">
        <div className="sa-about-mark"><img src={logoAlfa} alt="Identidade visual oficial da S.Alfa MKT" /><i /></div>
        <div className="sa-about-copy"><p className="sa-eyebrow"><span /> Quem somos</p><h2>Não somos só sobre aparecer. Somos sobre <em>fazer sentido.</em></h2>
          <p>A Studio Alfa é uma agência de comunicação em constante evolução. Unimos visão estratégica, criatividade e execução para aproximar marcas, pessoas e grandes ideias.</p>
          <p>Atuamos com comunicação integrada, conectando ações digitais e offline de acordo com a jornada do consumidor. O formato vem depois da estratégia — e cada entrega precisa ter uma razão para existir.</p>
          <a className="sa-text-link" href="#contato">Vamos construir algo relevante <ArrowUpRight size={17} /></a></div>
      </div></section>

      <section className="sa-insight"><div className="sa-container sa-insight-inner">
        <div><p className="sa-eyebrow"><span /> Ponto de vista</p><h2>O consumidor não vê canais separados. Ele vê <em>uma marca.</em></h2></div>
        <p>Por isso, conectamos mensagem, experiência e presença em cada ponto de contato — para que a comunicação trabalhe como um sistema, não como ações isoladas.</p>
      </div></section>

      <section className="sa-blog"><div className="sa-container">
        <div className="sa-section-heading"><div><p className="sa-eyebrow sa-eyebrow-dark"><span /> Ideias em pauta</p><h2>Conteúdo para<br /><em>pensar adiante.</em></h2></div><Link className="sa-text-link sa-dark-link" to="/blog">Ver todos os artigos <ArrowRight size={17} /></Link></div>
        <div className="sa-blog-grid">{articles.slice(0,3).map((article,index)=><article key={article.slug} className="sa-blog-card">
          <span>0{index+1} / {article.category}</span><h3>{article.title}</h3><p>{article.description}</p><Link to={`/blog/${article.slug}`}>Ler artigo <ArrowUpRight size={16}/></Link>
        </article>)}</div>
      </div></section>

      <section className="sa-final-cta"><div className="sa-container sa-final-inner">
        <div><p className="sa-eyebrow"><span /> O próximo passo começa aqui</p><h2>Sua marca tem algo a dizer.<br /><em>Vamos fazer chegar mais longe.</em></h2></div>
        <a className="sa-button sa-button-red" href="https://wa.me/5561992380077?text=Olá! Quero conversar sobre um projeto para minha empresa." target="_blank" rel="noopener noreferrer">Iniciar conversa <ArrowUpRight size={18}/></a>
      </div></section>
      <Contact />
    </main>
    <Footer />
  </div>;
}
