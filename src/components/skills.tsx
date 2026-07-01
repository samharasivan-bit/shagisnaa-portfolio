import { Badge } from "@/components/ui/badge"
import { skills } from "@/content/site"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-muted/40 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Skills
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Strengths and abilities I bring to the table.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="font-heading text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="outline" className="h-7 px-3">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
