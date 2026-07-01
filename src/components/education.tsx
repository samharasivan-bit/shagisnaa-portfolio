import { GraduationCapIcon } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { education } from "@/content/site"

export function Education() {
  return (
    <section id="education" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Education
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          My academic background and qualifications.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {education.qualifications.map((qualification) => (
            <Card key={qualification.level}>
              <CardHeader>
                <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-white">
                  <GraduationCapIcon className="size-4.5" />
                </div>
                <CardTitle className="mt-3 text-lg">
                  {qualification.level}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-2">
                <Badge variant="secondary">{qualification.year}</Badge>
                <span className="text-sm text-muted-foreground">
                  {education.institution}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
