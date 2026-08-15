import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import type { ComponentType } from "react"

export const TONE = {
  brass: {
    icon: "bg-[hsl(36,45%,92%)] text-[hsl(36,40%,32%)] ring-[hsl(36,35%,80%)]",
    soft: "from-[hsl(36,50%,97%)] to-white border-[hsl(36,30%,88%)]",
    chip: "bg-[hsl(36,40%,42%)] text-white",
  },
  sky: {
    icon: "bg-sky-100 text-sky-700 ring-sky-200",
    soft: "from-sky-50 to-white border-sky-100",
    chip: "bg-sky-600 text-white",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    soft: "from-emerald-50 to-white border-emerald-100",
    chip: "bg-emerald-600 text-white",
  },
  amber: {
    icon: "bg-amber-100 text-amber-800 ring-amber-200",
    soft: "from-amber-50 to-white border-amber-100",
    chip: "bg-amber-600 text-white",
  },
  indigo: {
    icon: "bg-indigo-100 text-indigo-700 ring-indigo-200",
    soft: "from-indigo-50 to-white border-indigo-100",
    chip: "bg-indigo-600 text-white",
  },
  rose: {
    icon: "bg-orange-100 text-orange-700 ring-orange-200",
    soft: "from-orange-50 to-white border-orange-100",
    chip: "bg-orange-600 text-white",
  },
  slate: {
    icon: "bg-slate-100 text-slate-700 ring-slate-200",
    soft: "from-slate-50 to-white border-slate-200",
    chip: "bg-slate-700 text-white",
  },
  teal: {
    icon: "bg-teal-100 text-teal-700 ring-teal-200",
    soft: "from-teal-50 to-white border-teal-100",
    chip: "bg-teal-600 text-white",
  },
  violet: {
    icon: "bg-violet-100 text-violet-700 ring-violet-200",
    soft: "from-violet-50 to-white border-violet-100",
    chip: "bg-violet-600 text-white",
  },
  cyan: {
    icon: "bg-cyan-100 text-cyan-700 ring-cyan-200",
    soft: "from-cyan-50 to-white border-cyan-100",
    chip: "bg-cyan-600 text-white",
  },
} as const

export type IconTone = keyof typeof TONE

export const TONE_CYCLE: IconTone[] = ["sky", "emerald", "amber", "indigo", "rose", "teal", "violet", "cyan"]

export function toneAt(index: number): IconTone {
  return TONE_CYCLE[index % TONE_CYCLE.length]
}

export function BrandMark({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center border font-display text-[15px] leading-none",
        light ? "border-white/35 text-white" : "border-[hsl(36,22%,42%)]/50 text-primary",
        className,
      )}
      aria-hidden
    >
      L
    </span>
  )
}

export function OrnamentDivider({ className, light = false }: { className?: string; light?: boolean }) {
  const line = light ? "bg-white/25" : "bg-primary/35"
  const gem = light ? "border-white/40 bg-white/10" : "border-primary/50 bg-primary/10"
  return (
    <div className={cn("flex items-center gap-3", className)} aria-hidden>
      <span className={cn("h-px flex-1", line)} />
      <span className={cn("h-1.5 w-1.5 rotate-45 border", gem)} />
      <span className={cn("h-px flex-1", line)} />
    </div>
  )
}

export function CornerFrame({ className }: { className?: string }) {
  return (
    <span className={cn("pointer-events-none absolute inset-3", className)} aria-hidden>
      <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-white/50" />
      <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-white/50" />
      <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-white/50" />
      <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-white/50" />
    </span>
  )
}

export function HeroGeometry({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute text-white/[0.12]", className)}
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden
    >
      <circle cx="160" cy="160" r="148" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="160" cy="160" r="92" stroke="currentColor" strokeWidth="0.6" />
      <path d="M160 12 v296 M12 160 h296" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="160" cy="160" r="4" fill="currentColor" />
    </svg>
  )
}

export function MeshGlow({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[hsl(36,30%,55%)]/10 blur-3xl" />
      <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[hsl(200,40%,40%)]/12 blur-3xl" />
      <div className="luxe-dots absolute inset-0 opacity-40" />
    </div>
  )
}

export function IconWell({
  icon: Icon,
  tone = "brass",
  size = "md",
  className,
  iconClassName,
}: {
  icon: LucideIcon | ComponentType<{ className?: string; strokeWidth?: number | string }>
  tone?: IconTone
  size?: "sm" | "md" | "lg"
  className?: string
  iconClassName?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
        TONE[tone].icon,
        size === "sm" && "h-8 w-8",
        size === "md" && "h-11 w-11",
        size === "lg" && "h-12 w-12",
        className,
      )}
    >
      <Icon
        className={cn(
          size === "sm" && "h-4 w-4",
          size === "md" && "h-5 w-5",
          size === "lg" && "h-6 w-6",
          iconClassName,
        )}
        strokeWidth={1.7}
      />
    </span>
  )
}

export function ScoreRing({
  value,
  className,
  light = false,
}: {
  value: number
  className?: string
  light?: boolean
}) {
  const r = 16
  const c = 2 * Math.PI * r
  const clamped = Math.min(100, Math.max(0, value))
  const offset = c - (clamped / 100) * c
  const stroke = light ? "stroke-white" : "stroke-primary"
  return (
    <span className={cn("relative inline-flex h-12 w-12 items-center justify-center", className)}>
      <svg viewBox="0 0 40 40" className="h-12 w-12 -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r={r} fill="none" className={light ? "stroke-white/20" : "stroke-primary/15"} strokeWidth="2.2" />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          className={stroke}
          strokeWidth="2.2"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className={cn("absolute text-[10px] font-semibold tabular-nums", light ? "text-white" : "text-foreground")}>
        {Math.round(clamped)}
      </span>
    </span>
  )
}
