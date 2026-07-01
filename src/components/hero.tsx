import Link from "next/link"
import { ArrowDownIcon, MailIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/content/site"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 opacity-20 blur-3xl dark:opacity-25"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6 py-24">
        <p className="font-mono text-sm text-muted-foreground">
          Hi, I&apos;m {siteConfig.name.split(" ")[0]} 👋
        </p>

        <h1 className="font-heading text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
          <span className="bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
            {siteConfig.role}
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          {siteConfig.tagline}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-4">
          <Link
            href="#experience"
            className={cn(buttonVariants({ size: "lg" }), "px-6")}
          >
            My Background
            <ArrowDownIcon />
          </Link>
          <Link
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "px-6"
            )}
          >
            Contact Me
            <MailIcon />
          </Link>
        </div>
      </div>
    </section>
  )
}
