import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface ThemeToggleProps {
  compact?: boolean;
}

const ThemeToggle = ({ compact = false }: ThemeToggleProps) => {
  const { isDark, toggleTheme } = useTheme();

  if (compact) {
    return (
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg text-pos-text-secondary hover:text-pos-text transition-colors"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative flex items-center gap-1 rounded-full px-1 py-1 w-[88px] h-[34px] transition-colors duration-300
        ${isDark
          ? "bg-[hsl(216_44%_24%)]"
          : "bg-[hsl(216_40%_91%)]"
        }
      `}
      aria-label="Toggle theme"
    >
      {/* Sliding indicator */}
      <div
        className={`
          absolute top-[3px] w-[28px] h-[28px] rounded-full shadow-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${isDark
            ? "translate-x-0 bg-pos-accent"
            : "translate-x-[52px] bg-pos-accent"
          }
        `}
      />

      {/* Dark side */}
      <div className={`flex items-center gap-1 z-10 pl-1.5 transition-colors duration-200 ${isDark ? "text-white" : "text-[hsl(215_20%_55%)]"}`}>
        <Moon size={14} />
        {!compact && <span className="text-[11px] font-medium">Dark</span>}
      </div>

      {/* Light side */}
      <div className={`flex items-center gap-1 z-10 pr-1 transition-colors duration-200 ${!isDark ? "text-[hsl(216_50%_30%)]" : "text-[hsl(215_20%_55%)]"}`}>
        <Sun size={14} />
        {!compact && <span className="text-[11px] font-medium">Light</span>}
      </div>
    </button>
  );
};

export default ThemeToggle;
