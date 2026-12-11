import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Activity,
  Check,
  Clock,
  Dumbbell,
  Flower2,
  Footprints,
  HeartPulse,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Music,
  Phone,
  Shield,
  Swords,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ESTRUTURA_IMG, GALERIA, HERO_IMG, PLANOS } from "../components/coliseu/data";
import { useCounter, useOpenNow, useParallax, useReveal } from "../components/coliseu/hooks";
import {
  ADDRESS,
  HOURS,
  INSTAGRAM,
  PHONE_DISPLAY,
  PHONE_TEL,
  aracajuNow,
  maskPhone,
  whatsappLink,
} from "../lib/coliseu";
import { LOGO_DATA_URI } from "../lib/logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Academia Coliseu — Ponto Novo, Aracaju" },
      {
        name: "description",
        content:
          "Academia Coliseu — Ponto Novo, Aracaju/SE. Musculação, Zumba, Pilates, Muay Thai, Boxe, Jiu-Jitsu e mais. Nota 4,9 no Google. Faça sua pré-matrícula online.",
      },
    ],
  }),
  component: Index,
});

type Categoria = "Força e massa" | "Lutas" | "Cardio e ritmo" | "Corpo e mente";

const MODS: { nome: string; cat: Categoria; desc: string; icon: LucideIcon; img: number }[] = [
  { nome: "Musculação", cat: "Força e massa", desc: "25 máquinas, halteres e torre de anilhas com várias cargas. Seg a sex, 5h às 22h.", icon: Dumbbell, img: 0 },
  { nome: "Jiu-Jitsu", cat: "Lutas", desc: "Técnica, disciplina e defesa pessoal no tatame, para todos os níveis.", icon: Shield, img: 1 },
  { nome: "Muay Thai", cat: "Lutas", desc: "Socos, chutes, joelhos e cotovelos: condicionamento completo e muita energia.", icon: Swords, img: 3 },
  { nome: "Boxe", cat: "Lutas", desc: "Agilidade, reflexo e cardio intenso com técnica de ringue.", icon: Activity, img: 3 },
  { nome: "Zumba", cat: "Cardio e ritmo", desc: "Dança e queima calórica em clima de festa. Difícil sair sem sorrir.", icon: Music, img: 4 },
  { nome: "Aeróbica", cat: "Cardio e ritmo", desc: "Coreografias e exercícios aeróbicos para fôlego, ritmo e disposição.", icon: HeartPulse, img: 4 },
  { nome: "Circuito Funcional", cat: "Cardio e ritmo", desc: "Estações rápidas de força e cardio — inclusive a edição Beach, gratuita para alunos.", icon: Zap, img: 6 },
  { nome: "Pilates Solo", cat: "Corpo e mente", desc: "Postura, core e respiração: força com controle e sem impacto.", icon: Flower2, img: 2 },
  { nome: "Clube de Corrida", cat: "Cardio e ritmo", desc: "Treinos de corrida em grupo para evoluir pace, distância e constância.", icon: Footprints, img: 5 },
];

const FILTROS: ("Todas" | Categoria)[] = ["Todas", "Força e massa", "Lutas", "Cardio e ritmo", "Corpo e mente"];

const FOTOS = [
  { img: 0, title: "6 movimentos para destravar a coluna", desc: "Mobilidade e alongamento guiados pela equipe Coliseu." },
  { img: 1, title: "Jiu-Jitsu na Coliseu", desc: "Treino de jiu-jitsu no tatame da casa." },
  { img: 2, title: "Salão de musculação", desc: "Espaço amplo e ventilado, com 25 máquinas e halteres." },
  { img: 3, title: "Treino e motivação", desc: "Bastidores de treino dos alunos da Coliseu." },
  { img: 4, title: "Disciplina e resultados", desc: "Constância é o que transforma: recado da equipe." },
  { img: 5, title: "Nossa história desde 2017", desc: "A trajetória da Coliseu no Ponto Novo." },
];

