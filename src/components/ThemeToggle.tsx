'use client';
import {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';

type Mode = 'dark' | 'light';

/** Light/dark switch. The head script resolves the initial mode (stored choice, else dark) before paint. */
export function ThemeToggle({label, modes, showLabel = false}: {label: string; modes: Record<Mode, string>; showLabel?: boolean}) {
  const [mode, setMode] = useState<Mode>('dark');
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      const next: Mode = root.dataset.theme === 'dark' ? 'dark' : 'light';
      setMode(next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b100e' : '#e8e3d8');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    return () => observer.disconnect();
  }, []);
  function toggle() {
    const next: Mode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.dataset.theme = next;
    try { window.localStorage.setItem('aureon-theme', next); } catch { /* storage may be blocked */ }
  }
  const text = `${label}: ${modes[mode]}`;
  return <button type="button" className={`theme-toggle${showLabel ? ' with-label' : ''}`} aria-label={text} title={text} onClick={toggle}>
    <span className="theme-icons" aria-hidden="true">
      <Sun className="ti ti-light" strokeWidth={1.6}/>
      <Moon className="ti ti-dark" strokeWidth={1.6}/>
    </span>
    {showLabel && <span className="theme-label" aria-hidden="true">{modes[mode]}</span>}
  </button>;
}
