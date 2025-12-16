import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react"

import { FeatureCard } from "@/components/landing/feature-card"
import { SectionContainer } from "@/components/landing/section-container"
import { SectionHeading } from "@/components/landing/section-heading"
import { Button } from "@/components/ui/button"

const perks = [
  { label: "Sync everywhere", detail: "Cloud-ready" },
  { label: "No clutter", detail: "Minimal UI" },
  { label: "Stay private", detail: "Secure by default" },
]

const features = [
  {
    title: "Capture without friction",
    description: "Open a page and start writing instantly with inline formatting, tasks, and quick checklists.",
    icon: <NotebookPen className="h-5 w-5" />,
  },
  {
    title: "Organize calmly",
    description: "Tag notes, group ideas, and keep essentials at your fingertips with a clean blue-and-white layout.",
    icon: <Workflow className="h-5 w-5" />,
  },
  {
    title: "Share securely",
    description: "Decide what stays private and what gets shared. Every workspace is encrypted and access-aware.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Remember what matters",
    description: "Smart reminders and gentle nudges keep important notes in view without overwhelming your focus.",
    icon: <Clock3 className="h-5 w-5" />,
  },
  {
    title: "Guided templates",
    description: "Start from curated templates for meetings, product ideas, or journaling to keep structure consistent.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Built for teams",
    description: "Collaborate in real time with inline comments, mentions, and version-safe editing.",
    icon: <CheckCircle2 className="h-5 w-5" />,
  },
]

export default function HomePage() {
  return (
    <main className="bg-white">
      <SectionContainer variant="muted" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-50 via-white to-sky-100" />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-sky-800 shadow-sm ring-1 ring-sky-100">
              <span className="h-2 w-2 rounded-full bg-sky-500" aria-hidden />
              Minimal, calm, always in sync
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
                A focused home for your notes, ideas, and checklists.
              </h1>
              <p className="text-lg text-slate-600">
                Keep every thought organized in a clean blue-and-white workspace designed to reduce noise and keep you moving.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-sky-600 text-white hover:bg-sky-700">
                <Link href="/sign-up">
                  Start capturing ideas
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-sky-200 text-sky-800 hover:bg-sky-50"
              >
                <Link href="/sign-in">Preview your workspace</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
              {perks.map((perk) => (
                <div
                  key={perk.label}
                  className="rounded-lg border border-sky-100 bg-white/70 px-4 py-3 text-sm text-slate-700 shadow-sm"
                >
                  <div className="font-semibold text-slate-900">{perk.label}</div>
                  <div className="text-slate-500">{perk.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="relative overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xl">
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-br from-sky-100 via-white to-transparent" />
              <div className="relative space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-sky-700">Today&apos;s focus</p>
                    <h3 className="text-xl font-semibold text-slate-900">Product thinking notes</h3>
                  </div>
                  <div className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                    Calm mode
                  </div>
                </div>
                <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-9 w-9 rounded-lg bg-white text-sky-700 shadow-sm ring-1 ring-sky-100">
                      <div className="flex h-full items-center justify-center">
                        <NotebookPen className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div>
                        <p className="font-semibold text-slate-900">Capture</p>
                        <p className="text-slate-600">Write freely with keyboard-first shortcuts and quick formatting.</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Organize</p>
                        <p className="text-slate-600">Use tags and sections to keep decisions, ideas, and links together.</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Follow through</p>
                        <p className="text-slate-600">Set gentle reminders that resurface notes before meetings or releases.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 rounded-xl border border-sky-100 bg-white/80 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Upcoming</span>
                    <span className="text-sky-700">Today</span>
                  </div>
                  <div className="space-y-2">
                    {["Weekly review outline", "Team sync talking points", "Customer feedback recap"].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-lg bg-sky-50/70 px-3 py-2 text-sm text-slate-800">
                        <div className="h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer>
        <SectionHeading
          eyebrow="Why Luna Notes"
          title="Keep every idea clear, connected, and easy to share"
          description="Purposefully simple building blocks help you capture faster, stay organized, and collaborate without losing the calm feeling of a personal notebook."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="muted">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <SectionHeading
              align="left"
              eyebrow="Consistent by design"
              title="Reusable patterns keep your workspace predictable"
              description="Templates, color system, and layout spacing stay consistent across the product so every note feels familiar."
            />
            <div className="space-y-3 rounded-2xl border border-sky-100 bg-white/70 p-6 shadow-sm">
              {["Structured templates for meetings and decisions", "Guided sections that scale from quick notes to docs", "Clean blue-and-white palette that matches the entire app"].map((item) => (
                <div key={item} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-500" aria-hidden />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-sky-700">A calm writing canvas</p>
                <h3 className="text-2xl font-semibold text-slate-900">Notes stay lightweight</h3>
              </div>
              <div className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">Reusable</div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-4">
                <div className="flex items-center gap-3 text-slate-800">
                  <NotebookPen className="h-5 w-5 text-sky-600" />
                  <p className="font-semibold">Note template</p>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Title, summary, and decisions</li>
                  <li>• Tasks with owners</li>
                  <li>• Links to related docs</li>
                </ul>
              </div>
              <div className="rounded-xl border border-sky-100 bg-white p-4">
                <div className="flex items-center gap-3 text-slate-800">
                  <ShieldCheck className="h-5 w-5 text-sky-600" />
                  <p className="font-semibold">Shared safely</p>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Control who can view or edit each note. Invite collaborators when you&apos;re ready to share.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="soft">
        <div className="rounded-2xl border border-sky-100 bg-white px-6 py-10 shadow-md sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Ready when you are</p>
              <h3 className="text-2xl font-semibold text-slate-900">Start a calmer note-taking habit today</h3>
              <p className="max-w-2xl text-slate-600">
                Sign up for free, bring your team, and keep using the same consistent patterns from landing page to dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-sky-600 text-white hover:bg-sky-700">
                <Link href="/sign-up">
                  Create an account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-sky-200 text-sky-800 hover:bg-sky-50"
              >
                <Link href="/pricing">See plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </SectionContainer>
    </main>
  )
}
