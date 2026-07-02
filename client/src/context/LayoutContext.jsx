import React, { createContext, useContext, useState, useEffect } from 'react';

const LayoutContext = createContext({
  isWebMode: false,
  switchToWeb: () => {},
  switchToMobile: () => {},
});

export const LayoutProvider = ({ children }) => {
  const [isWebMode, setIsWebMode] = useState(() => {
    try { return localStorage.getItem('inspectflow_layout') === 'web'; }
    catch { return false; }
  });

  useEffect(() => {
    if (isWebMode) {
      document.body.classList.add('web-layout');
    } else {
      document.body.classList.remove('web-layout');
    }
  }, [isWebMode]);

  const switchToWeb = () => {
    setIsWebMode(true);
    try { localStorage.setItem('inspectflow_layout', 'web'); } catch {}
  };

  const switchToMobile = () => {
    setIsWebMode(false);
    try { localStorage.setItem('inspectflow_layout', 'mobile'); } catch {}
  };

  return (
    <LayoutContext.Provider value={{ isWebMode, switchToWeb, switchToMobile }}>
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayout = () => useContext(LayoutContext);
