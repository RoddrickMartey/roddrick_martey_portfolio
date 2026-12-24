import type { PublicSkill } from "@/api/publicApi"
import { Code2, Sparkles } from "lucide-react"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"

type SkillsPublicSectionProps = {
  skillCategories: PublicSkill[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

function getLevelMeta(level: string) {
  const normalized = level.toLowerCase()
  if (normalized.includes("expert") || normalized.includes("advanced")) {
    return { bars: 3, label: normalized }
  }
  if (normalized.includes("intermediate") || normalized.includes("proficient")) {
    return { bars: 2, label: normalized }
  }
  return { bars: 1, label: normalized }
}

function SkillsPublicSection({
  skillCategories,
  isLoading,
  error,
  refetch,
}: SkillsPublicSectionProps) {
  const shouldShowLoading = isLoading && skillCategories.length === 0

  if (error && skillCategories.length === 0 && !isLoading) {
    return (
      <section className="w-full border-t border-border px-6 py-20 sm:px-10 sm:py-24 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl xl:max-w-6xl">
          <PublicError
            title="The toolkit is taking a moment"
            description="Skill highlights could not be loaded just now."
            onRetry={refetch}
            fullScreen={false}
          />
        </div>
      </section>
    )
  }

  return (
    <section className="w-full border-t border-border px-6 py-20 sm:px-10 sm:py-24 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-5xl xl:max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Toolkit
              </p>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
              Tools for thoughtful digital work
            </h2>
          </div>

          {!shouldShowLoading && skillCategories.length > 0 && (
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              {skillCategories.length} {skillCategories.length === 1 ? "Skill" : "Skills"}
            </p>
          )}
        </div>

        {shouldShowLoading ? (
          <PublicLoader message="Gathering the toolkit..." fullScreen={false} />
        ) : skillCategories.length === 0 ? (
          <PublicEmpty
            title="Toolkit in progress"
            description="A selection of skills will appear here soon."
            icon={<Sparkles className="h-6 w-6" />}
            fullScreen={false}
          />
        ) : (
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((skill, index) => {
              const { bars, label } = getLevelMeta(skill.level)

              return (
                <div
                  key={skill.name}
                  className="group relative flex flex-col justify-between gap-5 bg-card p-6 transition-colors duration-200 hover:bg-muted/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border/80 bg-background text-primary transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Code2 className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold tracking-tight text-foreground">
                      {skill.name}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                      <span className="text-xs font-medium text-muted-foreground capitalize">
                        {label}
                      </span>

                      <div
                        className="flex items-center gap-1"
                        aria-label={`Proficiency: ${label}`}
                      >
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-1.5 w-4 transition-colors duration-200 ${
                              step <= bars
                                ? "bg-primary"
                                : "bg-border"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default SkillsPublicSection
