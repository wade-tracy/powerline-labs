<script setup lang="ts">
const title = 'Powerline Labs | Production web and mobile apps, built by one senior engineer'
const description =
  'I build, maintain and extend production web and mobile apps, and I use AI coding agents to ship them faster without giving up control or quality. Fixed-price projects, and you work directly with the person building it.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: 'https://powerlinelabs.com',
  twitterTitle: title,
  twitterDescription: description,
})

// Without JavaScript the scroll effect can't run, so show every illustration fully colored.
useHead({
  noscript: [{ innerHTML: '<style>.scroll-fill{--fill:100% !important}</style>' }],
})

// ── Navigation ───────────────────────────────────────────────────────────────
const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
]

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)

async function openMenu() {
  menuOpen.value = true
  await nextTick()
  closeButton.value?.focus()
}

async function closeMenu() {
  menuOpen.value = false
  await nextTick()
  menuButton.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) closeMenu()
}

// The open menu covers the page, so stop the page behind it from scrolling.
watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})

// ── Content ──────────────────────────────────────────────────────────────────
const workSplit = [
  { task: 'Scope, architecture and trade-offs', owner: 'Me', mine: true },
  { task: 'Writing the code, in volume', owner: 'AI agents', mine: false },
  { task: 'Tests and quality gates', owner: 'Agents, to my standard', mine: false },
  { task: 'Review of every change', owner: 'Me', mine: true },
  { task: 'What ships to production', owner: 'Me', mine: true },
]

const buildServices = [
  {
    title: 'Build',
    body: 'New software, from first conversation to launch, for the web, iOS and Android.',
    points: [
      'MVPs you can put in front of customers',
      'Internal tools that replace spreadsheets',
      'Integrations between the systems you already use',
      'Web, iOS and Android apps',
    ],
    note: 'Vue and Nuxt, React and Next.js, Capacitor, Expo and React Native, Supabase, Firebase',
  },
  {
    title: 'Upgrade and rescue',
    body: 'For an app that already exists and needs to be brought up to date, finished, or made dependable.',
    points: [
      'Framework migrations: Vue 2 to Vue 3, Cordova to Capacitor',
      'Finishing an app that stalled part-way',
      'Hardening an app before real users depend on it',
      'Ongoing maintenance',
    ],
    note: 'Includes apps started with AI app builders or by a previous developer',
  },
]

const agentPackages = [
  {
    label: 'Workshop',
    title: 'Hands-on workshop',
    body: 'Your team works through agent-driven development on your own codebase, with me in the room.',
  },
  {
    label: '1 to 2 weeks',
    title: 'Setup engagement',
    body: 'I set up the context files, conventions, skills and review pipeline in your repositories, then hand them over.',
  },
  {
    label: 'Monthly',
    title: 'Ongoing support',
    body: 'A monthly retainer to keep the setup current as your codebase, your team and the tools change.',
  },
]

const platformServices = [
  {
    title: 'MCP servers',
    body: 'Let AI assistants such as Claude and ChatGPT use your product securely, on behalf of your own customers.',
    points: ['OAuth sign-in', "Each user's own permissions, enforced", 'Safe handling of user-written content'],
  },
  {
    title: 'Hosting and support',
    body: 'After launch I can stay on as a monthly retainer, so the person who built your app is the one keeping it running.',
    points: [
      'Hosting set up in accounts you own',
      'Uptime monitoring',
      'Regular updates and maintenance',
      'Priority bug fixes',
    ],
  },
]