const DIAS = [
  { nome: "Domingo", curto: "Dom", open: null as number | null, close: null as number | null, desc: "Dia de descanso e recuperação. A gente se vê na segunda, às 5h da manhã." },
  { nome: "Segunda-feira", curto: "Seg", open: 5 as number | null, close: 22 as number | null, desc: "Musculação liberada o dia todo e aulas coletivas conforme a grade da semana." },
  { nome: "Terça-feira", curto: "Ter", open: 5 as number | null, close: 22 as number | null, desc: "Musculação liberada o dia todo e aulas coletivas conforme a grade da semana." },
  { nome: "Quarta-feira", curto: "Qua", open: 5 as number | null, close: 22 as number | null, desc: "Musculação liberada o dia todo e aulas coletivas conforme a grade da semana." },
  { nome: "Quinta-feira", curto: "Qui", open: 5 as number | null, close: 22 as number | null, desc: "Musculação liberada o dia todo e aulas coletivas conforme a grade da semana." },
  { nome: "Sexta-feira", curto: "Sex", open: 5 as number | null, close: 22 as number | null, desc: "Musculação liberada o dia todo e aulas coletivas conforme a grade da semana." },
  { nome: "Sábado", curto: "Sáb", open: 9 as number | null, close: 13 as number | null, desc: "Manhã de sábado é dia de treino: musculação das 9h às 13h." },
];
const ORDEM_DIAS = [1, 2, 3, 4, 5, 6, 0];

const BENEFICIOS: Record<string, string[]> = {
  Mensal: [
    "Acesso à musculação em todo o horário de funcionamento",
    "Aulas coletivas conforme a grade",
    "Avaliação física gratuita",
  ],
  Trimestral: [
    "Tudo do plano Mensal",
    "Tempo ideal para ver resultado com constância",
    "Eventos mensais gratuitos para alunos",
  ],
  Anual: [
    "Tudo do plano Trimestral",
    "Um ano de treino garantido, sem renovar todo mês",
    "Acompanhamento contínuo da equipe",
  ],
};

const FAQ = [
  {
    q: "Preciso pagar para conhecer a academia?",
    a: "Não. Preencha a pré-matrícula ou ligue para (79) 3303-6888 e combine uma visita. A avaliação física (circunferências) já é gratuita para alunos.",
  },
  {
    q: "Quais os valores dos planos?",
    a: "Os valores são confirmados direto no atendimento, conforme o plano escolhido (Mensal, Trimestral ou Anual). Chame no WhatsApp pela pré-matrícula que a gente passa tudo, sem compromisso.",
  },
  {
    q: "As aulas coletivas estão incluídas?",
    a: "Sim, os alunos têm acesso às modalidades coletivas — Zumba, Aeróbica, Pilates Solo, Circuito Funcional, Muay Thai, Boxe, Jiu-Jitsu e Clube de Corrida — conforme a grade da semana, publicada no Instagram @coliseufitcenter.",
  },
  {
    q: "Qual o horário de funcionamento?",
    a: "Segunda a sexta, das 5h às 22h; sábado, das 9h às 13h; domingo, fechado. A musculação funciona durante todo o horário de abertura.",
  },
  {
    q: "Onde fica a Coliseu?",
    a: "Na R. Des. Gervásio Prata, 25, no Ponto Novo, em Aracaju/SE — fácil de chegar de qualquer ponto da região.",
  },
];

