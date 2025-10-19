// src/context/CompanyContext.jsx
import { createContext, useContext } from 'react';

// Create and export the context
export const CompanyContext = createContext();

// Export the hook
export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
};