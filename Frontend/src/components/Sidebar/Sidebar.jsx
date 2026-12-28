import { useEffect } from "react";
import style from "./Sidebar.module.css";
import {
  MessageSquare,
  Search,
  Image as ImageIcon,
  LayoutGrid,
  Microscope,
  Code2,
  FolderKanban,
  PanelLeftClose,
} from "lucide-react";

const links = [
  [MessageSquare, "New Chat"],
  [Search, "Search Chat"],
  [ImageIcon, "Images"],
  [LayoutGrid, "Apps"],
  [Microscope, "Deep research"],
  [Code2, "Codex"],
  [FolderKanban, "Projects"],
];

const Sidebar = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && <div className={style.backdrop} onClick={onClose} />}
      <aside className={`${style.sidebar} ${isOpen ? style.open : ""}`}>
        <div className={style.header}>
          <div className={style.logo}>
            <button
              type="button"
              className={style.iconBtn}
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <PanelLeftClose size={20} />
            </button>
          </div>
          <button className={style.iconBtn}>
            <MessageSquare size={20} />
          </button>
        </div>

        <nav className={style.nav} onClick={onClose}>
          {links.map(([Icon, label]) => (
            <a href="#" className={style.item} key={label}>
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
