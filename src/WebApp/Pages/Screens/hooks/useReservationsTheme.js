import { createContext, useContext, useState } from 'react';

const ReservationsThemeContext = createContext();

export const useReservationsTheme = () => {
  const context = useContext(ReservationsThemeContext);
  if (!context) {
    throw new Error('useReservationsTheme must be used within a ReservationsThemeProvider');
  }
  return context;
};

export const ReservationsThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = {
    isDark,
    colors: {
      // Background colors
      primary: isDark ? '#000' : '#ffffff',
      secondary: isDark ? '#333' : '#f5f5f5',
      tertiary: isDark ? '#1A1A1A' : '#e0e0e0',
      
      // Text colors
      text: {
        primary: isDark ? '#fff' : '#000000',
        secondary: isDark ? '#ccc' : '#666666',
        muted: isDark ? '#999' : '#888888',
      },
      
      // Border colors
      border: {
        primary: isDark ? '#fff' : '#000000',
        secondary: isDark ? '#ccc' : '#d0d0d0',
        light: isDark ? '#555' : '#e8e8e8',
      },
      
      // Status colors (these remain the same in both themes)
      status: {
        upcoming: '#E6BF47',
        seated: '#47E673',
        finished: '#4787E6',
        cancelled: '#BC172F',
        waitlist: '#5C5C5C',
      },
      
      // Button and interactive element colors
      button: {
        background: isDark ? '#333' : '#f0f0f0',
        hover: isDark ? '#555' : '#e0e0e0',
        disabled: isDark ? '#222' : '#f8f8f8',
      },
      
      // Modal colors
      modal: {
        background: isDark ? '#333' : '#ffffff',
        overlay: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.5)',
      },
      
      // Accordion colors
      accordion: {
        background: isDark ? '#333' : '#f8f8f8',
        expanded: isDark ? '#1A1A1A' : '#e8e8e8',
        summary: isDark ? 'rgba(255, 255, 255, .05)' : 'rgba(0, 0, 0, .03)',
      }
    },
    toggleTheme,
  };

  return (
    <ReservationsThemeContext.Provider value={theme}>
      {children}
    </ReservationsThemeContext.Provider>
  );
};