import type { LucideIcon } from "lucide-react";
import { Car, DoorClosed, KeyRound } from "lucide-react";

import { WHATSAPP_MESSAGES } from "@/config/site";

export interface Service {
  title: string;
  /** Linha curta acima do título. */
  eyebrow: string;
  description: string;
  /** Diferencial em destaque (selo sobre a foto). */
  highlight: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
  /** Mensagem pré-preenchida do WhatsApp para este serviço. */
  message: string;
}

/** ============ SERVIÇOS — exatamente 3 especialidades ============ */
export const SERVICES: Service[] = [
  {
    title: "Abertura Automotiva",
    eyebrow: "Sem danos ao veículo",
    description:
      "Chave trancada dentro do carro? Abrimos com cunha inflável e ferramentas profissionais, preservando pintura, vidros e borrachas.",
    highlight: "Técnica sem danos",
    icon: Car,
    image: {
      src: "/images/servico-veiculos.jpg",
      alt: "Cunha inflável profissional posicionada na porta de um Chevrolet para abertura sem danos",
    },
    message: WHATSAPP_MESSAGES.automotive,
  },
  {
    title: "Chaves Codificadas",
    eyebrow: "Canivete, chip e presença",
    description:
      "Chaves produzidas e programadas de acordo com o sistema de segurança do seu veículo, prontas para uso desde o primeiro acionamento.",
    highlight: "Programação precisa",
    icon: KeyRound,
    image: {
      src: "/images/servico-chaves.jpg",
      alt: "Duas chaves automotivas, uma canivete e uma simples, produzidas pela Montalvão Prime",
    },
    message: WHATSAPP_MESSAGES.keys,
  },
  {
    title: "Abertura Residencial",
    eyebrow: "Casas e apartamentos",
    description:
      "Ficou trancado do lado de fora? Recuperamos o acesso com rapidez e discrição, preservando a porta e a fechadura.",
    highlight: "Atendimento discreto",
    icon: DoorClosed,
    image: {
      src: "/images/servico-residencial.jpg",
      alt: "Chaveiro segurando um molho de chaves diante de uma porta residencial",
    },
    message: WHATSAPP_MESSAGES.residential,
  },
];
