import Link from "next/link";
import type { ComponentProps } from "react";

type Tone = "light" | "dark";

interface OutlineLinkButtonProps {
  href: ComponentProps<typeof Link>["href"];
  label: string;
  tone?: Tone;
  className?: string;
}

const BASE_CLASS =
  "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border bg-transparent px-4 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 sm:px-5 sm:text-xs";

const TONE_CLASS: Record<Tone, string> = {
  light:
    "border-[#F4F1EA]/70 text-[#F4F1EA] hover:border-[#F4F1EA] hover:bg-[#F4F1EA]/10 active:bg-[#F4F1EA]/15",
  dark: "border-[#1E2A21]/60 text-[#1E2A21] hover:border-[#1E2A21] hover:bg-[#1E2A21]/5 active:bg-[#1E2A21]/10",
};

export default function OutlineLinkButton({
  href,
  label,
  tone = "dark",
  className = "",
}: OutlineLinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${BASE_CLASS} ${TONE_CLASS[tone]} ${className}`.trim()}
    >
      {label}
      <span aria-hidden="true">→</span>
    </Link>
  );
}