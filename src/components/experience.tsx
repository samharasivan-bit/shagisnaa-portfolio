import { BriefcaseIcon } from "lucide-react"

import { experience } from "@/content/site"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Experience
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Where I&apos;ve worked.
        </p>

        <ol className="mt-10 space-y-10 border-l border-border pl-8">
          {experience.map((entry) => (
            <li key={`${entry.role}-${entry.org}`} className="relative">
              <span className="absolute top-1 -left-[2.28rem] flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-white ring-4 ring-background">
                <BriefcaseIcon className="size-3.5" />
              </span>

              <p className="text-sm font-medium text-muted-foreground">
                {entry.period}
              </p>
              <h3 className="mt-1 font-heading text-lg font-semibold">
                {entry.role} · {entry.org}
              </h3>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
