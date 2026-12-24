import { useNavigate } from "react-router-dom"
import {
  Card,
  CardHeader,
  CardAction,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/types/project"
import { useAdminStore } from "@/store/adminStore"
import { ImageOff, ExternalLink, Pencil } from "lucide-react"
import { GithubLogoIcon } from "@phosphor-icons/react"
import { optimizeImage } from "@/lib/optimizeImage"
import { safeHttpUrl } from "@/lib/safeHttpUrl"

type Props = {
  project: Partial<Project>
}

const iconActionLinkClasses =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center border border-input bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

function ProjectItem({ project }: Props) {
  const { isLoggedIn } = useAdminStore()
  const navigate = useNavigate()
  const liveUrl = safeHttpUrl(project.liveUrl)
  const githubUrl = safeHttpUrl(project.githubUrl)
  const imageUrl = safeHttpUrl(project.imageUrl)

  return (
    <Card className="mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden pt-0">
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {imageUrl ? (
          <img
            src={optimizeImage(imageUrl, { width: 640 })}
            alt={`${project.title} preview`}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff
              className="h-8 w-8 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        )}
        {!project.published && (
          <Badge
            variant="secondary"
            className="absolute top-2 left-2 px-1.5 py-0.5 text-[11px]"
          >
            Draft
          </Badge>
        )}
      </div>

      <CardHeader className="gap-1.5">
        <CardAction>
          {project.featured && (
            <Badge className="px-1.5 py-0.5 text-[11px]">Featured</Badge>
          )}
        </CardAction>
        <CardTitle className="line-clamp-2 text-base">{project.title}</CardTitle>
        <CardDescription className="line-clamp-3 text-xs leading-relaxed">
          {project.summary}
        </CardDescription>
      </CardHeader>

      {project.techStack && project.techStack.length > 0 && (
        <CardContent className="flex flex-wrap gap-1.5 pt-0">
          {project.techStack.slice(0, 4).map(({ tech }) => (
            <Badge
              key={tech.id}
              variant="outline"
              className="px-1.5 py-0.5 text-[11px] font-normal"
            >
              {tech.name}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <Badge
              variant="outline"
              className="px-1.5 py-0.5 text-[11px] font-normal"
            >
              +{project.techStack.length - 4}
            </Badge>
          )}
        </CardContent>
      )}

      <CardFooter className="mt-auto flex flex-col gap-2 pt-3">
        <div className="flex w-full items-center gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/projects/${project.slug}`)}
          >
            View Project
          </Button>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open live site"
              className={iconActionLinkClasses}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub repo"
              className={iconActionLinkClasses}
            >
              <GithubLogoIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {isLoggedIn && (
          <Button
            size="sm"
            onClick={() => navigate(`/007/admin/projects/edit/${project.slug}`)}
            variant="secondary"
            className="w-full"
          >
            <Pencil className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Edit Project
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

export default ProjectItem
