import Image from "next/image";
import {
  RotateCcw,
  FastForward,
  GitBranch,
  ArrowDownRight,
  Cpu,
  CircleDot,
  PenTool,
  Sliders,
  ShieldAlert,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InsideKshanika } from "@/components/InsideKshanika";
import { WaitlistForm } from "@/components/WaitlistForm";

const PRODUCT_DETAILS = [
  {
    title: "Titanium-inspired body",
    detail:
      "Machined Grade-5 obsidian-anodized titanium shell balanced for effortless control.",
    icon: ShieldAlert,
  },
  {
    title: "OLED-style curved display",
    detail:
      "Flush-mounted micro-curved glass readout displaying live temporal coordinates.",
    icon: Cpu,
  },
  {
    title: "Illuminated activation ring",
    detail:
      "Electric-blue photonic collar that pulses when a destination vector locks.",
    icon: CircleDot,
  },
  {
    title: "Precision writing nib",
    detail:
      "Micro-milled iridium-tipped nib engineered for fluid, tactile physical ink.",
    icon: PenTool,
  },
  {
    title: "Rotating temporal selector",
    detail:
      "Haptic-detent knurled dial for dialing year, date, hour, minute, and second.",
    icon: Sliders,
  },
];

const CORE_FEATURES = [
  {
    tag: "01 // REWIND",
    title: "REWIND",
    description:
      "Choose a date in your past and explore a reconstructed memory.",
    icon: RotateCcw,
  },
  {
    tag: "02 // FAST FORWARD",
    title: "FAST FORWARD",
    description:
      "Explore AI-generated possibilities of your future.",
    icon: FastForward,
  },
  {
    tag: "03 // REWRITE",
    title: "REWRITE",
    description:
      "Explore alternate timelines based on different decisions.",
    icon: GitBranch,
  },
];

