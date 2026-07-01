import Link from "next/link"
import { MailIcon } from "lucide-react"

import { LinkedinIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/content/site"

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-muted/40 py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s work together
        </h2>
        <p className="max-w-xl text-muted-foreground">
          I&apos;m always open to new opportunities. Reach out and I&apos;ll
          get back to you soon.
        </p>

        <Link
          href={`mailto:${siteConfig.email}`}
          className={cn(buttonVariants({ size: "lg" }), "px-6")}
        >
          <MailIcon />
          {siteConfig.email}
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
          >
            <LinkedinIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
