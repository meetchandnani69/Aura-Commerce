import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const { theme, toggleTheme, isTransitioning } = useTheme();

  return (
    <button
      className={`theme-toggle ${isTransitioning ? 'transitioning' : ''}`}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <div className="theme-toggle-track">
        <div className={`theme-toggle-indicator ${theme === 'dark' ? 'dark' : 'light'}`}>
          {theme === 'dark' ? (
            <Moon size={16} className="theme-icon" />
          ) : (
            <Sun size={16} className="theme-icon" />
          )}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
