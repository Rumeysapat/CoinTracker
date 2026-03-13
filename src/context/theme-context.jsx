import { createContext, useContext, useEffect, useState } from 'react';

//Context

const ThemeContext = createContext();

//Sağlayıcı-HOC

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setİsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
      return savedTheme === 'dark';
    }
    console.log(savedTheme);

    // tarayıcının tema tercihine erişmemizi sağlar
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = () => {
    setİsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const root = window.document.documentElement;

    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

//Conteks yapısına abone olmamızı sağlayan custom Hook

export const useTheme = () => {
  const value = useContext(ThemeContext);
  return value;
};
