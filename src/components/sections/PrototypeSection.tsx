import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import DiagramTabs from "@/components/ui/DiagramTabs";
import {
  ALERT_FLOW_DIAGRAM,
  ASSEMBLY_BLUEPRINT,
  CALENDLY_URL,
  CIRCUIT_DIAGRAM,
  DEVICE_SPECS,
  HARDWARE_COMPONENTS,
  POWER_DIAGRAM,
  SOFTWARE_FEATURES,
  SYSTEM_FLOW_DIAGRAM,
  TESTING_RESULTS,
} from "@/constants/copy";
import { IMAGES } from "@/constants/images";

const GALLERY = [
  {
    src: IMAGES.prototype.systemBlueprint,
    alt: "LifeTap system blueprint with Arduino Uno Q, GPS, and TP4056",
    label: "System blueprint",
  },
  {
    src: IMAGES.prototype.emergencyButton,
    alt: "Emergency button mechanical drawings — top, side, and cross-section views",
    label: "Button enclosure · 80×60×25 mm",
  },
  {
    src: IMAGES.prototype.componentDimensions,
    alt: "Component dimension grid — Arduino Uno Q, GPS, MOSFET, charger modules",
    label: "Component specs",
  },
] as const;

const DIAGRAMS = [
  { id: "power", title: "Power", body: POWER_DIAGRAM },
  { id: "system", title: "System flow", body: SYSTEM_FLOW_DIAGRAM },
  { id: "assembly", title: "Assembly", body: ASSEMBLY_BLUEPRINT },
  { id: "circuit", title: "Circuit", body: CIRCUIT_DIAGRAM },
  { id: "alert", title: "Alert flow", body: ALERT_FLOW_DIAGRAM },
] as const;

export default function PrototypeSection() {
  return (
    <section id="prototype" className="border-t border-[rgba(59,130,246,0.1)] bg-[#0F1E3A] section-pad">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <span className="mb-4 inline-block rounded-full bg-[var(--hl-yellow)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal">
            Berkeley AI Hackathon 2026
          </span>
          <HighlightHeadline
            as="h2"
            className="heading-section max-w-2xl text-cream"
            segments={[
              { text: "Built in 24 hours. " },
              { text: "Designed for the field.", highlight: "yellow" },
            ]}
          />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/45">
            Arduino Uno Q at 5V, satellite GPS on a MOSFET switch, and a 10,000 mAh main power bank.
            One press triggers the buzzer, locks coordinates, and texts every contact with a Google Maps
            link — under 10 seconds.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TESTING_RESULTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[var(--hl-yellow)]/20 bg-[var(--hl-yellow)]/10 px-4 py-3 text-center"
              >
                <div className="text-xl font-extrabold text-cream md:text-2xl">{stat.value}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-cream/45">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <div className="mt-10 rounded-xl border border-[var(--hl-yellow)]/25 bg-[#0a1528] p-5 md:p-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-cream md:text-xl">Hardware at a glance</h3>
                <p className="mt-1 text-sm text-cream/45">From the LifeTap hackathon package — exact specs.</p>
              </div>
              <p className="text-xs font-medium text-[var(--hl-yellow)]">
                Charge the 10,000 mAh main power bank via USB-C
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DEVICE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-4 py-3"
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-cream/35">
                    {spec.label}
                  </div>
                  <div className="mt-1 text-lg font-bold text-cream md:text-xl">{spec.value}</div>
                  <div className="mt-0.5 text-xs text-cream/40">{spec.note}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-8">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-cream/50">
              Architecture & blueprints
            </h3>
            <DiagramTabs diagrams={DIAGRAMS} />
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {GALLERY.map((img, i) => (
            <ScrollReveal key={img.src} delay={60 + i * 40}>
              <figure className="group overflow-hidden rounded-lg border border-white/[0.08] bg-[#0a1528]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="border-t border-white/[0.06] px-3 py-2 text-[11px] font-medium text-cream/50">
                  {img.label}
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={100}>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {SOFTWARE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-4"
              >
                <h4 className="text-sm font-bold text-[var(--hl-yellow)]">{feat.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/45">{feat.body}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-start">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-cream">What's inside</h3>
              <ul className="flex flex-col gap-0">
                {HARDWARE_COMPONENTS.map((comp) => (
                  <li
                    key={comp.name}
                    className="flex gap-3 border-t border-white/[0.06] py-3 last:border-b"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hl-yellow)]" />
                    <div>
                      <div className="text-sm font-semibold text-cream">{comp.name}</div>
                      <div className="mt-0.5 text-xs text-cream/38">{comp.detail}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-[#0a1528] p-6">
              <h3 className="text-sm font-semibold text-cream">How it connects</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/45">
                The 10,000 mAh bank is the main power source — 5V straight into the Arduino Uno Q.
                TP4056 handles recharging the bank while the Uno reads D4 for the button, fires the
                buzzer on D8 through a 2N2222, and wakes GPS via MOSFET when the alert sequence starts.
                Twilio sends SMS with a Google Maps link — no app on the recipient side.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hl-yellow)] hover:text-[var(--hl-yellow)]/70"
              >
                Book a demo to see it live
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
