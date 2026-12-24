import type { PublicHomeProject } from "@/api/publicApi"
import { Link } from "react-router-dom"
import { ArrowUpRight, FolderOpen } from "lucide-react"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"
import ProjectItem from "@/components/project-item"

type ProjectsPublicSectionProps = {
  projects: PublicHomeProject[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

function ProjectsPublicSection({
  projects,
  isLoading,
  error,
  refetch,
}: ProjectsPublicSectionProps) {
  const shouldShowLoading = isLoading && projects.length === 0

  if (error && projects.length === 0 && !isLoading) {
    return (
      <section className="w-full border-t border-border px-6 py-20 sm:px-10 sm:py-24 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl xl:max-w-6xl">
          <PublicError
            title="Projects are taking a moment"
            description="The selected work could not be loaded just now."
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
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="mb-2.5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Selected work
              </p>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
              Projects I am proud of
            </h2>
          </div>

          <div className="flex animate-in items-center gap-4 delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none">
            {!shouldShowLoading && projects.length > 0 && (
              <span className="hidden text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase md:inline">
                {String(projects.length).padStart(2, "0")} Featured
              </span>
            )}

            <Link
              to="/projects"
              className="group inline-flex h-10 items-center justify-center gap-2 border border-border/80 bg-background/80 px-4 text-xs font-medium tracking-wide text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none motion-reduce:transition-none"
            >
              <span>View all projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {shouldShowLoading ? (
          <PublicLoader
            message="Gathering selected work..."
            fullScreen={false}
          />
        ) : projects.length === 0 ? (
          <PublicEmpty
            title="New work is on the way"
            description="Featured projects will appear here as they are published."
            icon={<FolderOpen className="h-6 w-6" />}
            fullScreen={false}
          />
        ) : (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group relative flex h-full flex-col"
              >
                <div className="mb-2 flex items-center justify-between px-0.5 font-mono text-[11px] text-muted-foreground/70">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="mx-3 h-px flex-1 bg-border/70 transition-colors duration-200 group-hover:bg-primary/50" />
                  <span className="tracking-widest uppercase">Case</span>
                </div>
                <div className="flex flex-1 flex-col transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none [&>*]:flex-1">
                  <ProjectItem project={project} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectsPublicSection
