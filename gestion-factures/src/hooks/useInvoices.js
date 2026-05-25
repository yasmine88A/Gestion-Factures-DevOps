import { useState, useEffect, useCallback } from 'react';
import { auth } from '../services/firebase';
import * as factureService from '../services/factureService';
import { useCompany } from '../contexts/CompanyContext';

export function useInvoices() {
  const { activeCompanyId } = useCompany();
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshFactures = useCallback(async () => {
    if (!auth.currentUser) {
      setFactures([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await factureService.getFactures();
      setFactures(data);
    } catch (err) {
      setError(err?.message || 'Erreur lors du chargement des factures');
      setFactures([]);
    } finally {
      setLoading(false);
    }
  }, [activeCompanyId]);

  const deleteFacture = useCallback(async (id) => {
    setError(null);
    try {
      await factureService.deleteFacture(id);
      setFactures((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      setError(err?.message || 'Erreur lors de la suppression');
      throw err;
    }
  }, []);

  useEffect(() => {
    refreshFactures();
  }, [refreshFactures]);

  return {
    factures,
    loading,
    error,
    refreshFactures,
    deleteFacture,
  };
}
