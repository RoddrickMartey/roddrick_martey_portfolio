import { useParams, useNavigate } from "react-router-dom"
import { useProject } from "@/hooks/useProjects"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  ExternalLink,
  Code2,
  Calendar,
  Layers,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  AlertTriangle,
  Pencil,
} from "lucide-react"
import { useAdminStore } from "@/store/adminStore"
import { optimizeImage } from "@/lib/optimizeImage"
import { safeHttpUrl } from "@/lib/safeHttpUrl"

function ProjectView() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { isLoggedIn } = useAdminStore()

  // Always call hooks unconditionally at the top level
  const {
    data: project,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useProject(slug ?? "")
  const liveUrl = safeHttpUrl(project?.liveUrl)
  const githubUrl = safeHttpUrl(project?.githubUrl)
  const imageUrl = safeHttpUrl(project?.imageUrl)

  // 1. Guard against missing URL param
  if (!slug) {
    return (
      <PublicError
        title="Invalid Route"
        description="No project identifier was provided in the URL."
      />
    )
  }

  // 2. Initial Loading State
  if (isLoading && !project) {
    return <PublicLoader message="Fetching project details..." />
  }

  // 3. Fetch Error State
  if (isError && !project) {
    console.error("Error fetching project:", error)
    return (
      <PublicError
        title="This project is taking a moment"
        description="The project details could not be loaded just now. Please try again."
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    )
  }

  // 4. Missing Project State
  if (!project) {
    return (
      <PublicEmpty
        title="Project not found"
        description="This project may have moved or is no longer available."
        action={{ label: "Back to projects", href: "/projects" }}
      />
    )
  }

  const formattedDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : null

  const openExternalUrl = (rawUrl?: string | null) => {
    if (!rawUrl) return

    const trimmed = rawUrl.trim()
    if (!trimmed) return

    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`

    try {
      const parsed = new URL(normalized)
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return

      const newWindow = window.open(
        parsed.toString(),
        "_blank",
        "noopener,noreferrer"
      )

      // Fallback if a browser/webview blocks window.open or returns null
      if (!newWindow) {
        const link = document.createElement("a")
        link.href = parsed.toString()
        link.target = "_blank"
        link.rel = "noopener noreferrer"
        document.body.appendChild(link)
        link.click()
        link.remove()
      }
    } catch {
      // Invalid URL string; ignore safely
    }
  }

  const caseStudyItems = [
    {
      key: "problem",
      title: "The Problem",
      content: project.problem,
      Icon: HelpCircle,
    },
    {
      key: "approach",
      title: "The Approach",
      content: project.approach,
      Icon: Lightbulb,
    },
    {
      key: "challenge",
      title: "Key Challenge",
      content: project.challenge,
      Icon: AlertTriangle,
    },
    {
      key: "outcome",
      title: "The Outcome",
      content: project.outcome,
      Icon: CheckCircle2,
    },
  ].filter((item) => Boolean(item.content))

  return (
    <section className="min-h-screen w-full">
      <title>{project.title} | Roddrick Martey Anum</title>
      <meta name="description" content={project.summary} />
      <meta
        property="og:title"
        content={`${project.title} | Roddrick Martey Anum`}
      />
      <meta property="og:description" content={project.summary} />
      {imageUrl && (
        <meta
          property="og:image"
          content={optimizeImage(imageUrl, { width: 1200 })}
        />
      )}

      <article className="mx-auto min-h-screen w-full max-w-5xl space-y-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-12 xl:max-w-6xl xl:px-20">
        {/* Navigation & Action Bar */}
        <div className="flex animate-in flex-wrap items-center justify-between gap-4 border-b border-border pb-4 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <div className="flex w-full flex-wrap justify-end gap-2 sm:w-auto">
            {liveUrl && (
              <Button
                type="button"
                size="sm"
                variant="default"
                onClick={(e) => {
                  e.stopPropagation()
                  openExternalUrl(liveUrl)
                }}
                className="flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </Button>
            )}

            {githubUrl && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation()
                  openExternalUrl(githubUrl)
                }}
                className="flex items-center gap-2"
              >
                <Code2 className="h-4 w-4" />
                Repository
              </Button>
            )}
            {isLoggedIn && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  navigate(`/007/admin/projects/edit/${project.slug}`)
                }
                className="flex items-center gap-2"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
            )}
          </div>
        </div>

        {/* Header Info */}
        <div className="animate-in space-y-5 delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 pr-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Case Study
              </span>
            </div>

            {project.featured && <Badge variant="default">Featured</Badge>}
            <Badge variant={project.published ? "secondary" : "destructive"}>
              {project.published ? "Published" : "Draft"}
            </Badge>

            {formattedDate && (
              <span className="ml-auto flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
            )}
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Cover Image */}
        {imageUrl && (
          <figure className="animate-in overflow-hidden border border-border bg-card delay-150 duration-700 fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
            <div className="overflow-hidden bg-muted">
              <img
                src={optimizeImage(imageUrl, { width: 1200 })}
                alt={`${project.title} preview`}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-16/9 max-h-136 w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
              <span className="truncate">{project.title}</span>
              {formattedDate && <span className="shrink-0">{formattedDate}</span>}
            </figcaption>
          </figure>
        )}

        {/* Tech Stack List */}
        {project.techStack.length > 0 && (
          <section className="animate-in space-y-5 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
                <Layers className="h-4 w-4 text-primary" />
                Technologies Used
              </h2>
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                {String(project.techStack.length).padStart(2, "0")} Tools
              </span>
            </div>

            <dl className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {project.techStack.map(({ techId, tech, description }) => (
                <div
                  key={techId}
                  className="flex flex-col justify-between gap-1.5 bg-card p-5 transition-colors duration-200 hover:bg-muted/40"
                >
                  <dt className="text-sm font-semibold tracking-tight text-foreground">
                    {tech.name}
                  </dt>
                  {(description || tech.description) && (
                    <dd className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {description || tech.description}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Case Study Narrative Sections */}
        {caseStudyItems.length > 0 && (
          <section className="animate-in space-y-6 border-t border-border pt-10 duration-700 fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                  Breakdown
                </p>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Case Study Notes
              </h2>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
              {caseStudyItems.map(({ key, title, content, Icon }, index) => (
                <Card
                  key={key}
                  className="flex h-full flex-col rounded-none border-border bg-card shadow-none"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-4">
                      <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight text-foreground">
                        <Icon className="h-4 w-4 text-primary" />
                        {title}
                      </CardTitle>
                      <span className="font-mono text-[11px] text-muted-foreground/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 border-t border-border/60 pt-4">
                    <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                      {content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </article>
    </section>
  )
}

export default ProjectView