const PROTOCOL_STEPS = [
  "Activate the pen.",
  "Select date, month and year.",
  "Choose the exact hour, minute and second.",
  "Confirm the destination.",
  "Enter the fictional temporal experience.",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/[0.06] pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-sky-500/[0.08] blur-[140px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p className="font-mono-tech mb-5 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-1.5 text-[11px] tracking-[0.22em] text-sky-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                One pen. Infinite possibilities. Every second is editable.
              </p>

              <h1 className="font-display titanium-text text-4xl font-semibold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                What if you could rewrite time?
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Meet KSHANIKA. A revolutionary temporal writing instrument
                designed to take you beyond yesterday, today and tomorrow.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#reveal"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition hover:border-white/40 hover:bg-white/[0.08]"
                >
                  <span>DISCOVER KSHANIKA</span>
                  <ArrowDownRight className="h-4 w-4 text-sky-400" aria-hidden="true" />
                </a>

                <a
                  href="#waitlist"
                  className="electric-glow inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-slate-950 uppercase transition hover:brightness-110"
                >
                  RESERVE YOUR ACCESS
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#04060A]">
                  <Image
                    src="/images/kshanika-hero.jpg"
                    alt="KSHANIKA titanium temporal smart pen with electric-blue illumination"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/70 via-transparent to-transparent" />
                  <div className="font-mono-tech absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.18em] text-slate-300 uppercase">
                    <span>EDITION // TITANIUM-01</span>
                    <span className="text-sky-300">RING ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE EMOTIONAL HOOK */}
        <section className="border-b border-white/[0.06] py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
              The Human Equation
            </p>
            <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl">
              If you could go back, what would you change?
            </h2>

            <div className="mt-14 grid gap-6 text-left sm:grid-cols-3">
              {[
                {
                  index: "01",
                  line: "The opportunity you didn't take.",
                },
                {
                  index: "02",
                  line: "The words you wish you hadn't said.",
                },
                {
                  index: "03",
                  line: "The moment you wish had lasted longer.",
                },
              ].map((item) => (
                <div
                  key={item.index}
                  className="glass-panel rounded-2xl p-7 transition-colors hover:border-sky-400/30"
                >
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-sky-400">
                    {item.index}
                  </span>
                  <p className="mt-4 text-lg leading-snug font-medium text-slate-100">
                    {item.line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT REVEAL */}
        <section id="reveal" className="border-b border-white/[0.06] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
                Hardware Architecture
              </p>
              <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl">
                This is not just a pen.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Every millimeter of KSHANIKA is sculpted to bridge physical
                craftsmanship and temporal navigation.
              </p>
            </div>

            <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="glass-panel overflow-hidden rounded-3xl p-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#04060A]">
                    <Image
                      src="/images/kshanika-detail.jpg"
                      alt="Macro detail of KSHANIKA curved OLED display, electric-blue activation ring, and precision nib"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                {PRODUCT_DETAILS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.title}
                      className="glass-panel flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-sky-400/30"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          {spec.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {spec.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* THREE CORE FEATURES */}
        <section id="features" className="border-b border-white/[0.06] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-14 max-w-2xl">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
                Three Core Capabilities
              </p>
              <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl">
                Three vectors across time.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {CORE_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="glass-panel flex flex-col justify-between rounded-3xl p-8 transition-all hover:border-sky-400/35"
                  >
                    <div>
                      <div className="mb-8 flex items-center justify-between">
                        <span className="font-mono-tech text-xs tracking-[0.2em] text-sky-400">
                          {feature.tag}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-sky-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="border-b border-white/[0.06] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-14 max-w-2xl">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
                Operating Protocol
              </p>
              <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl">
                Five seconds to anywhere.
              </h2>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PROTOCOL_STEPS.map((step, idx) => (
                <li
                  key={step}
                  className="glass-panel relative rounded-2xl p-6"
                >
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-sky-400">
                    STEP 0{idx + 1}
                  </span>
                  <p className="mt-4 text-base leading-snug font-medium text-slate-100">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* INSIDE KSHANIKA */}
        <section id="inside" className="border-b border-white/[0.06] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
                Inside KSHANIKA
              </p>
              <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl">
                Precision engineered. Beyond imagination.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Every detail has a purpose. Discover the technology and
                craftsmanship imagined inside KSHANIKA.
              </p>
            </div>

            <InsideKshanika />
          </div>
        </section>

        {/* FINAL CONVERSION SECTION */}
        <section id="waitlist" className="relative overflow-hidden py-24 sm:py-36">
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <p className="font-mono-tech mb-4 text-xs tracking-[0.24em] text-sky-400 uppercase">
              Early-Access Waitlist
            </p>
            <h2 className="font-display titanium-text text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              History is written by those who dare to rewrite it.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Be among the first to discover KSHANIKA. Reserve your place for
              exclusive launch announcements and early-access opportunities.
            </p>

            <WaitlistForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#04060A] py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3 md:items-start">
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.26em] text-white">
                KSHANIKA
              </p>
              <p className="mt-2 text-sm text-slate-400">
                &ldquo;One pen. Infinite possibilities.&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-xs tracking-[0.14em] text-slate-400 uppercase">
              <a href="#reveal" className="hover:text-white">
                Instrument
              </a>
              <a href="#features" className="hover:text-white">
                Capabilities
              </a>
              <a href="#how-it-works" className="hover:text-white">
                Protocol
              </a>
              <a href="#inside" className="hover:text-white">
                Engineering
              </a>
              <a href="#waitlist" className="hover:text-white">
                Waitlist
              </a>
            </div>

            <div className="text-sm text-slate-400 md:text-right">
              <p>Contact: concierge@kshanika.example</p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/[0.06] pt-6 text-xs leading-relaxed text-slate-500">
            <p>
              Disclaimer: KSHANIKA is a speculative fictional product concept
              created for storytelling and design showcase purposes. No actual
              time-travel technology exists or is offered.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
