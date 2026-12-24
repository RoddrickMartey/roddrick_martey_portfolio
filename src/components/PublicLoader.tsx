import type { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export interface PublicLoaderProps extends HTMLAttributes<HTMLDivElement> {
  message?: string
  fullScreen?: boolean
}

function LoaderFrame() {
  return (
    <div
      aria-hidden="true"
      className="relative flex size-20 items-center justify-center border border-border bg-card/85 shadow-sm backdrop-blur-xs"
    >
      {/* Corner registration brackets */}
      <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-primary" />
      <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-primary" />
      <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-primary" />
      <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-primary" />

      {/* Inner hairline + sweeping scan bar */}
      <div className="relative flex size-9 items-center justify-center border border-border/80 bg-background">
        <span className="h-2 w-2 bg-primary motion-safe:animate-pulse motion-reduce:animate-none" />
        <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-primary/40 motion-safe:animate-spin motion-reduce:animate-none" />
      </div>
    </div>
  )
}

export function PublicLoader({
  message = "Just a moment...",
  fullScreen = true,
  className,
  ...props
}: PublicLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden px-6 py-12 text-center",
        fullScreen ? "min-h-svh" : "min-h-48",
        className
      )}
      {...props}
    >
      <div className="relative flex flex-col items-center gap-5 duration-500 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-reduce:animate-none">
        <LoaderFrame />

        <div className="space-y-2.5">
          <div className="flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
            <span>Loading</span>
          </div>

          <p className="text-sm font-medium text-foreground sm:text-base">
            {message}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto h-1 w-28 overflow-hidden border border-border/80 bg-muted"
          >
            <div className="h-full w-1/2 bg-primary motion-safe:animate-pulse motion-reduce:animate-none" />
          </div>
        </div>
      </div>
    </div>
  )
}
