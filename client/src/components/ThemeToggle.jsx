// /client/src/components/ThemeToggle.jsx
import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggle = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);
    localStorage.setItem('darkMode', newDark.toString());
    document.documentElement.classList.toggle('dark', newDark);
  };

  return (
    <motion.button
      onClick={toggle}
      className="p-2 rounded-lg bg-[var(--bg-secondary)] hover:scale-110 transition-all duration-200 shadow-md"
      whileHover={{ rotate: 360 }}
      transition={{ duration: 0.5 }}
    >
      {darkMode ? (
        <SunIcon className="w-5 h-5 text-yellow-400" />
      ) : (
        <MoonIcon className="w-5 h-5 text-gray-600" />
      )}
    </motion.button>
  );
}