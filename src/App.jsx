import { useEffect, useRef, useState } from 'react'

// ============================================================================
// Quick-Edit Profile & Contact Details
// ============================================================================
const BRAND_HANDLE = 'YuriDev'
const EMAIL = 'yuri.rinkashime@gmail.com'
const DISCORD_TAG = 'yuriofficial13'
const MESSENGER_URL = 'https://m.me/rinkashime.yur1'
const FACEBOOK_URL = 'https://www.facebook.com/rinkashime.yur1'
const CURRENT_YEAR = new Date().getFullYear()

// ============================================================================
// Quick-Edit Featured Work Slot #2 (update when project goes live)
// ============================================================================
const SECOND_PROJECT_TITLE = 'Local Business Landing Page (In Progress)'
const SECOND_PROJECT_DESCRIPTION =
  'Single-page storefront for a local shop featuring services, operating hours, location link, and direct Messenger ordering.'
const SECOND_PROJECT_URL = '' // e.g. 'https://your-project.pages.dev'
const SECOND_PROJECT_TAGS = ['Static Site', 'Mobile-First', 'Messenger CTA']

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '₱500',
    subtitle: 'For students, orgs, or a clean bio link page.',
    highlighted: false,
    features: [
      'Single-page bio link or student portfolio',
      'Mobile-responsive layout',
      'Free static hosting setup',
      '1 revision included',
    ],
  },
  {
    name: 'Standard',
    price: '₱1,200',
    subtitle: 'Best fit for small businesses and local events.',
    highlighted: true,
    features: [
      'Multi-section business or event landing page',
      'Messenger & email contact buttons',
      'Basic SEO meta tags',
      '2 revisions included',
    ],
  },
  {
    name: 'Custom',
    price: '₱2,000+',
    subtitle: 'For larger static sites with extra structure.',
    highlighted: false,
    features: [
      'Multi-page static site (up to 4 pages)',
      'Custom interactive gallery or filters',
      'Free static hosting setup',
      '3 revisions included',
    ],
  },
]

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Send details & 50% down',
    description:
      'Message your text, photos, and preferred tier. Work starts once the 50% downpayment clears.',
  },
  {
    step: '02',
    title: 'Review live preview link',
    description:
      'Check the working site on your own phone via a private preview URL and request revisions.',
  },
  {
    step: '03',
    title: 'Pay remaining 50% & deploy',
    description:
      'Settle the balance after approval and your finished site goes live on free static hosting.',
  },
]

const FAQ_ITEMS = [
  {
    question: 'Do I have to pay monthly for hosting?',
    answer:
      'No — free static hosting on Cloudflare Pages, Vercel, or GitHub Pages; a custom .com domain is optional and paid directly to a registrar.',
  },
  {
    question: 'What do I need to send to get started?',
    answer:
      'Your text/details, logo or photos if any, preferred colors/references, and 50% downpayment via Maya or GCash.',
  },
  {
    question: 'Can you add logins, databases, or online checkout?',
    answer:
      'Not on static tiers — order/inquiry buttons connect directly to your Messenger, email, or a free Google Form so your site stays fast and maintenance-free.',
  },
]

function useScrollReveal() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

function CheckIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  )
}

function CopyIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="7" y="7" width="9" height="9" rx="1.5" />
      <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
    </svg>
  )
}

function MessengerIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3C6.8 3 2.5 6.9 2.5 11.7c0 2.7 1.3 5.1 3.4 6.7V21l2.9-1.6c1 .3 2.1.5 3.2.5 5.2 0 9.5-3.9 9.5-8.7S17.2 3 12 3Z" />
      <path d="m8.2 13.7 2.8-3 2 1.7 2.8-3" />
    </svg>
  )
}

function ArrowUpRightIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 14 14 6" />
      <path d="M7.5 6H14v6.5" />
    </svg>
  )
}

function ChevronDownIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
    </svg>
  )
}

