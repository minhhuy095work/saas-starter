import { cn } from "@/lib/utils"
import { ReactNode } from "react"

type SectionContainerProps = {
  children: ReactNode
  className?: string
  variant?: "plain" | "muted" | "soft"
  id?: string
}

const variantStyles: Record<NonNullable<SectionContainerProps["variant"]>, string> = {
  plain: "bg-white",
  muted: "bg-sky-50",
  soft: "bg-white/70 backdrop-blur",
}

export function SectionContainer({
  children,
  className,
  variant = "plain",
  id,
}: SectionContainerProps) {
  return (
    <section id={id} className={cn(variantStyles[variant], "py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
