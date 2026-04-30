import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';

const ThemeContext = createContext(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme должен использоваться внутри ThemeProvider');
  }
  return context;
};

const THEME_CONFIG = {
  LIGHT: 'light',
  DARK: 'dark',
  STORAGE_KEY: 'habitform_theme',
  HTML_ATTRIBUTE: 'data-theme'
};

export const ThemeProvider = ({ children }) => {
  
  const [theme, setTheme] = useState(() => {
    // Проверяем сохранённую тему
    const saved = localStorage.getItem(THEME_CONFIG.STORAGE_KEY);
    if (saved === THEME_CONFIG.LIGHT || saved === THEME_CONFIG.DARK) {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return THEME_CONFIG.DARK;
    }
    return THEME_CONFIG.LIGHT;
  });

  useEffect(() => {
    document.documentElement.setAttribute(THEME_CONFIG.HTML_ATTRIBUTE, theme);

    localStorage.setItem(THEME_CONFIG.STORAGE_KEY, theme);
    
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const color = theme === 'dark' ? '#1a1a2e' : '#ffffff';
      metaTheme.setAttribute('content', color);
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      const saved = localStorage.getItem(THEME_CONFIG.STORAGE_KEY);
      if (!saved || saved === 'system') {
        setTheme(e.matches ? THEME_CONFIG.DARK : THEME_CONFIG.LIGHT);
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === THEME_CONFIG.LIGHT ? THEME_CONFIG.DARK : THEME_CONFIG.LIGHT);
  };

  const setSpecificTheme = (newTheme) => {
    if (newTheme === THEME_CONFIG.LIGHT || newTheme === THEME_CONFIG.DARK) {
      setTheme(newTheme);
    }
  };

  const contextValue = useMemo(() => ({
    theme,            
    isDark: theme === THEME_CONFIG.DARK,  
    isLight: theme === THEME_CONFIG.LIGHT,
    toggleTheme,       
    setTheme: setSpecificTheme,  
  }), [theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;