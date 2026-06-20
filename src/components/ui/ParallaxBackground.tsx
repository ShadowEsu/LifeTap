export default function ParallaxBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Warm radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_80%_40%,rgba(226,123,60,0.07)_0%,transparent_70%)]" />

      {/* Drifting shapes */}
      <div
        className="absolute -right-20 top-[15%] h-64 w-64 rounded-full bg-amber/[0.04] animate-float-drift"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="absolute -left-16 bottom-[20%] h-48 w-48 rounded-full bg-sage/[0.06] animate-float-drift-slow"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute right-[30%] top-[60%] h-32 w-32 rotate-12 rounded-3xl bg-amber/[0.03] animate-float-drift"
        style={{ animationDelay: "4s" }}
      />

      {/* Subtle grid dots */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #16130C 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
