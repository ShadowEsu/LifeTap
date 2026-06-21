import { useAppStore } from "../store/appStore";

type Props = { onDone: () => void };

export function AlertSentScreen({ onDone }: Props) {
  const contacts = useAppStore((s) => s.alertContacts);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center bg-lt-bg">
      <div className="w-14 h-14 rounded-full bg-lt-accent-dim flex items-center justify-center text-2xl text-lt-accent mb-4">
        ✓
      </div>
      <h1 className="text-xl font-bold">Help is on the way</h1>
      <p className="text-lt-dim mt-2 text-sm max-w-sm">
        Your location and safety brief were sent to your emergency contacts.
      </p>
      {contacts.map((c) => (
        <p key={c} className="mt-2 text-sm font-medium text-lt-text">
          {c} notified
        </p>
      ))}
      <a href="tel:911" className="mt-8 w-full max-w-xs rounded-lg bg-lt-danger text-white font-bold py-3.5 block">
        Call 911
      </a>
      <button type="button" onClick={onDone} className="mt-4 text-sm text-lt-accent font-semibold">
        Back to dashboard
      </button>
    </div>
  );
}
