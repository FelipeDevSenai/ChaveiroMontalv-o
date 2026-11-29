import { KeyRound } from "lucide-react";

const ITEMS = [
  "Abertura Automotiva",
  "Chaves Codificadas",
  "Abertura Residencial",
  "Atendimento 24 horas",
  "Sem danos",
  "São Paulo e região",
];

/** Separador animado entre seções: uma fita contínua com as especialidades e diferenciais. */
export function Marquee() {
  const items = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-forest/10 bg-sand py-5" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-xl italic text-forest sm:text-2xl">{label}</span>
            <KeyRound className="size-4 text-pine/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
