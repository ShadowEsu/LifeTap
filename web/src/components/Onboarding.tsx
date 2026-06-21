import { useState } from "react";

const KEY = "lifetap_onboarded";

const STEPS = [
  { title: "We watch the news for you", body: "LifeTap scans local incidents, weather, and hazards near you." },
  { title: "Hold the button to alert your people", body: "Press and hold 1.5 seconds. You have 5 seconds to cancel." },
  { title: "Your location stays on your phone", body: "Data is stored locally first. Nothing leaves unless you alert." },
];

export function Onboarding() {
  const done = localStorage.getItem(KEY);
  const [step, setStep] = useState(done ? -1 : 0);
  if (step < 0) return null;

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md lt-card p-6">
        <p className="lt-label text-lt-accent">LifeTap v2</p>
        <h2 className="text-lg font-bold mt-2">{current.title}</h2>
        <p className="text-lt-dim mt-2 text-sm leading-relaxed">{current.body}</p>
        <button
          type="button"
          className="mt-6 w-full rounded-lg bg-lt-accent text-[#00231a] font-semibold py-3 hover:opacity-90"
          onClick={() => {
            if (isLast) {
              localStorage.setItem(KEY, "1");
              setStep(-1);
            } else setStep(step + 1);
          }}
        >
          {isLast ? "Enter dashboard" : "Next"}
        </button>
      </div>
    </div>
  );
}
