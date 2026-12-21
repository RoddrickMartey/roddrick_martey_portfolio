import { useParams, useNavigate } from "react-router-dom"
import { useProject } from "@/hooks/useProjects"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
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
      <article className="mx-auto min-h-screen w-full max-w-5xl space-y-8 p-4 sm:p-6">
        {/* Navigation & Action Bar */}
        <div className="flex animate-in flex-wrap items-center justify-between gap-4 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2"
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
        <div className="animate-in space-y-4 delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured && <Badge variant="default">Featured</Badge>}
            <Badge variant={project.published ? "secondary" : "destructive"}>
              {project.published ? "Published" : "Draft"}
            </Badge>
            {formattedDate && (
              <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>

        {/* Cover Image */}
        {imageUrl && (
          <div className="animate-in overflow-hidden border bg-muted delay-150 duration-700 fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
            <img
              src={optimizeImage(imageUrl, { width: 1200 })}
              alt={`${project.title} preview`}
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="max-h-120 w-full object-cover"
            />
          </div>
        )}

        {/* Tech Stack List */}
        {project.techStack.length > 0 && (
          <section className="animate-in space-y-4 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <h3 className="flex items-center gap-2 border-b pb-2 text-sm font-semibold tracking-tight">
              <Layers className="h-4 w-4 text-primary" />
              Technologies Used
            </h3>

            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.techStack.map(({ techId, tech, description }) => (
                <div key={techId} className="space-y-0.5">
                  <dt className="text-sm font-medium text-foreground">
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
        {(project.problem ||
          project.approach ||
          project.challenge ||
          project.outcome) && (
          <div className="animate-in space-y-6 duration-700 fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
            <Separator />
            <h2 className="text-2xl font-semibold tracking-tight">
              Case Study Breakdown
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.problem && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base text-destructive">
                      <HelpCircle className="h-4 w-4" />
                      The Problem
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                      {project.problem}
                    </p>
                  </CardContent>
                </Card>
              )}

              {project.approach && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base text-blue-500">
                      <Lightbulb className="h-4 w-4" />
                      The Approach
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                      {project.approach}
                    </p>
                  </CardContent>
                </Card>
              )}

              {project.challenge && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base text-amber-500">
                      <AlertTriangle className="h-4 w-4" />
                      Key Challenge
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                      {project.challenge}
                    </p>
                  </CardContent>
                </Card>
              )}

              {project.outcome && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base text-emerald-500">
                      <CheckCircle2 className="h-4 w-4" />
                      The Outcome
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                      {project.outcome}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </article>
    </section>
  )
}

export default ProjectView
