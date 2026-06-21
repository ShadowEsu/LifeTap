import { useEffect, useRef, useState } from "react";
import { searchPlaces, type PlaceResult } from "../lib/nominatim";

type Props = { onSelect: (place: PlaceResult) => void };

export function SearchBar({ onSelect }: Props) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [open, setOpen] = useState(false);
  const debounce = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    clearTimeout(debounce.current);
    if (q.length < 2) {
      setResults([]);
      return;
    }
    debounce.current = setTimeout(async () => {
      setResults(await searchPlaces(q));
      setOpen(true);
    }, 350);
    return () => clearTimeout(debounce.current);
  }, [q]);

  return (
    <div className="relative">
      <form
        className="flex items-center gap-2 bg-lt-panel border border-lt-border rounded-md px-2.5 py-1.5 focus-within:border-lt-border-hi"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[0]) {
            onSelect(results[0]);
            setOpen(false);
          }
        }}
      >
        <span className="text-lt-faint text-xs">⌕</span>
        <input
          className="flex-1 bg-transparent outline-none text-[13px] text-lt-text placeholder:text-lt-faint min-w-0"
          placeholder="Search destination, incident..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <span className="font-mono text-[10px] text-lt-faint border border-lt-border px-1 rounded bg-lt-bg hidden sm:inline">
          ⌘K
        </span>
      </form>
      {open && results.length > 0 && (
        <ul className="absolute z-50 mt-1 w-full lt-card py-1">
          {results.map((r) => (
            <li key={r.place_id}>
              <button
                type="button"
                className="w-full text-left px-3 py-2 text-xs text-lt-dim hover:bg-lt-panel2 font-mono"
                onClick={() => {
                  onSelect(r);
                  setOpen(false);
                }}
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
