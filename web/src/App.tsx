import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { DashboardPage } from "./pages/DashboardPage";
import { HistoryPage } from "./pages/HistoryPage";
import { ContactsPage } from "./pages/ContactsPage";
import { SystemPage } from "./pages/SystemPage";
import { IntelligenceHubPage } from "./pages/IntelligenceHubPage";
import { IntelligenceModulePage } from "./pages/IntelligenceModulePage";
import { Onboarding } from "./components/Onboarding";
import { useSidebarWidth } from "./hooks/useSidebarWidth";
import { INTELLIGENCE_MODULES } from "./data/intelligenceModules";

const WORKSPACE = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/history", label: "Timeline" },
  { to: "/contacts", label: "Contacts" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { width, dragging, onMouseDown } = useSidebarWidth();

  return (
    <div
      className="grid h-screen bg-lt-bg"
      style={{ gridTemplateColumns: `minmax(0, ${width}px) minmax(0, 1fr)` }}
    >
      <Onboarding />

      <aside
        style={{ width }}
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-lt-panel border-r border-lt-border flex flex-col p-3.5 transform transition-transform lg:transform-none relative ${
          menuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${dragging ? "select-none" : ""}`}
      >
        <div className="flex items-center gap-2.5 px-2 pb-4 mb-4 border-b border-lt-border">
          <div className="w-[30px] h-[30px] rounded-[7px] bg-gradient-to-br from-lt-accent to-[#00b377] grid place-items-center font-mono font-bold text-[#00231a] text-[13px]">
            LT
          </div>
          <div className="leading-tight min-w-0">
            <p className="font-semibold text-sm tracking-tight truncate">LifeTap</p>
            <p className="font-mono text-[11px] text-lt-faint">v2.0.1 · prod</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <p className="lt-label px-2 mb-1.5">Workspace</p>
          {WORKSPACE.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[13px] mb-0.5 ${
                  isActive ? "bg-lt-panel2 text-lt-text font-medium" : "text-lt-dim hover:bg-lt-panel2"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <p className="lt-label px-2 mb-1.5 mt-4">Intelligence</p>
          <NavLink
            to="/intelligence"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[13px] mb-0.5 ${
                isActive ? "bg-lt-panel2 text-lt-text font-medium" : "text-lt-dim hover:bg-lt-panel2"
              }`
            }
          >
            Directory
          </NavLink>
          {INTELLIGENCE_MODULES.map((m) => (
            <NavLink
              key={m.id}
              to={m.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[12px] mb-0.5 pl-4 ${
                  isActive ? "bg-lt-panel2 text-lt-text font-medium" : "text-lt-dim hover:bg-lt-panel2"
                }`
              }
            >
              {m.title}
            </NavLink>
          ))}

          <p className="lt-label px-2 mb-1.5 mt-4">Account</p>
          <NavLink
            to="/system"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[13px] ${
                isActive ? "bg-lt-panel2 text-lt-text font-medium" : "text-lt-dim hover:bg-lt-panel2"
              }`
            }
          >
            System
          </NavLink>
        </nav>

        <div className="pt-3 border-t border-lt-border shrink-0">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-lt-accent px-2">
            <span className="w-1.5 h-1.5 rounded-full bg-lt-accent animate-pulse" />
            All systems normal
          </div>
        </div>

        <div
          role="separator"
          aria-orientation="vertical"
          onMouseDown={onMouseDown}
          className="hidden lg:block absolute top-0 right-0 w-1.5 h-full cursor-col-resize hover:bg-lt-accent/30 active:bg-lt-accent/50"
        />
      </aside>

      {menuOpen && <div className="fixed inset-0 z-40 bg-black/20 lg:hidden" onClick={() => setMenuOpen(false)} />}

      <div className="flex flex-col min-w-0 min-h-0 overflow-hidden relative">
        <button
          type="button"
          className="lg:hidden absolute top-3 left-3 z-30 lt-card px-2 py-1 text-xs"
          onClick={() => setMenuOpen(true)}
        >
          ☰ Menu
        </button>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/system" element={<SystemPage />} />
          <Route path="/intelligence" element={<IntelligenceHubPage />} />
          <Route path="/intelligence/:moduleId" element={<IntelligenceModulePage />} />
        </Routes>
      </div>
    </div>
  );
}
