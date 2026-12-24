import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { useState, type BaseSyntheticEvent } from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { getApiErrorMessage } from "@/lib/apiError"
import {
  publicContactSchema,
  type PublicContactFormValues,
} from "@/schema/publicContactSchema"
import { usePublicContact, useSubmitPublicContact } from "@/hooks/usePublic"
import { optimizeImage } from "@/lib/optimizeImage"
import { safeHttpUrl } from "@/lib/safeHttpUrl"
import { PublicEmpty } from "@/components/PublicEmpty"
import { PublicError } from "@/components/PublicError"
import { PublicLoader } from "@/components/PublicLoader"

const emptyValues: PublicContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
}

function Contact() {
  const {
    data: contact,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = usePublicContact()
  const { mutate: submitContact, isPending } = useSubmitPublicContact()
  const [isSubmitLocked, setIsSubmitLocked] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const form = useForm<PublicContactFormValues>({
    resolver: zodResolver(publicContactSchema),
    defaultValues: emptyValues,
  })

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(true)
      toast.add({
        type: "success",
        title: "Email copied",
        description: `${email} copied to clipboard.`,
      })
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      toast.add({
        type: "error",
        title: "Copy failed",
        description: "Could not copy email address.",
      })
    }
  }

  const onSubmit = (
    values: PublicContactFormValues,
    event?: BaseSyntheticEvent
  ) => {
    const formElement = event?.currentTarget as HTMLFormElement | undefined
    const honeypot = formElement?.elements.namedItem(
      "website"
    ) as HTMLInputElement | null

    if (isSubmitLocked || honeypot?.value || isPending) {
      if (honeypot?.value) {
        form.reset(emptyValues)
      }
      return
    }

    setIsSubmitLocked(true)
    submitContact(values, {
      onSuccess: () => {
        setIsSubmitLocked(false)
        form.reset(emptyValues)
        toast.add({
          type: "success",
          title: "Message sent",
          description: "Thanks for reaching out. I will get back to you soon.",
        })
      },
      onError: (submitError) => {
        setIsSubmitLocked(false)
        toast.add({
          type: "error",
          title: "Could not send message",
          description: getApiErrorMessage(
            submitError,
            "Please try again in a moment."
          ),
        })
      },
    })
  }

  const contactItems = [
    {
      label: "Email",
      value: contact?.email,
      icon: Mail,
      href: contact?.email ? `mailto:${contact.email}` : undefined,
      copyable: true,
    },
    {
      label: "Location",
      value: contact?.location,
      icon: MapPin,
      href: undefined,
      copyable: false,
    },
    {
      label: "Phone",
      value: contact?.phone,
      icon: Phone,
      href: contact?.phone ? `tel:${contact.phone}` : undefined,
      copyable: false,
    },
  ].filter((item): item is typeof item & { value: string } =>
    Boolean(item.value)
  )

  const socialItems = [
    { label: "LinkedIn", href: safeHttpUrl(contact?.linkedinUrl) },
    { label: "GitHub", href: safeHttpUrl(contact?.githubUrl) },
  ].filter((item): item is { label: string; href: string } =>
    Boolean(item.href)
  )

  return (
    <main className="relative min-h-screen w-full overflow-hidden px-6 py-24 sm:px-10 sm:py-28 lg:px-12 xl:px-20">
      <title>Contact | Roddrick Martey Anum</title>
      <meta
        name="description"
        content="Get in touch with Roddrick Martey Anum about a project, opportunity, or question."
      />
      {/* Background Layer: Top section header overlay with light blur and gradient fade */}
      <div
        aria-hidden="true"
        className="mask-image-[linear-gradient(to_bottom,black_60%,transparent_100%)] pointer-events-none absolute inset-x-0 -top-5 -left-10 -z-10 h-full bg-cover bg-top bg-no-repeat opacity-40"
        style={{
          backgroundImage: `url('${optimizeImage("https://res.cloudinary.com/dtehqyxpu/image/upload/v1788824576/45045ecdd11da3a63c601c120a738a25_zm0yp6.png", { width: 1920 })}')`,
        }}
      />

      <div className="mx-auto max-w-5xl xl:max-w-6xl">
        <header className="max-w-2xl animate-in border-b border-border pb-8 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Contact
            </p>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Let&apos;s make something useful.
          </h1>
          <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
            Have a project, an opportunity, or a thoughtful question? Send a
            message and I&apos;ll be in touch.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-14">
          <aside className="animate-in space-y-8 duration-700 fade-in slide-in-from-left-8 motion-reduce:animate-none">
            <div className="border border-border bg-background/85 p-6 backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  Reach me
                </p>
                <span className="font-mono text-[11px] text-muted-foreground/60">
                  {String(contactItems.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {isLoading && !contact ? (
                  <PublicLoader
                    message="Loading contact details..."
                    fullScreen={false}
                    className="min-h-0 px-0 py-0"
                  />
                ) : isError && !contact ? (
                  <PublicError
                    title="Contact details are taking a moment"
                    description="Contact details could not be loaded just now. Please try again."
                    onRetry={() => void refetch()}
                    isRetrying={isRefetching}
                    fullScreen={false}
                    className="min-h-0 px-0 py-0"
                  />
                ) : contactItems.length > 0 ? (
                  contactItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className="group flex items-start justify-between gap-3"
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            className="flex min-w-0 flex-1 items-start gap-3.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-primary transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 pt-0.5">
                              <p className="text-xs text-muted-foreground">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-sm font-medium break-all text-foreground transition-colors group-hover:text-primary">
                                {item.value}
                              </p>
                            </div>
                          </a>
                        ) : (
                          <div className="flex min-w-0 flex-1 items-start gap-3.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-primary">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 pt-0.5">
                              <p className="text-xs text-muted-foreground">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-sm font-medium wrap-break-word text-foreground">
                                {item.value}
                              </p>
                            </div>
                          </div>
                        )}

                        {item.copyable && (
                          <button
                            type="button"
                            onClick={() => void handleCopyEmail(item.value)}
                            aria-label="Copy email address"
                            title="Copy email address"
                            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-border/80 bg-background text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
                          >
                            {copiedEmail ? (
                              <Check className="h-3.5 w-3.5 text-primary" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    )
                  })
                ) : (
                  <PublicEmpty
                    title="No contact details listed"
                    description="Contact information is not available here yet."
                    fullScreen={false}
                    className="min-h-0 px-0 py-0"
                  />
                )}
              </div>

              {socialItems.length > 0 && (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                    Elsewhere
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-4">
                    {socialItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="animate-in space-y-6 border border-border bg-card/90 p-6 backdrop-blur-xs delay-150 duration-700 fade-in slide-in-from-right-8 motion-reduce:animate-none sm:p-8"
            noValidate
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
                  Direct Message
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fields marked with validation are checked before sending.
                </p>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground/60">
                01
              </span>
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="absolute left-[-9999px] h-px w-px overflow-hidden"
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                <Input
                  id="contact-name"
                  placeholder="Your name"
                  {...form.register("name")}
                />
                {form.formState.errors.name && (
                  <FieldError>{form.formState.errors.name.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  {...form.register("email")}
                />
                {form.formState.errors.email && (
                  <FieldError>{form.formState.errors.email.message}</FieldError>
                )}
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
              <Input
                id="contact-subject"
                placeholder="What would you like to talk about?"
                {...form.register("subject")}
              />
              {form.formState.errors.subject && (
                <FieldError>{form.formState.errors.subject.message}</FieldError>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="contact-message">Message</FieldLabel>
              <Textarea
                id="contact-message"
                rows={7}
                placeholder="Tell me a little about it..."
                {...form.register("message")}
              />
              {form.formState.errors.message && (
                <FieldError>{form.formState.errors.message.message}</FieldError>
              )}
            </Field>
            <Button type="submit" size="lg" disabled={isPending}>
              <Send className="mr-2 h-4 w-4" />
              {isPending ? "Sending..." : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Contact
