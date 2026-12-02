import { ArrowRight, Play, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "../../studioalfa-home.webp.jfif?url";

const Hero = () => (
  <section id="inicio" className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-[#080808] pt-28 pb-20 sm:min-h-[820px] sm:pt-36 lg:min-h-[850px]">
    <img
      src={heroImage}
      alt="Campanha institucional da S.Alfa MKT em ambiente urbano"
      className="absolute inset-0 h-full w-full object-cover object-center"
      fetchPriority="high"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/10" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
    <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-primary" />

    <div className="container relative z-10 mx-auto px-5 sm:px-8">
      <div className="max-w-3xl">
        <div className="mb-7 inline-flex items-center gap-2 border border-white/20 bg-black/35 px-4 py-2 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[.18em] text-white sm:text-xs">Publicidade · Marketing · Comunicação 360°</span>
        </div>

        <h1 className="max-w-3xl text-[2.8rem] font-black leading-[.98] tracking-[-.055em] text-white sm:text-6xl lg:text-[5rem]">
          Sua marca merece <span className="text-primary">mais destaque.</span>
          <br />
          <span className="font-semibold text-white/90">A gente faz acontecer.</span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          Estratégia, criatividade e execução em uma só operação. Criamos campanhas, filmes comerciais, conteúdo, mídia e experiências digitais para aproximar marcas, pessoas e oportunidades.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="https://wa.me/5561992380077?text=Olá! Quero conversar sobre marketing para minha empresa." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button variant="hero" size="lg" className="w-full sm:w-auto">
              Vamos conversar <ArrowRight className="ml-2" />
            </Button>
          </a>
          <a href="#criacao" className="w-full sm:w-auto">
            <Button variant="heroOutline" size="lg" className="w-full border-white/35 bg-black/20 text-white hover:bg-white/10 sm:w-auto">
              <Play className="mr-2" /> Conheça nosso trabalho
            </Button>
          </a>
        </div>

        <div className="mt-12 grid max-w-2xl gap-5 border-t border-white/20 pt-6 sm:grid-cols-3">
          {[
            "Campanhas online e offline",
            "Filmes e produção audiovisual",
            "Estratégia, mídia e performance",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-white/75">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
