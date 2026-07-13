import { ArrowDown, Lock, FileText, AlertTriangle, ExternalLink, Youtube, Linkedin, MessageCircle } from 'lucide-react';

const WHO_FOR = [
  {
    n: '01',
    title: 'New joiner',
    body: 'Training starts soon and the joining instructions raise more questions than they answer.',
  },
  {
    n: '02',
    title: 'Mid-training',
    body: 'Already in it, unsure what’s actually being evaluated.',
  },
  {
    n: '03',
    title: 'Confused on certifications',
    body: 'Too many platforms, no idea which ones matter.',
  },
  {
    n: '04',
    title: 'Final-year student',
    body: 'Wants to walk in already knowing the structure.',
  },
];

const CONTENTS = [
  {
    n: '01',
    title: 'Training structure',
    body: 'Modules, timeline, what each phase covers.',
  },
  {
    n: '02',
    title: 'Evaluation criteria',
    body: 'What’s actually scored, what’s just noise.',
  },
  {
    n: '03',
    title: 'Certification resource pack',
    body: 'Free platforms mapped by domain (PDF, yours to keep).',
  },
  {
    n: '04',
    title: 'Common mistakes',
    body: 'Where most freshers lose marks or momentum.',
  },
  {
    n: '05',
    title: 'Live Q&A',
    body: 'Bring your specific doubt, get a direct, detailed answer.',
  },
  {
    n: '06',
    title: 'Post-training',
    body: 'What determines project allocation afterward.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between">
          <span className="font-headline text-sm sm:text-base tracking-wide">PSYCHO ENGINEER</span>
          <span className="font-mono-stamp text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent mr-2 align-middle" />
            FILE STATUS: ACTIVE
          </span>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative border-b border-border overflow-hidden">
        <div className="absolute inset-0 grid-paper opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <p className="font-mono-stamp text-[11px] sm:text-xs uppercase tracking-[0.2em] text-accent mb-6 animate-fade-up">
            // CLASSIFIED — LTIMINDTREE TRAINING FILE — BATCH 2026
          </p>

          <h1 className="font-headline text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-6xl max-w-4xl animate-fade-up" style={{ animationDelay: '0.05s' }}>
            The truth about your training period.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
            A live, detailed Q&amp;A session on LTIMindtree training — what to expect, how to clear
            it, and the resources to actually prepare with.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <a
              href="#register"
              className="inline-flex items-center justify-center h-12 px-7 bg-accent text-background font-semibold tracking-wide hover:bg-accent/90 transition-colors focus-ring"
            >
              REGISTER HERE
              <ArrowDown className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* WHO THIS FILE IS FOR */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <p className="font-mono-stamp text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
            // SECTION 01
          </p>
          <h2 className="font-headline text-2xl sm:text-4xl mb-10">WHO THIS FILE IS FOR</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
            {WHO_FOR.map((c) => (
              <div key={c.n} className="bg-background p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="font-mono-stamp text-sm text-accent shrink-0">{c.n}</span>
                  <div>
                    <h3 className="font-headline text-lg sm:text-xl mb-1.5">{c.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENTS OF THE FILE */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <p className="font-mono-stamp text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
            // SECTION 02
          </p>
          <h2 className="font-headline text-2xl sm:text-4xl mb-10">CONTENTS OF THE FILE</h2>
          <ol className="divide-y divide-border border-y border-border">
            {CONTENTS.map((c) => (
              <li key={c.n} className="flex items-start gap-4 sm:gap-6 py-5 sm:py-6">
                <span className="font-mono-stamp text-sm text-accent shrink-0 pt-1 w-8">{c.n}</span>
                <div className="flex-1">
                  <h3 className="font-headline text-base sm:text-lg mb-0.5">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.body}</p>
                </div>
                <FileText className="h-4 w-4 text-muted-foreground/60 shrink-0 mt-1.5 hidden sm:block" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REGISTER */}
      <section id="register" className="border-b border-border scroll-mt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <p className="font-mono-stamp text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
                // SECTION 03 — REGISTER
              </p>
              <h2 className="font-headline text-2xl sm:text-4xl mb-6">
                Register for the session.
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Fill out the form and you&apos;re in. You&apos;ll get the live Q&amp;A link and the
                  full resource pack, delivered on WhatsApp. No payment, no subscription, no upsell.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <Lock className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>A live, detailed walkthrough of the training structure and evaluation — not HR talk.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FileText className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>Resource pack PDF: free certification platforms mapped by domain, yours to keep.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>Bring your specific doubt to the Q&amp;A and get a direct, detailed answer.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="scroll-mt-16">
              <div className="border border-border bg-card p-6 sm:p-8 text-center flex flex-col items-center">
                <p className="font-mono-stamp text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  // FREE ACCESS
                </p>
                <h3 className="font-headline text-2xl sm:text-3xl mb-2">Join the masterclass</h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                  One quick form. Live Q&amp;A link + resource pack delivered on WhatsApp.
                </p>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdq5-_bQqubdqPiE4ZGf87bsb9WFIPGzzdw1g4eMTPAXhedIQ/viewform?usp=publish-editor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-12 px-8 bg-accent text-background font-semibold tracking-wide hover:bg-accent/90 transition-colors focus-ring w-full"
                >
                  REGISTER HERE
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
                <p className="font-mono-stamp text-[11px] text-muted-foreground/70 mt-5 leading-relaxed">
                  // Opens a Google Form in a new tab
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="font-headline text-sm tracking-wide">PSYCHO ENGINEER</span>
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@PsychoEngineer123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/60 transition-colors"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/mahesh-ravaji/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/60 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://chat.whatsapp.com/GfrXLWDae3jHjP6fVI0ehy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp community"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/60 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
