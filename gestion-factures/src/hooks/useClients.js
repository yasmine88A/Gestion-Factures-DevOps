import { useState, useEffect, useCallback } from 'react';
import * as clientService from '../services/clientService';
import { useAuth } from '../contexts/AuthContext';
import { useCompany } from '../contexts/CompanyContext';

export function useClients(userId = null) {
  const { currentUser } = useAuth();
  const { activeCompanyId } = useCompany();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshClients = useCallback(async () => {
    if (!currentUser) {
      setClients([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await clientService.getClients();
      setClients(data);
    } catch (err) {
      setError(err?.message || 'Erreur lors du chargement des clients');
      setClients([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser, activeCompanyId]);

  useEffect(() => {
    refreshClients();
  }, [refreshClients]);

  const addClient = useCallback(async (data) => {
    setError(null);
    try {
      const created = await clientService.addClient(data);
      setClients((prev) => [...prev, created]);
      return created.id;
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout du client");
      throw err;
    }
  }, []);

  const updateClient = useCallback(async (id, data) => {
    setError(null);
    try {
      const updated = await clientService.updateClient(id, data);
      setClients((prev) => prev.map((c) => (c.id === id ? updated : c)));
    } catch (err) {
      setError(err?.message || 'Erreur lors de la modification du client');
      throw err;
    }
  }, []);

  const deleteClient = useCallback(async (id) => {
    setError(null);
    try {
      await clientService.deleteClient(id);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err?.message || 'Erreur lors de la suppression du client');
      throw err;
    }
  }, []);

  return {
    clients,
    loading,
    error,
    addClient,
    updateClient,
    deleteClient,
    refreshClients,
  };
}
