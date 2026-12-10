import {
  Bandage,
  BedDouble,
  Bone,
  Bug,
  ClipboardPlus,
  FileCheck,
  FileText,
  FlaskConical,
  HeartHandshake,
  House,
  MessageCircleHeart,
  Microchip,
  MonitorSmartphone,
  Pill,
  Scissors,
  ShieldCheck,
  Siren,
  Slice,
  Stethoscope,
  Syringe,
  TestTubeDiagonal,
} from "lucide-react";
import type { ServiceIcon as IconKey } from "@/config/services";

const map = {
  preop: ClipboardPlus,
  home: House,
  clinic: Stethoscope,
  grooming: Scissors,
  heart: HeartHandshake,
  shield: ShieldCheck,
  chat: MessageCircleHeart,
  vaccine: Syringe,
  chip: Microchip,
  worm: Bug,
  rapidtest: TestTubeDiagonal,
  hospital: BedDouble,
  surgery: Slice,
  emergency: Siren,
  gta: FileText,
  certificate: FileCheck,
  bandage: Bandage,
  medication: Pill,
  exam: FlaskConical,
  ultrasound: MonitorSmartphone,
  xray: Bone,
  lab: FlaskConical,
} as const;

export type IconName = IconKey | keyof typeof map;

/** Ícone em "selo" orgânico, usado em serviços e diferenciais. */
export function IconBadge({
  name,
  tone = "mist",
  size = "md",
}: {
  name: IconName;
  tone?: "mist" | "navy" | "coral";
  size?: "sm" | "md";
}) {
  const Icon = map[name];
  const tones = {
    mist: "bg-navy-100 text-navy-700 ring-navy-100",
    navy: "bg-navy-600 text-white ring-navy-600",
    coral: "bg-coral-500 text-white ring-coral-500",
  };
  const dims = size === "sm" ? "size-11 [&>svg]:size-5" : "size-14 [&>svg]:size-6";
  return (
    <span
      className={`relative inline-grid place-items-center rounded-[38%_62%_55%_45%/50%_40%_60%_50%] ring-1 ${tones[tone]} ${dims}`}
      aria-hidden="true"
    >
      <Icon strokeWidth={1.75} />
      <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-coral-500 ring-2 ring-white" />
    </span>
  );
}
