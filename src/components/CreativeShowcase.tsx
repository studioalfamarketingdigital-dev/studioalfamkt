import { ArrowUpRight, Clapperboard, Megaphone, MonitorPlay, RadioTower } from "lucide-react";

const pieces = [
  {
    number: "01",
    type: "Campanha de marca",
    title: "Uma ideia forte\nocupa espaço.",
    note: "Conceito · Direção de arte · Campanha",
    className: "creative-card-brand",
    icon: Megaphone,
    tag: "BRANDING",
  },
  {
    number: "02",
    type: "Filme comercial",
    title: "Sua marca\n merece a tela.",
    note: "Roteiro · Produção audiovisual · VT",
    className: "creative-card-film",
    icon: Clapperboard,
    tag: "AUDIOVISUAL",
  },
  {
    number: "03",
    type: "Mídia exterior",
    title: "A cidade\ntambém é mídia.",
    note: "OOH · DOOH · Planejamento de mídia",
    className: "creative-card-ooh",
    icon: RadioTower,
    tag: "MÍDIA",
  },
  {
    number: "04",
    type: "Digital e performance",
    title: "Criatividade que\n vira resultado.",
    note: "Social · Anúncios · Landing pages",
    className: "creative-card-digital",
    icon: MonitorPlay,
    tag: "DIGITAL",
  },
];

const CreativeShowcase = () => (
  <section id="criacao" className="relative overflow-hidden bg-[#101010] py-20 sm:py-24 lg:py-28">
    <div className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-[130px]" />
    <div className="container relative z-10 mx-auto px-4 sm:px-6">
      <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="section-kicker">Ideias que ganham forma</span>
          <h2 className="section-title mt-4 text-white">Publicidade não é só aparecer. É <span className="text-gradient">marcar presença.</span></h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
          Do conceito à veiculação, conectamos criação, audiovisual e mídia para construir campanhas que fazem sentido para a marca e para o público.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {pieces.map((piece) => (
          <article key={piece.number} className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#171717] transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
            <div className={`creative-artwork ${piece.className}`}>
              <div className="creative-artwork-top">
                <span className="text-[10px] font-black tracking-[.2em]">{piece.tag}</span>
                <span className="text-xs font-bold opacity-60">{piece.number} / 04</span>
              </div>
              <piece.icon className="creative-artwork-icon" strokeWidth={1.2} />
              <h3 className="creative-artwork-title">{piece.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
              <div className="creative-artwork-bottom"><span>S.ALFA MKT</span><span>IDEIAS EM MOVIMENTO</span></div>
            </div>
            <div className="p-5">
              <p className="text-base font-extrabold text-white">{piece.type}</p>
              <p className="mt-2 text-xs leading-relaxed text-white/50">{piece.note}</p>
              <a href="#contato" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-primary transition-colors group-hover:text-white">
                Vamos criar <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-[11px] leading-relaxed text-white/35">Painéis conceituais de apresentação das frentes criativas da agência — não representam campanhas ou resultados de clientes específicos.</p>
    </div>
  </section>
);

export default CreativeShowcase;
