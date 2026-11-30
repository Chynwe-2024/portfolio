import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/content'

interface ContactFormValues {
  name: string
  email: string
  message: string
}

const inputClasses =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-paper placeholder:text-paper/40 transition-colors hover:border-white/30 focus:border-accent focus:outline-none aria-[invalid=true]:border-red-400'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')
  const [copied, setCopied] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ mode: 'onTouched' })

  // No backend: compose the message in the visitor's email client.
  const onSubmit = (values: ContactFormValues) => {
    const subject = `Portfolio enquiry from ${values.name}`
    const body = `${values.message}\n\n— ${values.name} (${values.email})`
    window.location.assign(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    setStatus('sent')
    reset()
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.assign(`mailto:${profile.email}`)
    }
  }

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="bg-night py-20 text-paper outline-none lg:py-32"
    >
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeading
            id="contact-title"
            tone="light"
            eyebrow="Contact"
            title={<>Have a project in mind? <em className="text-accent">Let’s talk.</em></>}
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/70">
            I’m always happy to chat about new roles, collaborations or product ideas. Send a message and I’ll get back
            to you as soon as I can.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 break-all font-display text-2xl text-paper transition-colors hover:text-accent sm:text-3xl"
            >
              {profile.email}
              <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-paper/80 transition-colors hover:border-white/40 hover:text-paper"
            >
              {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
              <span className="sr-only">email address</span>
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>

          <SocialLinks tone="light" className="mt-10" />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-3xl border border-white/10 bg-night-soft p-6 sm:p-9"
            aria-describedby="form-note"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputClasses}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  {...register('name', { required: 'Please enter your name.' })}
                />
                {errors.name && (
                  <p id="name-error" className="mt-2 text-sm text-red-300">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClasses}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  {...register('email', {
                    required: 'Please enter your email.',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' },
                  })}
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-red-300">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me a little about your project or role…"
                className={`${inputClasses} resize-y`}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
                {...register('message', {
                  required: 'Please add a short message.',
                  minLength: { value: 10, message: 'Your message should be at least 10 characters.' },
                })}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-sm text-red-300">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="form-note" className="text-xs text-paper/50" aria-live="polite">
                {status === 'sent'
                  ? 'Your email app should now be open with your message ready to send.'
                  : 'Submitting opens your email app with the message pre-filled.'}
              </p>
              <Button type="submit" variant="light" disabled={isSubmitting} className="shrink-0">
                Send message
                <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