function BrowserPreview({ url, children }) {
  return (
    <div
      className="mb-4 overflow-hidden rounded-lg border border-[#27272a] bg-[#09090b]"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-[#27272a] bg-[#121215] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <div className="min-w-0 flex-1 rounded border border-[#27272a] bg-[#09090b] px-2 py-0.5 font-mono text-[10px] text-zinc-500">
          <span className="block truncate">{url}</span>
        </div>
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  )
}

function App() {
  const [copiedKey, setCopiedKey] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const resetTimerRef = useRef(null)

  const [workRef, workVisible] = useScrollReveal()
  const [pricingRef, pricingVisible] = useScrollReveal()
  const [termsRef, termsVisible] = useScrollReveal()
  const [faqRef, faqVisible] = useScrollReveal()
  const [contactRef, contactVisible] = useScrollReveal()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopy = async (key, value) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = value
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopiedKey(key)
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopiedKey(null)
      }, 2000)
    } catch {
      setCopiedKey(null)
    }
  }

  const revealClass = (visible) =>
    `reveal-section transition-[opacity,transform] duration-500 ease-out ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
    }`

  const secondPreviewUrl = SECOND_PROJECT_URL
    ? SECOND_PROJECT_URL.replace(/^https?:\/\//, '')
    : 'local-shop.pages.dev'

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Sticky Minimal Navigation */}
      <header
        className={`sticky top-0 z-50 border-b transition-[border-color,background-color,backdrop-filter] duration-200 ${
          isScrolled
            ? 'border-[#27272a] bg-[#09090b]/90 backdrop-blur-md'
            : 'border-transparent bg-[#09090b]/50 backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-white transition-opacity duration-150 hover:opacity-90"
          >
            <span className="h-2 w-2 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>{BRAND_HANDLE}</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-3.5 sm:gap-6">
            <a
              href="#work"
              className="text-xs font-medium text-zinc-400 transition-colors duration-150 hover:text-white sm:text-sm"
            >
              Work
            </a>
            <a
              href="#pricing"
              className="text-xs font-medium text-zinc-400 transition-colors duration-150 hover:text-white sm:text-sm"
            >
              Pricing
            </a>
            <a
              href="#terms"
              className="text-xs font-medium text-zinc-400 transition-colors duration-150 hover:text-white sm:text-sm"
            >
              Terms
            </a>
            <a
              href="#contact"
              className="text-xs font-medium text-zinc-400 transition-colors duration-150 hover:text-white sm:text-sm"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#27272a] py-12 sm:py-20">
          <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative z-10">
            <div
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3 py-1 font-mono text-xs font-medium text-[#10b981]"
              style={{ animationDelay: '0ms' }}
            >
              <span
                className="animate-status-pulse h-1.5 w-1.5 rounded-full bg-[#10b981]"
                aria-hidden="true"
              />
              2–4 day delivery
            </div>

            <h1
              className="animate-fade-up mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.1]"
              style={{ animationDelay: '70ms' }}
            >
              Fast, mobile-ready websites for students &amp; small businesses
            </h1>

            <p
              className="animate-fade-up mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
              style={{ animationDelay: '140ms' }}
            >
              Clean, static websites built to load quickly on mobile data and look sharp on any
              screen. Fixed pricing, clear turnaround, and free static hosting setup.
            </p>

            <div
              className="animate-fade-up mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '210ms' }}
            >
              <a
                href="#pricing"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#10b981] px-5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-emerald-400 active:scale-[0.98]"
              >
                View Pricing
              </a>
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#27272a] bg-[#18181b] px-5 text-sm font-medium text-zinc-100 transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-800/80 active:scale-[0.98]"
              >
                <MessengerIcon className="h-4 w-4 text-[#10b981]" />
                <span>Message to Order</span>
              </a>
            </div>
          </div>
        </section>

        {/* Featured Work Section */}
        <section
          id="work"
          ref={workRef}
          className={`scroll-mt-20 border-b border-[#27272a] py-12 sm:py-16 ${revealClass(workVisible)}`}
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Featured Work
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Recent builds
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Project Card 1 */}
            <article className="flex flex-col justify-between rounded-xl border border-[#27272a] bg-[#18181b] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700">
              <div>
                <BrowserPreview url="yuridev.pages.dev">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                        <span className="h-2 w-12 rounded bg-zinc-700" />
                      </div>
                      <div className="flex gap-1.5">
                        <span className="h-1.5 w-6 rounded bg-zinc-800" />
                        <span className="h-1.5 w-6 rounded bg-zinc-800" />
                      </div>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2.5 w-3/4 rounded bg-zinc-700" />
                      <div className="h-2 w-1/2 rounded bg-zinc-800" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <div className="rounded border border-[#27272a] bg-[#18181b] p-2">
                        <div className="h-1.5 w-6 rounded bg-zinc-700" />
                        <div className="mt-2 h-2 w-8 rounded bg-zinc-600" />
                      </div>
                      <div className="rounded border border-[#10b981]/50 bg-[#18181b] p-2">
                        <div className="h-1.5 w-8 rounded bg-[#10b981]/70" />
                        <div className="mt-2 h-2 w-9 rounded bg-zinc-300" />
                      </div>
                      <div className="rounded border border-[#27272a] bg-[#18181b] p-2">
                        <div className="h-1.5 w-7 rounded bg-zinc-700" />
                        <div className="mt-2 h-2 w-8 rounded bg-zinc-600" />
                      </div>
                    </div>
                  </div>
                </BrowserPreview>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">
                    Freelance Portfolio &amp; Rate Card
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#10b981]/30 bg-[#10b981]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#10b981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
                    Live
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  This site — a fast single-page developer portfolio and fixed rate card optimized
                  for mobile browsers and direct Messenger inquiries.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#27272a] pt-4">
                {['Vite', 'Tailwind', 'Static Deploy'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#27272a] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            {/* Project Card 2 (Easy-to-edit slot) */}
            <article className="flex flex-col justify-between rounded-xl border border-[#27272a] bg-[#18181b] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700">
              <div>
                <BrowserPreview url={secondPreviewUrl}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="h-2 w-16 rounded bg-zinc-700" />
                      <div className="h-4 w-14 rounded bg-[#10b981]/20 border border-[#10b981]/40" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1.5 rounded border border-[#27272a] bg-[#18181b] p-2">
                        <div className="h-1.5 w-10 rounded bg-zinc-600" />
                        <div className="h-1.5 w-full rounded bg-zinc-800" />
                        <div className="h-1.5 w-2/3 rounded bg-zinc-800" />
                      </div>
                      <div className="space-y-1.5 rounded border border-[#27272a] bg-[#18181b] p-2">
                        <div className="h-1.5 w-12 rounded bg-zinc-600" />
                        <div className="h-1.5 w-full rounded bg-zinc-800" />
                        <div className="h-1.5 w-3/4 rounded bg-zinc-800" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded border border-[#27272a] bg-[#18181b] px-2.5 py-1.5">
                      <span className="h-1.5 w-20 rounded bg-zinc-700" />
                      <span className="h-2.5 w-12 rounded bg-[#10b981]" />
                    </div>
                  </div>
                </BrowserPreview>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">{SECOND_PROJECT_TITLE}</h3>
                  {SECOND_PROJECT_URL ? (
                    <a
                      href={SECOND_PROJECT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#10b981]/30 bg-[#10b981]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#10b981] transition-colors duration-150 hover:bg-[#10b981]/20"
                    >
                      <span>Live</span>
                      <ArrowUpRightIcon className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="inline-flex shrink-0 items-center rounded-md border border-[#27272a] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-400">
                      In Progress
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {SECOND_PROJECT_DESCRIPTION}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#27272a] pt-4">
                {SECOND_PROJECT_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#27272a] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          ref={pricingRef}
          className={`scroll-mt-20 border-b border-[#27272a] py-12 sm:py-16 ${revealClass(pricingVisible)}`}
        >
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Rate Card</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Simple, fixed pricing
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              No hidden monthly maintenance fees. Pick a tier and send your content to begin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-xl border bg-[#18181b] p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  tier.highlighted
                    ? 'border-[#10b981]/70 hover:border-[#10b981]'
                    : 'border-[#27272a] hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">{tier.name}</h3>
                    {tier.highlighted && (
                      <span className="rounded-md border border-[#10b981]/30 bg-[#10b981]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#10b981]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white">
                    {tier.price}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{tier.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#27272a] pt-4 text-sm text-zinc-300">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 inline-flex h-10 w-full items-center justify-center rounded-lg px-4 text-sm font-medium transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
                    tier.highlighted
                      ? 'bg-[#10b981] font-semibold text-zinc-950 hover:bg-emerald-400'
                      : 'border border-[#27272a] bg-[#09090b] text-zinc-100 hover:border-zinc-600 hover:bg-zinc-900'
                  }`}
                >
                  Order {tier.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Workflow & Terms Section */}
        <section
          id="terms"
          ref={termsRef}
          className={`scroll-mt-20 border-b border-[#27272a] py-12 sm:py-16 ${revealClass(termsVisible)}`}
        >
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Workflow &amp; Terms
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              How orders work
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-[#27272a] bg-[#18181b] p-5 transition-colors duration-200 hover:border-zinc-700"
              >
                <span className="font-mono text-xs font-semibold text-[#10b981]">{item.step}</span>
                <h3 className="mt-2 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-xl border border-[#27272a] bg-[#18181b] p-5 transition-colors duration-200 hover:border-zinc-700">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-400">
              Terms &amp; Scope
            </h3>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-medium text-white">Payment</dt>
                <dd className="mt-1 leading-relaxed text-zinc-400">
                  50% upfront to start, 50% after preview approval via{' '}
                  <span className="font-mono text-zinc-200">Maya</span> or{' '}
                  <span className="font-mono text-zinc-200">GCash</span>.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-white">Static sites only</dt>
                <dd className="mt-1 leading-relaxed text-zinc-400">
                  Front-end static pages only — no user logins, databases, or custom backend
                  systems.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-white">Free hosting</dt>
                <dd className="mt-1 leading-relaxed text-zinc-400">
                  Deployed free on{' '}
                  <span className="font-mono text-zinc-200">Cloudflare Pages</span>,{' '}
                  <span className="font-mono text-zinc-200">Vercel</span>, or{' '}
                  <span className="font-mono text-zinc-200">GitHub Pages</span>.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Compact FAQ Section */}
        <section
          id="faq"
          ref={faqRef}
          className={`scroll-mt-20 border-b border-[#27272a] py-12 sm:py-16 ${revealClass(faqVisible)}`}
        >
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">FAQ</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Common questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-[#27272a] bg-[#18181b] transition-colors duration-200 hover:border-zinc-700 open:border-zinc-600"
              >
                <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-white select-none">
                  <span>{item.question}</span>
                  <ChevronDownIcon className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#10b981]" />
                </summary>
                <p className="border-t border-[#27272a] px-5 py-3.5 text-sm leading-relaxed text-zinc-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Compact Contact Footer */}
        <footer
          id="contact"
          ref={contactRef}
          className={`scroll-mt-20 pt-12 sm:pt-16 ${revealClass(contactVisible)}`}
        >
          <div className="rounded-xl border border-[#27272a] bg-[#18181b] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Contact</p>
                <h2 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                  Ready to start a site?
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Send your details on Messenger or copy my contact info below.
                </p>
              </div>

              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#10b981] px-5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-emerald-400 active:scale-[0.98]"
              >
                <MessengerIcon className="h-4 w-4" />
                <span>Message on Messenger</span>
              </a>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#27272a] pt-5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handleCopy('email', EMAIL)}
                className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#09090b] px-3.5 py-2.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-600 active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Email
                  </span>
                  <span className="block truncate font-mono text-xs text-zinc-200 sm:text-sm">
                    {EMAIL}
                  </span>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] font-medium ${
                    copiedKey === 'email'
                      ? 'bg-[#10b981]/15 text-[#10b981]'
                      : 'bg-[#18181b] text-zinc-400'
                  }`}
                >
                  {copiedKey === 'email' ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy('discord', DISCORD_TAG)}
                className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#09090b] px-3.5 py-2.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-600 active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Discord
                  </span>
                  <span className="block truncate font-mono text-xs text-zinc-200 sm:text-sm">
                    {DISCORD_TAG}
                  </span>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] font-medium ${
                    copiedKey === 'discord'
                      ? 'bg-[#10b981]/15 text-[#10b981]'
                      : 'bg-[#18181b] text-zinc-400'
                  }`}
                >
                  {copiedKey === 'discord' ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#09090b] px-3.5 py-2.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-600 active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Facebook
                  </span>
                  <span className="block truncate font-mono text-xs text-zinc-200 sm:text-sm">
                    rinkashime.yur1
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#18181b] px-2 py-1 font-mono text-[11px] font-medium text-zinc-400">
                  <span>Open</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
            <p className="font-mono">
              © {CURRENT_YEAR} {BRAND_HANDLE}
            </p>
            <p>Static web development · Fixed rates</p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
