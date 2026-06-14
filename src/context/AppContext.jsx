import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState(() => JSON.parse(localStorage.getItem('bookmarks')) || []);
  const [preferences, setPreferences] = useState(() => JSON.parse(localStorage.getItem('preferences')) || ['Teknologi', 'Olahraga', 'Kesehatan']);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'system');

  useEffect(() => {
    const root = window.document.documentElement;
    localStorage.setItem('theme', theme);

    const applyTheme = () => {
      if (theme === 'system') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.className = isDark ? 'dark' : '';
      } else {
        root.className = theme === 'dark' ? 'dark' : '';
      }
    };

    applyTheme();
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('preferences', JSON.stringify(preferences));
  }, [preferences]);

  const toggleBookmark = (article) => {
    setBookmarks((prev) =>
      prev.some((b) => b.id === article.id) ? prev.filter((b) => b.id !== article.id) : [...prev, article]
    );
  };

  return (
    <AppContext.Provider value={{ bookmarks, toggleBookmark, preferences, setPreferences, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
};