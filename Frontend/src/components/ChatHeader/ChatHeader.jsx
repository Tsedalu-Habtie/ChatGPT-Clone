import { ChevronDown, Menu } from "lucide-react";
import styles from "./ChatHeader.module.css";

const ChatHeader = ({ onMenuClick }) => {
  return (
    <header className={styles.header}>
      <div className={styles.start}>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>
        <div className={styles.left}>
          <span>ChatGPT</span>
          <ChevronDown size={16} />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.avatar}>TH</div>
      </div>
    </header>
  );
};

export default ChatHeader;
