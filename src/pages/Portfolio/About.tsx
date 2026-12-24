import { format } from "date-fns"
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Download,
  GraduationCap,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react"
import { Link } from "react-router-dom"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"

import { usePublicAbout } from "@/hooks/usePublic"

import { SkillBadges } from "@/components/SkillBadges"
import { optimizeImage } from "@/lib/optimizeImage"
import { safeHttpUrl } from "@/lib/safeHttpUrl"

const formatMonthYear = (date: string) => format(new Date(date), "MMM yyyy")

function About() {
  const { data, isLoading, isError, refetch, isRefetching } = usePublicAbout()

  if (isLoading && !data) {
    return <PublicLoader message="Putting the story together..." />
  }

  if (isError && !data) {
    return (
      <section className="flex min-h-screen w-full items-center justify-center px-6 py-20 sm:px-10 lg:px-12 xl:px-20">
        <PublicError
          title="The about page is taking a moment"
          description="Profile details could not be loaded just now. Please try again."
          onRetry={refetch}
          isRetrying={isRefetching}
        />
      </section>
    )
  }

  if (!data) {
    return (
      <section className="flex min-h-screen w-full items-center justify-center px-6 py-20 sm:px-10 lg:px-12 xl:px-20">
        <PublicEmpty
          title="Profile coming soon"
          description="The professional profile has not been published yet."
          icon={<UserRound className="h-6 w-6" />}
        />
      </section>
    )
  }

  const timelineItems = [
    ...data.experiences.map((item) => ({
      kind: "Experience",
      icon: BriefcaseBusiness,
      title: item.role,
      organization: item.organization,
      details: [item.employmentType, item.location].filter(Boolean).join(" · "),
      dates: `${formatMonthYear(item.startDate)} - ${item.endDate ? formatMonthYear(item.endDate) : "Present"}`,
      description: item.description,
      bullets: item.bullets,
    })),
    ...data.education.map((item) => ({
      kind: "Education",
      icon: GraduationCap,
      title: item.degree,
      organization: item.institution,
      details: item.location ?? "",
      dates: `${formatMonthYear(item.startDate)} - ${item.endDate ? formatMonthYear(item.endDate) : "Present"}`,
      description: item.description,
      bullets: [],
    })),
  ]

  const socialLinks = [
    { label: "LinkedIn", href: safeHttpUrl(data.profile.linkedinUrl) },
    { label: "GitHub", href: safeHttpUrl(data.profile.githubUrl) },
    { label: "Website", href: safeHttpUrl(data.profile.websiteUrl) },
  ].filter((item): item is { label: string; href: string } =>
    Boolean(item.href)
  )

  const resumeDownloadUrl = `${import.meta.env.VITE_API_BASE_URL}/public/resume/download`

  return (
    <main className="relative min-h-screen w-full overflow-hidden px-6 py-24 sm:px-10 sm:py-28 lg:px-12 xl:px-20">
      <title>{data.profile.fullName} | About</title>
      <meta
        name="description"
        content={`${data.profile.fullName}: ${data.profile.summary}`}
      />
      {/* Background Layer: Covers top hero area, with soft fade out at the bottom */}
      <div
        aria-hidden="true"
        className="mask-image-[linear-gradient(to_bottom,black_60%,transparent_100%)] pointer-events-none absolute inset-x-0 -top-20 -z-10 h-full bg-cover bg-top bg-no-repeat opacity-40"
        style={{
          backgroundImage: `url('${optimizeImage("https://res.cloudinary.com/dtehqyxpu/image/upload/v1788823196/ee8fffdb969d0ef7e2cb8770bd174b6d_suyn98.png", { width: 1920 })}')`,
        }}
      />

      <div className="mx-auto max-w-5xl space-y-20 xl:max-w-6xl">
        <header className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                About me
              </p>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              The person behind the work.
            </h1>
          </div>

          <div className="max-w-2xl animate-in delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none lg:justify-self-end">
            <p className="text-lg leading-8 text-muted-foreground sm:text-xl">
              {data.profile.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
              {data.profile.location && (
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>
                    {data.profile.location}
                    {data.profile.nationality && ` · ${data.profile.nationality}`}
                  </span>
                </p>
              )}
              {data.profile.phone && (
                <a
                  href={`tel:${data.profile.phone}`}
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{data.profile.phone}</span>
                </a>
              )}
            </div>

            {data.profile.resumeUrl && (
              <a
                href={resumeDownloadUrl}
                className="mt-6 inline-flex h-10 items-center gap-2 border border-border/80 bg-background/80 px-4 text-sm font-medium text-foreground shadow-sm backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-foreground hover:text-background motion-reduce:transition-none"
              >
                <Download className="h-4 w-4" />
                <span>Download resume</span>
              </a>
            )}
          </div>
        </header>

        <section className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {[
            { label: "Role", value: data.profile.title },
            {
              label: "Location",
              value: data.profile.location ?? "Available remotely",
            },
            {
              label: "Availability",
              value: data.profile.openToWork
                ? "Open to opportunities"
                : "Currently focused",
            },
          ].map((item, index) => (
            <div key={item.label} className="bg-background/90 p-6 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  {item.label}
                </p>
                <span className="font-mono text-[11px] text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Experience & education
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              A career built through practice.
            </h2>
          </div>

          <div className="animate-in delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none">
            {timelineItems.length === 0 ? (
              <p className="text-muted-foreground">
                No timeline entries published yet.
              </p>
            ) : (
              <div className="ml-4 space-y-8 border-l border-border pl-8">
                {timelineItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <article
                      key={`${item.kind}-${item.title}-${index}`}
                      className="relative border border-border bg-background/85 p-6 shadow-sm backdrop-blur-xs transition-colors duration-200 hover:border-primary/40"
                    >
                      <div className="absolute top-6 -left-12 z-10 flex h-8 w-8 items-center justify-center border border-border bg-background text-primary">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div>
                          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
                            {item.kind}
                          </p>
                          <h3 className="mt-1.5 text-xl font-semibold tracking-tight">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.organization}
                          </p>
                        </div>
                        <time className="shrink-0 font-mono text-xs text-muted-foreground">
                          {item.dates}
                        </time>
                      </div>

                      {item.details && (
                        <p className="mt-3 text-sm text-muted-foreground">
                          {item.details}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-4 leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                      {item.bullets.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm leading-6 text-muted-foreground">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span
                                className="mt-2.5 h-1 w-1 shrink-0 bg-primary"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Skills
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              What I bring to a team.
            </h2>
          </div>

          <div className="grid animate-in gap-5 delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none sm:grid-cols-2">
            {data.skillCategories.map((category, index) => (
              <article
                key={category.name}
                className="border border-border bg-background/85 p-6 backdrop-blur-xs transition-colors duration-200 hover:border-primary/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold tracking-tight">{category.name}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillBadges key={skill.name} skill={skill} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Credentials
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              Selected certifications.
            </h2>
          </div>

          <div className="grid animate-in gap-5 delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none sm:grid-cols-2">
            {data.certifications.map((item, index) => {
              const verifyUrl = safeHttpUrl(item.verifyUrl)
              return (
                <article
                  key={`${item.name}-${item.issuer}`}
                  className="flex flex-col border border-border bg-background/85 p-6 backdrop-blur-xs transition-colors duration-200 hover:border-primary/40"
                >
                  <div className="flex items-center justify-between">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold tracking-tight">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.issuer}
                    {item.platform && ` · ${item.platform}`}
                  </p>
                  {item.dateEarned && (
                    <p className="mt-3 font-mono text-xs text-muted-foreground">
                      {format(new Date(item.dateEarned), "MMM d, yyyy")}
                    </p>
                  )}
                  {verifyUrl && (
                    <a
                      className="mt-auto inline-flex items-center pt-4 text-sm font-medium text-primary hover:underline"
                      href={verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify credential <ArrowUpRight className="ml-1 h-4 w-4" />
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <footer className="flex flex-wrap items-center gap-6 border-t border-border pt-8">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {item.label} <ArrowUpRight className="ml-1 h-4 w-4" />
            </a>
          ))}
          <Link
            to="/contact"
            className="inline-flex items-center text-sm font-medium text-primary hover:underline"
          >
            Start a conversation <ArrowUpRight className="ml-1 h-4 w-4" />
          </Link>
        </footer>
      </div>
    </main>
  )
}

export default About
