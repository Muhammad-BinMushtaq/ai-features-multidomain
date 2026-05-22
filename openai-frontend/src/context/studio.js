import { createContext, useContext } from 'react';

export const StudioContext = createContext(null);

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) throw new Error('useStudio must be used inside StudioProvider');
  return context;
}
