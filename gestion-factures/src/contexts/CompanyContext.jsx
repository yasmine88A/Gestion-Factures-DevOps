import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import * as companyService from '../services/companyService';

const CompanyContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useCompany() {
  const ctx = useContext(CompanyContext);
  if (!ctx) {
    throw new Error("useCompany doit être utilisé dans CompanyProvider");
  }
  return ctx;
}

export function CompanyProvider({ children }) {
  const { currentUser, userProfile } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [activeCompanyId, setActiveCompanyIdState] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem('activeCompanyId') : null)
  );
  const [loading, setLoading] = useState(false);

  const loadCompanies = useCallback(async () => {
    if (!currentUser) {
      setCompanies([]);
      return;
    }
    setLoading(true);
    try {
      const list = await companyService.getCompanies();
      setCompanies(list || []);
    } catch {
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  useEffect(() => {
    if (!currentUser) {
      setActiveCompanyIdState(null);
      if (typeof window !== 'undefined') localStorage.removeItem('activeCompanyId');
      return;
    }
    const fromProfile = userProfile?.active_company_id;
    const stored = typeof window !== 'undefined' ? localStorage.getItem('activeCompanyId') : null;
    const next = fromProfile || stored || companies[0]?.id || null;
    if (next && next !== activeCompanyId) {
      setActiveCompanyIdState(next);
      if (typeof window !== 'undefined') localStorage.setItem('activeCompanyId', next);
    }
  }, [currentUser, userProfile?.active_company_id, companies, activeCompanyId]);

  const switchCompany = useCallback(async (companyId) => {
    await companyService.setActiveCompany(companyId);
    setActiveCompanyIdState(companyId);
    if (typeof window !== 'undefined') {
      localStorage.setItem('activeCompanyId', companyId);
      window.location.reload();
    }
  }, []);

  const activeCompany = companies.find((c) => c.id === activeCompanyId) || null;

  return (
    <CompanyContext.Provider
      value={{
        companies,
        activeCompanyId,
        activeCompany,
        loading,
        switchCompany,
        refreshCompanies: loadCompanies,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}
