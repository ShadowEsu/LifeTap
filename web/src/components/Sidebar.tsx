import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const NAV = [
  { to: "/", label: "Dashboard", icon: "◫" },
  { to: "/history", label: "History", icon: "◷" },
  { to: "/contacts", label: "Contacts", icon: "◉" },
  { to: "/system", label: "System", icon: "◎" },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function Sidebar({ open, onClose }: Props) {
  return (
    <>
      <div className={`sidebar-backdrop ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-mark">LT</span>
          <div>
            <strong>LifeTap</strong>
            <span className="brand-sub">Safety dashboard</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={onClose}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="status-pill">
            <span className="status-dot" />
            Live
          </div>
          <p className="foot-note">Web + mobile · Berkeley 2026</p>
        </div>
      </aside>
    </>
  );
}
