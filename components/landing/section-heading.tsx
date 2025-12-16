import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start"

  return (
    <div className={cn("flex flex-col gap-3", alignment, className)}>
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-wide text-sky-700">{eyebrow}</span>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-3xl text-base text-slate-600 sm:text-lg">{description}</p>
      ) : null}
    </div>
  )
}