const NAV = [
  { href: "#modalidades", label: "Modalidades" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#galeria", label: "Galeria" },
  { href: "#horarios", label: "Horários" },
  { href: "#planos", label: "Planos" },
  { href: "#matricula", label: "Matricule-se" },
];

function galImg(i: number): string {
  return GALERIA[i]?.src ?? HERO_IMG;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todas");
  const [dia, setDia] = useState(() => aracajuNow().day);
  const [plano, setPlano] = useState("Mensal");
  const [nome, setNome] = useState("");
  const [fone, setFone] = useState("");
  const [turno, setTurno] = useState("Manhã (5h–12h)");
  const [objetivo, setObjetivo] = useState("Saúde e condicionamento");
  const [msg, setMsg] = useState("");
  const [erroNome, setErroNome] = useState(false);
  const [erroFone, setErroFone] = useState(false);

  const openNow = useOpenNow();
  const revealRef = useReveal<HTMLDivElement>();
  const footerRevealRef = useReveal<HTMLElement>();
  const parallaxRef = useParallax(0.18);
  const c25 = useCounter(25);
  const c9 = useCounter(9);
  const c49 = useCounter(4.9, 1);
  const c2017 = useCounter(2017);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const agora = aracajuNow();
  const hoje = HOURS[agora.day];
  const diaSel = DIAS[dia] ?? DIAS[1] ?? DIAS[0];
  const diaEhHoje = dia === agora.day;
  const abertoHoje = !!hoje && agora.hour >= hoje.open && agora.hour < hoje.close;

  const liveText =
    openNow === true && hoje
      ? `Aberto agora · até às ${hoje.close}h`
      : openNow === false && hoje && agora.hour < hoje.open
        ? `Abre hoje às ${hoje.open}h`
        : "Ponto Novo · Aracaju/SE";

  const statusPill = (() => {
    if (diaEhHoje) {
      if (abertoHoje && diaSel?.close !== null && diaSel?.close !== undefined) {
        return { text: `Aberto agora · fecha às ${diaSel.close}h`, closed: false };
      }
      if (diaSel?.open === null || diaSel?.open === undefined) {
        return { text: "Fechado hoje · abre segunda às 5h", closed: true };
      }
      return {
        text: agora.hour < (diaSel.open ?? 0) ? `Fechado agora · abre hoje às ${diaSel.open}h` : "Fechado agora · abre amanhã, confira a tabela",
        closed: true,
      };
    }
    return {
      text: diaSel?.open === null || diaSel?.open === undefined ? "Domingo é dia de descanso" : "Funcionamento neste dia",
      closed: false,
    };
  })();

  const modsVisiveis = filtro === "Todas" ? MODS : MODS.filter((m) => m.cat === filtro);

  function irParaMatricula(p: string) {
    setPlano(p);
    document.getElementById("matricula")?.scrollIntoView({ behavior: "smooth" });
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    const tel = fone.replace(/\D/g, "");
    const nomeOk = nome.trim().length > 0;
    const telOk = tel.length >= 10 && tel.length <= 11;
    setErroNome(!nomeOk);
    setErroFone(!telOk);
    if (!nomeOk || !telOk) return;
    const linhas = [
      "Olá! Fiz minha pré-matrícula pelo site da Academia Coliseu.",
      "",
      `Nome: ${nome.trim()}`,
      `Meu WhatsApp: ${fone}`,
      `Plano de interesse: ${plano}`,
      `Melhor horário para treinar: ${turno}`,
      `Objetivo: ${objetivo}`,
    ];
    if (msg.trim()) linhas.push(`Observação: ${msg.trim()}`);
    linhas.push("", "Pode me passar o valor do plano e os próximos passos?");
    window.open(whatsappLink(linhas.join("\n")), "_blank", "noopener");
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* ---------- header ---------- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-black/90 shadow-lg backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="mx-auto flex w-[min(1180px,100%-40px)] items-center gap-4 py-3">
          <a href="#topo" className="flex items-center gap-3">
            <img src={LOGO_DATA_URI} alt="Academia Coliseu" className="h-11 w-11 rounded-lg object-cover" />
            <span className="font-display text-2xl leading-none tracking-wide text-white">
              Coliseu
              <small className="block font-sans text-[0.65rem] font-semibold tracking-widest text-white/70">
                Fit Center · Aracaju
              </small>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-6 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-semibold text-white/85 transition hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#matricula"
            className="ml-auto hidden min-h-11 items-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:brightness-110 lg:ml-0 lg:inline-flex"
          >
            Matricule-se
          </a>
          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="ml-auto grid h-11 w-11 place-items-center rounded-lg border border-white/20 text-white lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-black/95 px-5 py-4 lg:hidden">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-2 py-3 font-semibold text-white/90"
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ---------- hero ---------- */}
      <section id="topo" className="relative overflow-hidden pt-28 pb-16 md:pt-36">
        <div ref={parallaxRef} className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Treino na Academia Coliseu" className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-background" />
        </div>
        <div className="relative z-10 mx-auto w-[min(1180px,100%-40px)]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-sm font-semibold text-white">
            <span className="flex text-star">★★★★★</span> 4,9 no Google · 60 avaliações
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-sm font-bold text-primary-glow">
            <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-primary" />
            {liveText}
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[0.95] font-bold tracking-wide text-white md:text-8xl">
            Treine no <span className="text-primary">Coliseu</span>
            <br />
            Fit Center
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            A melhor estrutura física da região, no coração do Ponto Novo: espaço amplo e ventilado, 25 máquinas de
            musculação, sala de ergometria climatizada e aulas coletivas todos os dias — com o atendimento próximo que
            só uma academia de bairro tem.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#matricula"
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 font-bold text-primary-foreground transition hover:brightness-110"
            >
              Fazer pré-matrícula
            </a>
            <a
              href="#planos"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-6 font-bold text-white transition hover:bg-white/10"
            >
              Ver planos
            </a>
            <a
              href="#modalidades"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-6 font-bold text-white transition hover:bg-white/10"
            >
              Conhecer a academia
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
              <dt className="sr-only">Máquinas</dt>
              <dd className="font-display text-4xl font-bold text-white">
                <span ref={c25.ref}>{c25.text}</span>
              </dd>
              <dd className="mt-1 text-sm text-white/70">máquinas de musculação + halteres e anilhas</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
              <dt className="sr-only">Modalidades</dt>
              <dd className="font-display text-4xl font-bold text-white">
                <span ref={c9.ref}>{c9.text}</span>
              </dd>
              <dd className="mt-1 text-sm text-white/70">modalidades: musculação, lutas e aulas coletivas</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
              <dt className="sr-only">Nota no Google</dt>
              <dd className="font-display text-4xl font-bold text-white">
                <span ref={c49.ref}>{c49.text}</span> ★
              </dd>
              <dd className="mt-1 text-sm text-white/70">nota média no Google</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
              <dt className="sr-only">Tradição</dt>
              <dd className="font-display text-4xl font-bold text-white">
                <span ref={c2017.ref}>{c2017.text}</span>
              </dd>
              <dd className="mt-1 text-sm text-white/70">tradição no Ponto Novo desde</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- marquee ---------- */}
      <div className="overflow-hidden border-y-4 border-black/20 bg-primary py-5" aria-hidden="true">
        <div className="marquee flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {MODS.map((m) => (
                <span key={`${copy}-${m.nome}`} className="px-6 font-display text-2xl font-bold tracking-wide whitespace-nowrap text-black uppercase md:text-3xl">
                  {m.nome} ◆
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div ref={revealRef}>
        {/* ---------- diferenciais ---------- */}
        <section className="mx-auto w-[min(1180px,100%-40px)] py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <figure className="reveal relative overflow-hidden rounded-3xl">
              <img src={ESTRUTURA_IMG} alt="Área de máquinas da Academia Coliseu" className="kenburns h-[520px] w-full object-cover" />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-black/80 p-4 text-white backdrop-blur">
                <b className="font-display text-3xl text-primary-glow">4,9 ★</b>
                <span className="text-sm text-white/80">Quem treina, recomenda — nota 4,9 no Google em 60 avaliações.</span>
              </figcaption>
            </figure>
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">25 máquinas de musculação</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                Pequena no tamanho.
                <br />
                <span className="text-primary">Gigante no atendimento.</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Na Coliseu você não é só mais um número na catraca. O atendimento é diferenciado desde a recepção até
                os professores — gente que conhece você pelo nome e acompanha sua evolução em todas as modalidades.
              </p>
              <ul className="mt-6 grid gap-4">
                {[
                  ["Avaliação física gratuita", "— medição de circunferências para acompanhar seu progresso desde o primeiro dia."],
                  ["Espaço amplo e ventilado", ", com sala de ergometria climatizada para treinar com conforto em qualquer horário."],
                  ["Eventos mensais gratuitos", " para alunos, como o Circuito Funcional Beach — treino, praia e comunidade."],
                  ["Professores em todas as modalidades", " — da musculação às lutas, você nunca treina sem orientação."],
                ].map(([b, t]) => (
                  <li key={b} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                      <Check size={16} />
                    </span>
                    <span>
                      <b>{b}</b>
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
              <blockquote className="mt-8 rounded-2xl border border-border bg-card p-5">
                <p className="font-semibold">
                  “O diferencial da Coliseu é o atendimento — e isso aparece no dia a dia: recepção acolhedora,
                  professores presentes e acompanhamento de verdade, do primeiro ao último aluno.”
                </p>
                <footer className="mt-2 text-sm text-muted-foreground">Academia Coliseu · Ponto Novo, Aracaju/SE</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* ---------- modalidades ---------- */}
        <section id="modalidades" className="bg-black/40 py-20">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">Academia Coliseu · Ponto Novo, Aracaju/SE</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                9 modalidades,
                <br />
                <span className="text-primary">um só lugar</span>
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Força, luta, dança ou corrida: filtre pelo seu objetivo e encontre a aula certa para você. Todas estão
                incluídas para alunos da casa, conforme a grade da semana.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {FILTROS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filtro === f}
                  onClick={() => setFiltro(f)}
                  className={`min-h-11 rounded-full border px-5 font-semibold transition ${
                    filtro === f
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/60"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {modsVisiveis.map((m, i) => {
                const Icon = m.icon;
                return (
                  <article
                    key={m.nome}
                    style={{ transitionDelay: `${(i % 3) * 130}ms` }}
                    className="reveal card-lift group relative min-h-56 overflow-hidden rounded-2xl border border-border bg-card hover:shadow-glow"
                  >
                    <img
                      src={galImg(m.img)}
                      alt={m.nome}
                      loading="lazy"
                      className="kenburns absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold tracking-widest text-primary-glow uppercase backdrop-blur">
                      {m.cat}
                    </span>
                    <span className="absolute top-14 left-5 text-primary-glow">
                      <Icon size={26} />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-3xl font-bold tracking-wide text-white">{m.nome}</h3>
                      <p className="mt-1 text-sm text-white/75">{m.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- estrutura ---------- */}
        <section id="estrutura" className="mx-auto w-[min(1180px,100%-40px)] py-20">
          <div className="reveal">
            <p className="text-sm font-bold tracking-widest text-primary uppercase">A melhor estrutura física da região</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
              Estrutura de <span className="text-primary">verdade</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Espaço amplo e ventilado para treinar sem aperto, em qualquer horário do dia.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["25", "Máquinas de musculação", "Para todos os grupos musculares, além de estante de halteres e torre de anilhas com várias cargas."],
              ["100%", "Sala de ergometria climatizada", "Esteiras e bikes em ambiente climatizado para o seu cardio render em qualquer clima."],
              ["17h", "De treino por dia", "De segunda a sexta, das 5h às 22h: antes do trabalho, no almoço ou à noite, você escolhe."],
              ["Grátis", "Avaliação física", "Circunferências medidas sem custo para você enxergar sua evolução mês a mês."],
            ].map(([n, t, d], i) => (
              <div key={t} style={{ transitionDelay: `${(i % 4) * 120}ms` }} className="reveal card-lift rounded-2xl border border-border bg-card p-6 hover:shadow-glow">
                <b className="font-display text-5xl font-bold text-primary">{n}</b>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-wide">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-4 grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
            <img src={galImg(6)} alt="Treino funcional na Coliseu" className="kenburns h-64 w-full object-cover md:h-full" />
            <div className="p-6 md:p-8">
              <h3 className="font-display text-3xl font-bold tracking-wide">Eventos todo mês</h3>
              <p className="mt-2 font-semibold text-primary">Circuito Funcional Beach e muito mais</p>
              <p className="mt-2 text-muted-foreground">
                Eventos mensais gratuitos para os alunos da casa: treino fora da caixa, na praia, com a turma toda. É
                a comunidade Coliseu além das quatro paredes.
              </p>
              <p className="mt-4 font-display text-3xl font-bold">
                9 <span className="text-lg text-muted-foreground">modalidades inclusas</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Musculação e aulas coletivas no mesmo lugar: varie o treino e não caia na rotina.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- galeria ---------- */}
        <section id="galeria" className="bg-black/40 py-20">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">Treinos, aulas e bastidores reais</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                Treino de <span className="text-primary">verdade</span>
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Treinos, aulas e bastidores reais da Coliseu. Acompanhe o dia a dia da academia no @{INSTAGRAM}.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FOTOS.map((f, i) => (
                <figure
                  key={f.title}
                  style={{ transitionDelay: `${(i % 3) * 130}ms` }}
                  className="reveal card-lift group relative h-96 overflow-hidden rounded-2xl hover:shadow-glow"
                >
                  <img
                    src={galImg(f.img)}
                    alt={f.title}
                    loading="lazy"
                    style={{ animationDelay: `${i * 1.2}s` }}
                    className="kenburns absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 to-transparent p-5 pt-14">
                    <b className="block font-display text-2xl font-bold tracking-wide text-white uppercase">{f.title}</b>
                    <span className="mt-1 block text-sm text-white/75">{f.desc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a
                href={`https://instagram.com/${INSTAGRAM}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-6 font-bold transition hover:border-primary/60"
              >
                <Instagram size={18} /> Seguir @{INSTAGRAM}
              </a>
            </p>
          </div>
        </section>

        {/* ---------- horários ---------- */}
        <section id="horarios" className="mx-auto w-[min(1180px,100%-40px)] py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">Escolha o dia e veja o horário</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                Horários de <span className="text-primary">funcionamento</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                A musculação funciona durante todo o horário de abertura; as aulas coletivas seguem a grade da semana,
                publicada no nosso Instagram.
              </p>
              <p className="mt-6">
                <a
                  href={`https://instagram.com/${INSTAGRAM}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-primary underline-offset-4 hover:underline"
                >
                  Grade completa das aulas — veja os dias e horários de cada modalidade no post oficial da grade
                </a>
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={16} /> Seg a sex 5h–22h · Sáb 9h–13h · Dom fechado
              </p>
            </div>
            <div className="reveal">
              <div className="flex flex-wrap gap-2">
                {ORDEM_DIAS.map((di) => {
                  const d = DIAS[di];
                  if (!d) return null;
                  return (
                    <button
                      key={d.nome}
                      type="button"
                      aria-pressed={dia === di}
                      onClick={() => setDia(di)}
                      className={`min-h-11 min-w-13 rounded-xl border px-4 font-bold transition ${
                        dia === di ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-primary/60"
                      }`}
                    >
                      {d.curto}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 rounded-2xl border border-border bg-card p-6 shadow-lg">
                <p
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${
                    statusPill.closed ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary"
                  }`}
                >
                  <span className={`inline-block h-2.5 w-2.5 rounded-full ${statusPill.closed ? "bg-destructive" : "pulse-dot bg-primary"}`} />
                  {statusPill.text}
                </p>
                <p className="mt-4 font-display text-4xl font-bold">
                  {diaSel?.nome}{" "}
                  <span className="text-primary">
                    · {diaSel?.open === null || diaSel?.open === undefined ? "Fechado" : `${diaSel.open}h às ${diaSel.close}h`}
                  </span>
                </p>
                <p className="mt-2 text-muted-foreground">{diaSel?.desc}</p>
                <table className="mt-4 w-full border-collapse">
                  <tbody>
                    {ORDEM_DIAS.map((di) => {
                      const d = DIAS[di];
                      if (!d) return null;
                      const isHoje = di === agora.day;
                      return (
                        <tr key={d.nome} className={isHoje ? "font-bold text-primary" : ""}>
                          <td className="border-b border-border py-3">
                            {d.nome}
                            {isHoje ? " · hoje" : ""}
                          </td>
                          <td className="border-b border-border py-3 text-right">
                            {d.open === null || d.open === undefined ? "Fechado" : `${d.open}h às ${d.close}h`}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- planos ---------- */}
        <section id="planos" className="bg-black/40 py-20">
          <div className="mx-auto w-[min(1180px,100%-40px)]">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">Três formatos para você escolher</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                Planos para <span className="text-primary">cada ritmo</span>
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Consulte o valor do plano que combina com você e já deixe sua matrícula encaminhada.
              </p>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {PLANOS.map((p, i) => {
                const destaque = p.name === "Trimestral";
                const beneficios = BENEFICIOS[p.name] ?? [];
                return (
                  <article
                    key={p.name}
                    style={{ transitionDelay: `${i * 130}ms` }}
                    className={`reveal card-lift relative rounded-2xl border bg-card p-7 hover:shadow-glow ${
                      destaque ? "border-primary shadow-glow" : "border-border"
                    }`}
                  >
                    {destaque && (
                      <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground uppercase">
                        Recomendado
                      </span>
                    )}
                    <p className="text-sm font-bold tracking-widest text-primary uppercase">{p.tag}</p>
                    <h3 className="mt-1 font-display text-4xl font-bold tracking-wide">{p.name}</h3>
                    <p className="mt-1 text-muted-foreground">{p.desc}</p>
                    <ul className="mt-5 grid gap-3">
                      {beneficios.map((b) => (
                        <li key={b} className="flex gap-3 text-sm">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-primary/15 text-primary">
                            <Check size={14} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 font-display text-3xl font-bold">Consulte o valor</p>
                    <button
                      type="button"
                      onClick={() => irParaMatricula(p.name)}
                      className={`mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full px-6 font-bold transition ${
                        destaque ? "bg-primary text-primary-foreground hover:brightness-110" : "border border-border hover:border-primary/60"
                      }`}
                    >
                      Quero o {p.name}
                    </button>
                  </article>
                );
              })}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Valores e formas de pagamento são confirmados no atendimento, sem compromisso. É só preencher a
              pré-matrícula abaixo ou chamar no WhatsApp.
            </p>
          </div>
        </section>

        {/* ---------- pré-matrícula ---------- */}
        <section id="matricula" className="mx-auto w-[min(1180px,100%-40px)] py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-primary uppercase">Preencha em menos de 1 minuto</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide md:text-6xl">
                Faça sua <span className="text-primary">pré-matrícula</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Ao enviar, você cai direto no nosso WhatsApp com tudo preenchido — a gente confirma o valor do plano e
                agenda sua avaliação física gratuita.
              </p>
              <ol className="mt-8 grid gap-4">
                {[
                  ["1", "Preencha o formulário", "Nome, seu WhatsApp, plano e objetivo. Só o essencial."],
                  ["2", "Confirme no WhatsApp", "A mensagem já vai pronta com seus dados. É só apertar enviar."],
                  ["3", "Venha treinar", "Combinamos o melhor dia para sua primeira visita e avaliação."],
                ].map(([n, t, d]) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-display text-xl font-bold text-primary-foreground">
                      {n}
                    </span>
                    <span>
                      <b className="block">{t}</b>
                      <span className="text-sm text-muted-foreground">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 grid gap-3">
                <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/60">
                  <Phone size={20} className="text-primary" />
                  <span>
                    <b className="block">Ligar para a academia</b>
                    <span className="text-sm text-muted-foreground">{PHONE_DISPLAY} · seg a sex 5h–22h, sáb 9h–13h</span>
                  </span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/60"
                >
                  <MapPin size={20} className="text-primary" />
                  <span>
                    <b className="block">Como chegar</b>
                    <span className="text-sm text-muted-foreground">{ADDRESS}</span>
                  </span>
                </a>
                <a
                  href={`https://instagram.com/${INSTAGRAM}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/60"
                >
                  <Instagram size={20} className="text-primary" />
                  <span>
                    <b className="block">Instagram</b>
                    <span className="text-sm text-muted-foreground">@{INSTAGRAM} · treinos e novidades todos os dias</span>
                  </span>
                </a>
              </div>
            </div>

            <form onSubmit={enviar} noValidate className="reveal rounded-2xl border border-border bg-card p-6 shadow-lg md:p-8">
              <div className="grid gap-5">
                <div>
                  <label htmlFor="nome" className="mb-1.5 block font-bold">
                    Seu nome *
                  </label>
                  <input
                    id="nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Conta pra gente seu nome."
                    className={`min-h-11 w-full rounded-xl border bg-background px-4 outline-none focus:border-primary ${erroNome ? "border-destructive" : "border-input"}`}
                  />
                  {erroNome && <p className="mt-1 text-sm font-semibold text-destructive">Preencha seu nome.</p>}
                </div>
                <div>
                  <label htmlFor="fone" className="mb-1.5 block font-bold">
                    Seu WhatsApp *
                  </label>
                  <input
                    id="fone"
                    inputMode="tel"
                    value={fone}
                    onChange={(e) => setFone(maskPhone(e.target.value))}
                    placeholder="(79) 99999-9999"
                    className={`min-h-11 w-full rounded-xl border bg-background px-4 outline-none focus:border-primary ${erroFone ? "border-destructive" : "border-input"}`}
                  />
                  {erroFone && <p className="mt-1 text-sm font-semibold text-destructive">Digite um WhatsApp válido com DDD.</p>}
                </div>
                <div>
                  <label htmlFor="plano" className="mb-1.5 block font-bold">
                    Plano de interesse
                  </label>
                  <select
                    id="plano"
                    value={plano}
                    onChange={(e) => setPlano(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-input bg-background px-4 outline-none focus:border-primary"
                  >
                    {["Mensal", "Trimestral", "Anual", "Ainda não sei"].map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="turno" className="mb-1.5 block font-bold">
                    Melhor horário para treinar
                  </label>
                  <select
                    id="turno"
                    value={turno}
                    onChange={(e) => setTurno(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-input bg-background px-4 outline-none focus:border-primary"
                  >
                    {["Manhã (5h–12h)", "Tarde (12h–18h)", "Noite (18h–22h)", "Sábado de manhã"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="objetivo" className="mb-1.5 block font-bold">
                    Seu objetivo
                  </label>
                  <select
                    id="objetivo"
                    value={objetivo}
                    onChange={(e) => setObjetivo(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-input bg-background px-4 outline-none focus:border-primary"
                  >
                    {["Perder peso", "Ganhar massa muscular", "Saúde e condicionamento", "Aprender uma luta / modalidade", "Outro"].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="msg" className="mb-1.5 block font-bold">
                    Quer contar algo mais? <span className="font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <textarea
                    id="msg"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    rows={3}
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-bold text-primary-foreground transition hover:brightness-110"
                >
                  <MessageCircle size={20} /> Enviar e falar no WhatsApp
                </button>
                <p className="text-center text-sm text-muted-foreground">
                  Sem compromisso: você só confirma a matrícula depois de conhecer a academia.
                </p>
              </div>
            </form>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="mx-auto w-[min(1180px,100%-40px)] pb-20">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-primary uppercase">Tire suas dúvidas</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] font-bold tracking-wide">
              Perguntas <span className="text-primary">frequentes</span>
            </h2>
            <div className="mt-8 grid gap-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  style={{ transitionDelay: `${i * 90}ms` }}
                  className="reveal group rounded-2xl border border-border bg-card p-5"
                >
                  <summary className="cursor-pointer list-none font-bold">
                    {f.q}
                    <span className="float-right text-primary transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ---------- footer ---------- */}
      <footer ref={footerRevealRef} className="border-t border-border bg-black/60 py-12">
        <div className="reveal mx-auto grid w-[min(1180px,100%-40px)] gap-10 md:grid-cols-3">
          <div>
            <span className="flex items-center gap-3">
              <img src={LOGO_DATA_URI} alt="Academia Coliseu" className="h-11 w-11 rounded-lg object-cover" />
              <span className="font-display text-2xl leading-none tracking-wide text-white">
                Academia Coliseu · Fit Center
              </span>
            </span>
            <p className="mt-4 text-sm text-white/70">
              Academia no Ponto Novo, Aracaju/SE, desde 2017. Estrutura completa, 9 modalidades e atendimento que
              conhece você pelo nome.
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm font-bold text-white">
              <span className="flex text-star">★★★★★</span> 4,9 · 60 avaliações no Google
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-wide text-white">Navegação</h3>
            <ul className="mt-3 grid gap-2 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-white/70 hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-wide text-white">Contato</h3>
            <ul className="mt-3 grid gap-2 text-sm text-white/70">
              <li>{ADDRESS}</li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="hover:text-white">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer" className="hover:text-white">
                  @{INSTAGRAM}
                </a>
              </li>
              <li>Seg a sex 5h–22h · Sáb 9h–13h</li>
            </ul>
          </div>
        </div>
        <p className="reveal mx-auto mt-10 w-[min(1180px,100%-40px)] border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2026 Academia Coliseu Fit Center · Todos os direitos reservados · Ponto Novo · Aracaju · Sergipe
        </p>
      </footer>

      {/* ---------- WhatsApp flutuante ---------- */}
      <a
        href={whatsappLink("Olá! Quero saber mais sobre a Academia Coliseu.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="float-y fixed right-5 bottom-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-bold text-primary-foreground shadow-glow transition hover:brightness-110"
      >
        <MessageCircle size={20} /> Falar no WhatsApp
      </a>
    </div>
  );
}