const work = [
  {
    kind: 'app' as const,
    label: 'Web, iOS, Android',
    title: 'Equipment-tracking SaaS',
    points: [
      'Lead maintainer since 2023',
      'Migrated the apps from Cordova to Capacitor and from Vue 2 to Vue 3',
      'Major contributor to a ground-up version 2 on Nuxt, Supabase and PowerSync, delivered through an agent-driven spec, plan, implement workflow',
    ],
  },
  {
    kind: 'chat' as const,
    label: 'Web, MCP, API',
    title: 'Field-service CRM SaaS',
    points: [
      "Built an MCP server with around 100 tools, OAuth sign-in, and the signed-in user's own permissions",
      'Built jobs and scheduling, customer texting, a public REST API and a Jobber integration',
    ],
  },
  {
    kind: 'pipeline' as const,
    label: 'Developer tooling',
    title: 'Autonomous build pipeline',
    points: [
      'Takes Linear issues and runs a fresh Claude Code agent for each one',
      'Test-driven development, quality gates, review and fix passes, then a draft pull request',
      'Pauses for a human on any real decision',
      'Runs on a dedicated VM provisioned with Terraform',
    ],
  },
]

// Each step's phone is a little more built than the last: wireframe at Discovery, full color at Launch.
const steps = [
  { title: 'Discovery', body: "We talk through what you need, who will use it and what's in the way.", built: 0 },
  {
    title: 'Fixed scope and price',
    body: 'I write up exactly what will be built and what it costs. You know the number before any work starts.',
    built: 35,
  },
  {
    title: 'Build, with weekly demos',
    body: 'AI agents write code in volume. I review every change and hold it to tests. You see working software each week.',
    built: 70,
  },
  {
    title: 'Launch and handoff',
    body: 'I launch it and hand over documentation your next developer can follow. Ongoing support is optional.',
    built: 100,
  },
]

const commitments = [
  { title: 'Fixed-price projects', body: 'The scope and the price are agreed in writing first.' },
  { title: 'You own everything', body: 'Every account and every line of code is yours, from day one.' },
  { title: 'Clean handoff', body: "You're never locked in to me. The handoff docs make sure of it." },
]

// ── Contact form ─────────────────────────────────────────────────────────────
interface ContactForm {
  name: string
  email: string
  company: string
  message: string
}

const form = reactive<ContactForm>({ name: '', email: '', company: '', message: '' })
const formStatus = ref<'idle' | 'submitting' | 'success' | 'error'>('idle')
const formError = ref('')

// Spam protection: `website` is a honeypot that real visitors never see, and `startedAt`
// lets the server reject forms submitted faster than a person could fill them in.
const honeypot = ref('')
const formStartedAt = ref<number>()
onMounted(() => {
  formStartedAt.value = Date.now()
})

async function submitForm() {
  formStatus.value = 'submitting'
  formError.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form, website: honeypot.value, startedAt: formStartedAt.value },
    })
    formStatus.value = 'success'
    form.name = ''
    form.email = ''
    form.company = ''
    form.message = ''
    formStartedAt.value = Date.now()
  } catch {
    formStatus.value = 'error'
    formError.value = 'Your message did not send. Please try again, or email me directly.'
  }
}
</script>

