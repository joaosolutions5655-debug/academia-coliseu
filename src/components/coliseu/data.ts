import { Dumbbell, Music, HeartPulse, Flower2, Zap, Swords, Shield, Footprints, Activity } from "lucide-react";

export type Goal = "Força" | "Luta" | "Dança" | "Bem-estar" | "Condicionamento";
export const GOALS: Goal[] = ["Força", "Luta", "Dança", "Bem-estar", "Condicionamento"];

export const MODALIDADES = [
  { name: "Musculação", icon: Dumbbell, goals: ["Força", "Condicionamento"], desc: "25 máquinas, estante de halteres e torre de anilhas para treinar com acompanhamento." },
  { name: "Zumba", icon: Music, goals: ["Dança", "Condicionamento"], desc: "Ritmo, alegria e muito gasto calórico ao som de músicas latinas." },
  { name: "Aeróbica", icon: HeartPulse, goals: ["Dança", "Condicionamento"], desc: "Aula coletiva para melhorar o fôlego e a disposição." },
  { name: "Pilates Solo", icon: Flower2, goals: ["Bem-estar"], desc: "Postura, mobilidade e fortalecimento do core no solo." },
  { name: "Circuito Funcional", icon: Zap, goals: ["Força", "Condicionamento"], desc: "Estações dinâmicas que trabalham o corpo inteiro." },
  { name: "Muay Thai", icon: Swords, goals: ["Luta", "Condicionamento"], desc: "A arte das oito armas: técnica, força e autoconfiança." },
  { name: "Boxe", icon: Activity, goals: ["Luta", "Condicionamento"], desc: "Golpes, esquivas e condicionamento de lutador." },
  { name: "Jiu-Jitsu", icon: Shield, goals: ["Luta"], desc: "Técnica, disciplina e defesa pessoal no tatame." },
  { name: "Clube de Corrida", icon: Footprints, goals: ["Condicionamento", "Bem-estar"], desc: "Corra em grupo e evolua com motivação de equipe." },
] as const;

const u = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const HERO_IMG = u("photo-1534438327276-14e5300c3a48", 1800);
export const GALERIA = [
  { src: u("photo-1571019613454-1cb2f99b2d8b"), alt: "Treino de musculação com halteres" },
  { src: u("photo-1517836357463-d25dfeac3438"), alt: "Atleta treinando força" },
  { src: u("photo-1599058917212-d750089bc07e"), alt: "Treino de agachamento" },
  { src: u("photo-1549719386-74dfcbf7dbed"), alt: "Luvas de boxe" },
  { src: u("photo-1518611012118-696072aa579a"), alt: "Aula coletiva de dança" },
  { src: u("photo-1540497077202-7c8a3999166f"), alt: "Área de máquinas da academia" },
  { src: u("photo-1576678927484-cc907957088c"), alt: "Treino funcional" },
];
export const ESTRUTURA_IMG = u("photo-1540497077202-7c8a3999166f", 1400);

export const PLANOS = [
  { name: "Mensal", tag: "Flexível", desc: "Comece já e treine mês a mês." },
  { name: "Trimestral", tag: "Mais escolhido", desc: "Três meses para criar o hábito e ver resultado." },
  { name: "Anual", tag: "Compromisso total", desc: "O ano inteiro focado na sua transformação." },
];

export const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
