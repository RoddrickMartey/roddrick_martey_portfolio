import { FolderOpen } from "lucide-react"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"
import ProjectItem from "@/components/project-item"
import { usePublicProjects } from "@/hooks/usePublic"
import { optimizeImage } from "@/lib/optimizeImage"

function Projects() {
  const {
    data: projects,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = usePublicProjects()

  if (isLoading && !projects) {
    return <PublicLoader message="Gathering selected work..." />
  }

  if (isError && !projects) {
    return (
      <section className="flex min-h-screen w-full items-center justify-center px-6 py-20 sm:px-10 lg:px-12 xl:px-20">
        <PublicError
          title="Projects are taking a moment"
          description="The project collection could not be loaded just now. Please try again."
          onRetry={refetch}
          isRetrying={isRefetching}
        />
      </section>
    )
  }

  const projectCount = projects?.length ?? 0

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-fixed bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('${optimizeImage(
          "https://res.cloudinary.com/dtehqyxpu/image/upload/v1798110347/projects_image_uaukek.png",
          { width: 1920 }
        )}')`,
      }}
    >
      {/* Overlay to keep foreground content legible over the background */}
      <div className="absolute inset-0 bg-background/60 dark:bg-background/85" />

      <title>Projects | Roddrick Martey Anum</title>
      <meta
        name="description"
        content="Explore selected projects, experiments, and digital products by Roddrick Martey Anum."
      />

      <div className="relative mx-auto max-w-5xl px-6 py-24 sm:px-10 sm:py-28 lg:px-12 xl:max-w-6xl xl:px-20">
        <header className="mb-12 flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl animate-in duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Portfolio
              </p>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Projects
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
              A selection of work, experiments, and products built with care.
            </p>
          </div>

          {projectCount > 0 && (
            <p className="shrink-0 animate-in font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none">
              {String(projectCount).padStart(2, "0")}{" "}
              {projectCount === 1 ? "Project" : "Projects"}
            </p>
          )}
        </header>

        {projectCount === 0 ? (
          <PublicEmpty
            title="No projects published yet"
            description="Published projects will appear here as the collection grows."
            icon={<FolderOpen className="h-6 w-6" />}
            fullScreen={false}
          />
        ) : (
          <div className="grid animate-in items-stretch gap-6 delay-150 duration-700 fade-in slide-in-from-bottom-6 motion-reduce:animate-none md:grid-cols-2 lg:grid-cols-3">
            {projects!.map((project, index) => (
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

export default Projects
