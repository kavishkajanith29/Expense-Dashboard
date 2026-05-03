import { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('finance-theme') === 'dark' ||
        (!localStorage.getItem('finance-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try { localStorage.setItem('finance-theme', darkMode ? 'dark' : 'light'); } catch {}
  }, [darkMode]);

  return <Dashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
}
