"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Theme = "dark" | "light";

type Ctx = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  cursorEnabled: boolean;
  toggleCursor: () => void;
};

const ThemeCtx = createContext<Ctx | null>(null);

export function useTheme() {
  const v = useContext(ThemeCtx);
  if (!v) throw new Error("useTheme must be used within ThemeProvider");
  return v;
}

export const themeInitScript = `
(function () {
  try {
    var t = localStorage.getItem('jl-theme');
    if (t !== 'dark' && t !== 'light') {
      t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', t);
    // Custom cursor opt-in. Default is the native system cursor.
    var c = localStorage.getItem('jl-cursor');
    if (c !== 'on') document.documentElement.setAttribute('data-cursor-off', '1');
  } catch (e) {}
})();
`;

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const t = (document.documentElement.getAttribute("data-theme") as Theme) || "dark";
    setThemeState(t);
    const off = document.documentElement.getAttribute("data-cursor-off") === "1";
    setCursorEnabled(!off);
    setHydrated(true);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("jl-theme", t);
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const toggleCursor = useCallback(() => {
    setCursorEnabled((v) => {
      const next = !v;
      try {
        localStorage.setItem("jl-cursor", next ? "on" : "off");
      } catch {}
      if (next) {
        document.documentElement.removeAttribute("data-cursor-off");
      } else {
        document.documentElement.setAttribute("data-cursor-off", "1");
        document.body.classList.remove("has-custom-cursor");
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme, cursorEnabled, toggleCursor }),
    [theme, toggleTheme, setTheme, cursorEnabled, toggleCursor]
  );

  return (
    <ThemeCtx.Provider value={value}>
      <div data-hydrated={hydrated ? "1" : "0"}>{children}</div>
    </ThemeCtx.Provider>
  );
}
