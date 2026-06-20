import ScrollReveal from "@/components/ui/ScrollReveal";

const COMPONENTS = [
  {
    name: "Raspberry Pi Zero 2 W",
    detail: "Main controller · WiFi + Bluetooth built-in",
    color: "#E27B3C",
  },
  {
    name: "Satellite GPS Module",
    detail: "UART connection · 5m accuracy",
    color: "#3B82F6",
  },
  {
    name: "Emergency Button",
    detail: "GPIO 4 · large easy-press trigger",
    color: "#E27B3C",
  },
  {
    name: "Piezo Buzzer",
    detail: "GPIO 17 · 85–100dB audio feedback",
    color: "#E27B3C",
  },
  {
    name: "Status LEDs",
    detail: "Green ready · Red emergency active",
    color: "#4DB88A",
  },
  {
    name: "10,000mAh Power Bank",
    detail: "8–12 hour battery · TP4056 managed",
    color: "#4DB88A",
  },
];

function BlueprintVisual() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-[#0a1528]">
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid)" />

        <rect x="100" y="80" width="200" height="140" rx="6" fill="none" stroke="rgba(59,130,246,0.5)" strokeWidth="1.5" strokeDasharray="4 2" />

        {/* Pi board */}
        <rect x="140" y="110" width="80" height="60" rx="3" fill="rgba(59,130,246,0.08)" stroke="#3B82F6" strokeWidth="1" />
        <text x="180" y="145" textAnchor="middle" fill="rgba(59,130,246,0.8)" fontSize="8" fontFamily="monospace">Pi Zero 2W</text>

        {/* GPS */}
        <rect x="250" y="115" width="40" height="25" rx="2" fill="none" stroke="#3B82F6" strokeWidth="1" />
        <text x="270" y="130" textAnchor="middle" fill="rgba(59,130,246,0.8)" fontSize="7" fontFamily="monospace">GPS</text>

        {/* Button */}
        <circle cx="180" cy="210" r="18" fill="rgba(226,123,60,0.12)" stroke="#E27B3C" strokeWidth="1.5" />
        <text x="180" y="214" textAnchor="middle" fill="rgba(226,123,60,0.8)" fontSize="7" fontFamily="monospace">BTN</text>

        {/* Buzzer */}
        <rect x="120" y="190" width="30" height="18" rx="2" fill="none" stroke="#E27B3C" strokeWidth="1" />
        <text x="135" y="202" textAnchor="middle" fill="rgba(226,123,60,0.7)" fontSize="6" fontFamily="monospace">BUZZ</text>

        {/* LEDs */}
        <circle cx="240" cy="200" r="4" fill="rgba(77,184,138,0.5)" stroke="#4DB88A" strokeWidth="1" />
        <circle cx="260" cy="200" r="4" fill="rgba(226,123,60,0.3)" stroke="#E27B3C" strokeWidth="1" />

        <line x1="180" y1="170" x2="180" y2="192" stroke="rgba(226,123,60,0.4)" strokeWidth="0.8" />
        <line x1="220" y1="140" x2="250" y2="127" stroke="rgba(59,130,246,0.4)" strokeWidth="0.8" />

        <line x1="100" y1="70" x2="300" y2="70" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5" />
        <text x="200" y="64" textAnchor="middle" fill="rgba(59,130,246,0.5)" fontSize="8" fontFamily="monospace">Hackathon Prototype · $80 BOM</text>
      </svg>

      <div className="absolute left-3 top-3 rounded border border-[rgba(59,130,246,0.3)] bg-[rgba(11,22,40,0.85)] px-3 py-1.5 backdrop-blur-sm">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(59,130,246,0.9)]">
          Rev 1.0 · Field Prototype
        </span>
      </div>
    </div>
  );
}

export default function HardwareBlueprint() {
  return (
    <section className="border-t border-[rgba(59,130,246,0.1)] bg-[#0F1E3A] px-6 py-[140px] md:px-[52px]">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-20">
        <ScrollReveal>
          <div className="overflow-hidden rounded border border-[rgba(59,130,246,0.25)] shadow-[0_0_80px_rgba(59,130,246,0.12)]">
            <BlueprintVisual />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.22em] text-amber/80">
            Inside the Device
          </span>
          <h2 className="mb-10 font-display text-[clamp(30px,3.5vw,52px)] font-extrabold leading-[1.06] tracking-[-0.02em] text-cream">
            Real hardware.
            <br />
            <em className="font-light not-italic text-cream/45">Actually tested.</em>
          </h2>

          <div className="flex flex-col">
            {COMPONENTS.map((comp, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border-t border-white/[0.06] py-4 last:border-b"
              >
                <div
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: comp.color }}
                />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-cream">{comp.name}</div>
                  <div className="mt-0.5 text-xs text-cream/38">{comp.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
