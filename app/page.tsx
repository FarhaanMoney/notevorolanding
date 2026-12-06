import Image from 'next/image'
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Command, FileText, Layers3, Menu, Play, Search, Sparkles, StickyNote, Workflow } from 'lucide-react'

const companies = [
  { name: 'OpenAI', logo: 'https://thesvg.org/icons/openai/wordmark-dark.svg' },
  { name: 'NVIDIA', logo: 'https://thesvg.org/icons/nvidia/wordmark-dark.svg' },
  { name: 'Cisco', logo: 'https://thesvg.org/icons/cisco/light.svg' },
  { name: 'Shopify', logo: 'https://thesvg.org/icons/shopify/wordmark-dark.svg' },
  { name: 'Google', logo: 'https://thesvg.org/icons/google/wordmark.svg' },
  { name: 'Microsoft', logo: 'https://thesvg.org/icons/microsoft/default.svg' },
  { name: 'Adobe', logo: 'https://thesvg.org/icons/adobe/default.svg' },
  { name: 'Slack', logo: 'https://thesvg.org/icons/slack/wordmark.svg' },
  { name: 'Figma', logo: 'https://thesvg.org/icons/figma/default.svg' },
  { name: 'Notion', logo: 'https://thesvg.org/icons/notion/wordmark.svg' },
]

const capabilities = [
  { icon: StickyNote, title: 'Notes that stay in flow', copy: 'Capture a thought, shape it into a plan, and keep every detail close to the work.' },
  { icon: Layers3, title: 'Projects with momentum', copy: 'Bring tasks, files, and conversations into one calm, connected workspace.' },
  { icon: BookOpen, title: 'Learning that compounds', copy: 'Collect what matters and turn everyday discoveries into lasting knowledge.' },
  { icon: Sparkles, title: 'AI that works beside you', copy: 'Go from blank page to thoughtful first draft without breaking your focus.' },
]

const steps = [
  { number: '01', title: 'Bring it all together', copy: 'Start with the notes, ideas, and projects already on your mind.' },
  { number: '02', title: 'Make a little progress', copy: 'Use one flexible workspace to plan, learn, and move work forward.' },
  { number: '03', title: 'See the bigger picture', copy: 'Your ideas stay connected, so the next step is always within reach.' },
]

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /></span>
}

function DashboardPreview() {
  return (
    <div className="preview-shell">
      <div className="preview-windowbar" aria-hidden="true">
        <span className="window-dot red" /><span className="window-dot yellow" /><span className="window-dot green" />
        <div className="preview-search"><Search size={15} /> <span>Search anything in Notevoro...</span><kbd><Command size={11} /> K</kbd></div>
        <span className="preview-avatar">F</span>
      </div>
      <Image className="dashboard-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FlvUSnF25FiAenASWXr1p1xsRn4Pet.png" alt="Notevoro workspace dashboard with navigation, task statistics, and project insights" width={2000} height={1250} priority />
    </div>
  )
}

export default function Page() {
  return (
    <main>
      <div className="ambient-background" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Notevoro home"><BrandMark /><span>Notevoro</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#product">Product <ChevronDown size={14} /></a><a href="#solutions">Solutions <ChevronDown size={14} /></a><a href="#how-it-works">Resources <ChevronDown size={14} /></a><a href="#pricing">Pricing</a>
        </nav>
        <div className="header-actions"><a className="signin" href="#get-started">Sign in</a><a className="button button-light button-small" href="#get-started">Get Started <ArrowRight size={15} /></a><button className="mobile-menu" aria-label="Open navigation"><Menu size={22} /></button></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-content">
          <h1>Build. Learn. Create.<br /><span>All in One Workspace.</span></h1>
          <p className="hero-copy">Notes, projects, learning and AI — all in one place to<br className="desktop-break" /> help you think, build and achieve more.</p>
          <div className="hero-actions"><a className="button button-light" href="#get-started">Get Started Free <ArrowRight size={17} /></a><a className="button button-ghost" href="#product">Explore Notevoro <Play size={15} /></a></div>
        </div>
        <div className="trusted"><span className="trusted-line" /><p>Trusted by innovative teams worldwide</p><span className="trusted-line" /></div>
        <div className="company-marquee" role="img" aria-label="Company logos: OpenAI, NVIDIA, Cisco, Shopify, Google, Microsoft, Adobe, Slack, Figma, and Notion">
          <div className="company-track" aria-hidden="true">
            {[0, 1].map((set) => (
              <div className="company-set" key={set}>
                {companies.map((company) => (
                  <span className="company-brand" key={company.name}>
                    <Image className="company-logo" src={company.logo} alt="" width={150} height={32} unoptimized style={{ width: 'auto', height: 'auto' }} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="hero-preview"><DashboardPreview /></div>
      </section>

      <section className="product-section section-wrap" id="product">
        <div className="section-heading"><div><p className="kicker">ONE SPACE. MORE POSSIBLE.</p><h2>Your ideas deserve<br />room to <span>become.</span></h2></div><p className="section-intro">A beautifully connected home for the work in progress — and the ideas that haven&apos;t found their shape yet.</p></div>
        <div className="preview-caption"><span><span className="live-dot" /> Your workspace, at a glance</span><span>Everything in its right place <ArrowUpRight size={15} /></span></div>
      </section>

      <section className="capabilities-section section-wrap" id="solutions">
        <div className="section-heading compact"><div><p className="kicker">THOUGHTFULLY CONNECTED</p><h2>Less switching.<br /><span>More making.</span></h2></div><p className="section-intro">The tools you reach for, working better together. Notevoro gives your day a little more room to breathe.</p></div>
        <div className="capability-grid">{capabilities.map(({ icon: Icon, title, copy }) => <article className="capability" key={title}><span className="capability-icon"><Icon size={21} strokeWidth={1.7} /></span><h3>{title}</h3><p>{copy}</p><a href="#get-started" aria-label={`Explore ${title}`}><ArrowUpRight size={17} /></a></article>)}</div>
      </section>

      <section className="manifesto section-wrap" id="how-it-works"><div className="manifesto-top"><p className="kicker">A WORKSPACE THAT GROWS WITH YOU</p><p className="manifesto-note">Big plans start somewhere.<br />Make that somewhere Notevoro.</p></div><div className="steps">{steps.map(step => <article className="step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></article>)}</div></section>

      <section className="cta-section section-wrap" id="get-started"><div className="cta-card"><div className="cta-orbit" aria-hidden="true" /><div className="cta-copy"><p className="kicker">YOUR NEXT CHAPTER, IN ONE PLACE</p><h2>Make space for<br />what&apos;s next.</h2><p>Bring your notes, projects, and ideas together. Start building your own way of working.</p><a className="button button-light" href="mailto:hello@notevoro.com">Get started for free <ArrowRight size={17} /></a></div><div className="cta-note" aria-hidden="true"><FileText size={24} /><span>New page</span><strong>A thought worth<br />following...</strong><span className="note-sparkle"><Sparkles size={16} /></span><Check className="note-check" size={17} /></div></div></section>

      <footer className="site-footer" id="pricing"><a className="brand" href="#top"><BrandMark /><span>Notevoro</span></a><p>One workspace for everything you&apos;re becoming.</p><span className="copyright">© 2026 Notevoro</span></footer>
    </main>
  )
}