<template>
  <div class="bg-slate-100 text-slate-900">
    <!-- ── Header ──────────────────────────────────────────────────────────── -->
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-3">
        <a href="#top" class="flex min-h-11 items-center gap-2.5">
          <InsulatorLogo :size="24" class="text-accent" />
          <span class="font-serif text-[20px] font-semibold">Powerline Labs</span>
        </a>
        <nav aria-label="Main" class="flex flex-wrap items-center gap-x-7 gap-y-1 text-[14px] font-medium">
          <a v-for="link in navLinks" :key="link.href" :href="link.href" class="hidden py-3 hover:text-slate-700 tab:inline">
            {{ link.label }}
          </a>
          <a
            href="#contact"
            class="hidden min-h-11 items-center rounded-md bg-slate-800 px-4 font-semibold text-slate-50 tab:inline-flex"
          >Tell me about your project</a>
          <button
            ref="menuButton"
            type="button"
            aria-label="Open menu"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            class="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white tab:hidden"
            @click="openMenu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
              <path d="M3 5.5h14M3 10h14M3 14.5h14" />
            </svg>
          </button>
        </nav>
      </div>
    </header>

    <!-- ── Phone menu ──────────────────────────────────────────────────────── -->
    <div
      v-if="menuOpen"
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      class="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white tab:hidden"
    >
      <div class="flex items-center justify-between border-b border-slate-200 px-6 py-3">
        <a href="#top" class="flex min-h-11 items-center gap-2.5" @click="closeMenu">
          <InsulatorLogo :size="24" class="text-accent" />
          <span class="font-serif text-[20px] font-semibold">Powerline Labs</span>
        </a>
        <button
          ref="closeButton"
          type="button"
          aria-label="Close menu"
          class="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white"
          @click="closeMenu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" />
          </svg>
        </button>
      </div>
      <nav aria-label="Main" class="flex flex-col px-6 pt-2">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="flex min-h-16 items-center justify-between border-b border-slate-200 font-serif text-[26px] font-semibold"
          @click="closeMenu"
        >
          {{ link.label }}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#475569" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7.5 4.5L13 10l-5.5 5.5" />
          </svg>
        </a>
      </nav>
      <div class="flex flex-col gap-3 px-6 pb-8 pt-7">
        <a href="#contact" class="btn btn-primary min-h-[52px] text-[16px]" @click="closeMenu">Tell me about your project</a>
        <p class="text-center text-[14px] text-slate-600">I reply within one business day.</p>
      </div>
      <div class="mt-auto border-t border-slate-200 px-6 pb-7 pt-5 text-[14px] text-slate-600">
        Prefer email?
        <a href="mailto:support@powerlinelabs.com" class="font-semibold text-slate-900 underline">support@powerlinelabs.com</a>
      </div>
    </div>

    <main id="top">
      <!-- ── Hero ──────────────────────────────────────────────────────────── -->
      <section class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-10 gap-y-12 px-6 pb-20 pt-14 tab:pt-22">
        <div class="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
          <p class="eyebrow">One-person software studio</p>
          <h1 class="text-balance font-serif text-[34px] font-semibold leading-[1.08] tracking-[-0.01em] tab:text-[50px]">
            Production web and mobile apps, built by the person you talk to.
          </h1>
          <p class="max-w-[560px] text-[19px] leading-[1.6] text-slate-700">
            I build, maintain and extend production web and mobile apps, and I use AI coding agents to ship them faster without giving up control or quality.
          </p>
          <div class="mt-2 flex flex-wrap gap-3">
            <a href="#contact" class="btn btn-primary">Tell me about your project</a>
            <a href="#work" class="btn btn-secondary">See recent work</a>
          </div>
          <p class="text-[14px] text-slate-600">I reply within one business day.</p>
        </div>
        <div class="min-w-0 max-w-full flex-[0_1_640px]">
          <DeviceGroup />
        </div>
      </section>

      <!-- ── How the work is split ─────────────────────────────────────────── -->
      <section aria-labelledby="split-h" class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-16 gap-y-10 px-6 pb-14 tab:pb-22">
        <div class="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
          <p class="eyebrow">How I use AI</p>
          <h2 id="split-h" class="font-serif text-[28px] font-semibold leading-[1.15] tab:text-[36px]">
            Agents do the volume. I own the decisions.
          </h2>
          <p class="text-[17px] leading-[1.6] text-slate-700">
            AI coding agents write most of the code on my projects. The scope, the architecture, the test standards and the review of every change stay with me. That is how the work ships faster without the quality slipping.
          </p>
        </div>
        <div class="card flex min-w-0 flex-[1_1_380px] flex-col gap-4 p-6">
          <h3 class="font-serif text-[20px] font-semibold">How the work is split</h3>
          <ul class="flex flex-col text-[14px]">
            <li
              v-for="row in workSplit"
              :key="row.task"
              class="flex items-center justify-between gap-4 border-t border-slate-200 py-3"
            >
              <span>{{ row.task }}</span>
              <span
                class="shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
                :class="row.mine ? 'bg-accent-tint text-accent-ink' : 'bg-slate-100 text-slate-700'"
              >{{ row.owner }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- ── Who I work with ───────────────────────────────────────────────── -->
      <section aria-labelledby="who-h" class="border-y border-slate-200 bg-white">
        <div class="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-18">
          <h2 id="who-h" class="font-serif text-[32px] font-semibold leading-[1.2]">Who I work with</h2>
          <div class="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-10">
            <div class="flex flex-col gap-2.5">
              <svg class="text-accent-ink" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M8 14h8" />
              </svg>
              <h3 class="text-[17px] font-semibold">You need something built</h3>
              <p class="text-[15px] text-slate-600">
                A small or mid-size business that needs an internal tool, an MVP, an integration, or a customer-facing web or mobile app.
              </p>
            </div>
            <div class="flex flex-col gap-2.5">
              <svg class="text-accent-ink" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
              </svg>
              <h3 class="text-[17px] font-semibold">You have an app that needs work</h3>
              <p class="text-[15px] text-slate-600">
                It needs upgrading, fixing or extending. That includes apps half-built with an AI app builder or left unfinished by a previous freelancer.
              </p>
            </div>
            <div class="flex flex-col gap-2.5">
              <svg class="text-accent-ink" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
              </svg>
              <h3 class="text-[17px] font-semibold">Your team isn't getting much from AI tools</h3>
              <p class="text-[15px] text-slate-600">
                A dev team that has bought Claude Code or Cursor licenses and wants them to change how work actually gets done.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ── Services ──────────────────────────────────────────────────────── -->
      <section id="services" aria-labelledby="services-h" class="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-14 tab:py-22">
        <div class="flex max-w-[640px] flex-col gap-3">
          <p class="eyebrow">Services</p>
          <h2 id="services-h" class="font-serif text-[28px] font-semibold leading-[1.15] tab:text-[36px]">What I do</h2>
        </div>

        <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          <article v-for="service in buildServices" :key="service.title" class="card flex flex-col gap-3.5 p-7">
            <h3 class="font-serif text-[24px] font-semibold">{{ service.title }}</h3>
            <p class="text-[15px] text-slate-600">{{ service.body }}</p>
            <ul class="flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] text-slate-700">
              <li v-for="point in service.points" :key="point">{{ point }}</li>
            </ul>
            <p class="mt-auto border-t border-slate-200 pt-3.5 text-[13px] text-slate-600">{{ service.note }}</p>
          </article>
        </div>

        <article class="card flex flex-col gap-5 p-7">
          <div class="flex max-w-[720px] flex-col gap-2.5">
            <h3 class="font-serif text-[24px] font-semibold">AI agent workflows for dev teams</h3>
            <p class="text-[15px] text-slate-600">
              I set your team up to get real output from coding agents: Claude Code setup, project context files and conventions, custom skills, review pipelines, and training for the people who will use them.
            </p>
          </div>
          <div class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            <div
              v-for="pkg in agentPackages"
              :key="pkg.title"
              class="flex flex-col gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-5"
            >
              <p class="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-ink">{{ pkg.label }}</p>
              <h4 class="text-[16px] font-semibold">{{ pkg.title }}</h4>
              <p class="text-[14px] text-slate-600">{{ pkg.body }}</p>
            </div>
          </div>
        </article>

        <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          <article v-for="service in platformServices" :key="service.title" class="card flex flex-col gap-3.5 p-7">
            <h3 class="font-serif text-[24px] font-semibold">{{ service.title }}</h3>
            <p class="text-[15px] text-slate-600">{{ service.body }}</p>
            <ul class="flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] text-slate-700">
              <li v-for="point in service.points" :key="point">{{ point }}</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- ── Recent work ───────────────────────────────────────────────────── -->
      <section id="work" aria-labelledby="work-h" class="border-y border-slate-200 bg-white">
        <div class="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-14 tab:py-22">
          <div class="flex max-w-[640px] flex-col gap-3">
            <p class="eyebrow">Recent work</p>
            <h2 id="work-h" class="font-serif text-[28px] font-semibold leading-[1.15] tab:text-[36px]">
              Software that's in production
            </h2>
            <p class="text-[16px] text-slate-600">Client names are withheld. I'm glad to go into detail on a call.</p>
          </div>
          <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            <article
              v-for="project in work"
              :key="project.title"
              class="flex flex-col gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-7"
            >
              <div class="flex justify-center pb-1.5">
                <MockDevice :kind="project.kind" />
              </div>
              <p class="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600">{{ project.label }}</p>
              <h3 class="font-serif text-[22px] font-semibold leading-[1.25]">{{ project.title }}</h3>
              <ul class="flex list-disc flex-col gap-2 pl-[18px] text-[15px] text-slate-700">
                <li v-for="point in project.points" :key="point">{{ point }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- ── Process ───────────────────────────────────────────────────────── -->
      <section id="process" aria-labelledby="process-h" class="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-14 tab:py-22">
        <div class="flex max-w-[640px] flex-col gap-3">
          <p class="eyebrow">Process</p>
          <h2 id="process-h" class="font-serif text-[28px] font-semibold leading-[1.15] tab:text-[36px]">
            Four steps, one fixed price
          </h2>
        </div>
        <ol class="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-6">
          <li
            v-for="(step, index) in steps"
            :key="step.title"
            class="flex flex-row gap-4 border-t-2 border-slate-800 pt-5 tab:flex-col tab:gap-2.5"
          >
            <div class="pb-3 pt-2">
              <MockDevice kind="phone" :max="step.built" />
            </div>
            <div class="flex min-w-0 flex-col gap-2.5">
              <span class="font-serif text-[20px] font-semibold text-accent-ink">{{ index + 1 }}</span>
              <h3 class="text-[17px] font-semibold">{{ step.title }}</h3>
              <p class="text-[15px] text-slate-600">{{ step.body }}</p>
            </div>
          </li>
        </ol>
        <div class="card grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-7 p-7">
          <div v-for="item in commitments" :key="item.title" class="flex flex-col gap-1.5">
            <h3 class="text-[16px] font-semibold">{{ item.title }}</h3>
            <p class="text-[14px] text-slate-600">{{ item.body }}</p>
          </div>
        </div>
      </section>

      <!-- ── About ─────────────────────────────────────────────────────────── -->
      <section id="about" aria-labelledby="about-h" class="border-y border-slate-200 bg-white">
        <div class="mx-auto flex max-w-[1200px] flex-wrap items-start gap-x-16 gap-y-12 px-6 py-14 tab:py-22">
          <img
            src="/images/wade-tracy.jpg"
            alt="Wade Tracy"
            width="540"
            height="666"
            loading="lazy"
            class="aspect-[1084/1336] w-[270px] max-w-full flex-[0_1_270px] rounded-xl object-cover"
          >
          <div class="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <p class="eyebrow">About</p>
            <h2 id="about-h" class="font-serif text-[28px] font-semibold leading-[1.15] tab:text-[36px]">I'm Wade Tracy.</h2>
            <p class="text-[17px] leading-[1.65] text-slate-700">
              I've worked in software for nearly 20 years. I started with Blackberry Java apps, moved to .NET, BizTalk and SSIS, jumped ship to DevOps and finally to full-stack development building web and mobile apps. I've learned to save money by leveraging AI where it makes sense and I pass the savings on to my clients.
            </p>
            <p class="text-[17px] leading-[1.65] text-slate-700">
              There are no account managers and no handoffs between teams. When you email or call, you reach the person who is building your software.
            </p>
            <blockquote class="mt-2 font-serif text-[26px] font-semibold leading-[1.3] text-slate-900">
              &ldquo;I believe in power through simplicity.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <!-- ── Contact ───────────────────────────────────────────────────────── -->
      <section id="contact" aria-labelledby="contact-h" class="on-dark bg-slate-900 text-slate-100">
        <div class="mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-12 px-6 py-14 tab:py-22">
          <div class="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <p class="eyebrow text-accent-on-dark">Contact</p>
            <h2 id="contact-h" class="font-serif text-[30px] font-semibold leading-[1.12] tab:text-[40px]">
              Tell me about your project
            </h2>
            <p class="text-[17px] leading-[1.6] text-slate-300">
              A few sentences is enough: what you're building or fixing, your timeline, and anything that's in the way. I reply within one business day.
            </p>
            <p class="mt-2 text-[15px] text-slate-300">
              Prefer email?
              <a href="mailto:support@powerlinelabs.com" class="font-semibold text-slate-50 underline">support@powerlinelabs.com</a>
            </p>
          </div>

          <div
            v-if="formStatus === 'success'"
            role="status"
            class="flex min-w-0 flex-[1_1_440px] flex-col gap-3 rounded-xl bg-white p-7 text-slate-900"
          >
            <h3 class="font-serif text-[24px] font-semibold">Message sent</h3>
            <p class="text-[15px] text-slate-600">Thanks for getting in touch. I'll reply within one business day.</p>
            <button type="button" class="btn btn-secondary mt-2 self-start" @click="formStatus = 'idle'">
              Send another message
            </button>
          </div>

          <form
            v-else
            class="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px] rounded-xl bg-white p-7 text-slate-900"
            @submit.prevent="submitForm"
          >
            <!-- Honeypot: kept off-screen (not display:none, which some bots skip) and out of the tab order. -->
            <div aria-hidden="true" class="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label for="c-website">Website</label>
              <input id="c-website" v-model="honeypot" name="website" type="text" tabindex="-1" autocomplete="off">
            </div>
            <div class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[18px]">
              <div class="flex flex-col gap-1.5">
                <label for="c-name" class="text-[14px] font-medium">Name</label>
                <input
                  id="c-name"
                  v-model="form.name"
                  name="name"
                  type="text"
                  required
                  autocomplete="name"
                  class="min-h-11 rounded-md border border-slate-500 bg-white px-3 py-2 text-[15px]"
                >
              </div>
              <div class="flex flex-col gap-1.5">
                <label for="c-email" class="text-[14px] font-medium">Email</label>
                <input
                  id="c-email"
                  v-model="form.email"
                  name="email"
                  type="email"
                  required
                  autocomplete="email"
                  class="min-h-11 rounded-md border border-slate-500 bg-white px-3 py-2 text-[15px]"
                >
              </div>
            </div>
            <div class="flex flex-col gap-1.5">
              <label for="c-company" class="text-[14px] font-medium">
                Company <span class="font-normal text-slate-600">(optional)</span>
              </label>
              <input
                id="c-company"
                v-model="form.company"
                name="company"
                type="text"
                autocomplete="organization"
                class="min-h-11 rounded-md border border-slate-500 bg-white px-3 py-2 text-[15px]"
              >
            </div>
            <div class="flex flex-col gap-1.5">
              <label for="c-message" class="text-[14px] font-medium">What do you need?</label>
              <textarea
                id="c-message"
                v-model="form.message"
                name="message"
                required
                rows="6"
                class="resize-y rounded-md border border-slate-500 bg-white px-3 py-2.5 text-[15px]"
              />
            </div>
            <p v-if="formStatus === 'error'" role="alert" class="rounded-md border border-[#F5C1BC] bg-[#FCE4E2] px-3 py-2.5 text-[14px] text-[#B91C1C]">
              {{ formError }}
            </p>
            <button type="submit" class="btn btn-primary disabled:opacity-70" :disabled="formStatus === 'submitting'">
              {{ formStatus === 'submitting' ? 'Sending…' : 'Send message' }}
            </button>
            <p class="text-[13px] text-slate-600">Your message goes straight to me. I reply within one business day.</p>
          </form>
        </div>
      </section>
    </main>

    <!-- ── Footer ──────────────────────────────────────────────────────────── -->
    <footer class="on-dark bg-slate-950 text-slate-300">
      <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-8 text-[14px]">
        <span class="font-serif text-[17px] font-semibold text-slate-50">Powerline Labs</span>
        <nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-1">
          <a v-for="link in navLinks" :key="link.href" :href="link.href" class="py-3 hover:text-slate-50">{{ link.label }}</a>
          <a href="#contact" class="py-3 hover:text-slate-50">Contact</a>
        </nav>
        <span>© {{ new Date().getFullYear() }} Powerline Labs</span>
      </div>
    </footer>
  </div>
</template>
