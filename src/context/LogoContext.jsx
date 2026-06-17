import { createContext, useContext, useRef } from 'react';

const LogoContext = createContext(null);

export function LogoProvider({ children }) {
  const logoRef   = useRef(null);
  const scalerRef = useRef(null);
  const dotRef    = useRef(null);
  const dotSizeRef = useRef(null);
  return (
    <LogoContext.Provider value={{ logoRef, scalerRef, dotRef, dotSizeRef }}>
      {children}
    </LogoContext.Provider>
  );
}

export function useLogoContext() {
  const ctx = useContext(LogoContext);
  if (!ctx) throw new Error('useLogoContext must be inside <LogoProvider>');
  return ctx;
}
