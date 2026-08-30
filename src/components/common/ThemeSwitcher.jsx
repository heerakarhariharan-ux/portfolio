import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';

const THEMES = [
  { id: 'emerald', label: 'E', title: 'Emerald' },
  { id: 'titanium', label: 'T', title: 'Titanium' },
  { id: 'obsidian', label: 'O', title: 'Obsidian' },
  { id: 'bronze', label: 'B', title: 'Bronze' }
];

const defaultTheme = 'emerald';

function getInitialTheme() {
  if (typeof window === 'undefined') return defaultTheme;
  return localStorage.getItem('portfolio-theme') || defaultTheme;
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="flex items-center gap-1 rounded-lg border border-cyber-border bg-cyber-card/80 p-1">
      <span className="mr-1 hidden sm:inline-flex items-center text-[10px] uppercase tracking-[0.2em] text-slate-400">
        <Palette className="w-3 h-3 mr-1 text-cyber-cyan" />
        Theme
      </span>
      {THEMES.map((option) => {
        const isActive = option.id === theme;

        return (
          <button
            key={option.id}
            type="button"
            title={option.title}
            aria-label={`Switch theme to ${option.title}`}
            onClick={() => setTheme(option.id)}
            className={`flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold transition-all ${
              isActive
                ? 'bg-cyber-cyan text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.5)]'
                : 'bg-transparent text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/10'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
