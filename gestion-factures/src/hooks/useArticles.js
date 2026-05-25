import { useState, useEffect, useCallback } from 'react';
import * as articleService from '../services/articleService';
import * as categoryService from '../services/categoryService';
import { useAuth } from '../contexts/AuthContext';
import { useCompany } from '../contexts/CompanyContext';

export function useArticles() {
  const { currentUser } = useAuth();
  const { activeCompanyId } = useCompany();
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshAll = useCallback(async () => {
    if (!currentUser) {
      setArticles([]);
      setCategories([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [arts, cats] = await Promise.all([
        articleService.getArticles(),
        categoryService.getCategories(),
      ]);
      setArticles(arts);
      setCategories(cats);
    } catch (err) {
      setError(err?.message || 'Erreur lors du chargement des données');
      setArticles([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser, activeCompanyId]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const addArticle = useCallback(async (data) => {
    setError(null);
    try {
      const created = await articleService.addArticle(data);
      setArticles((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout de l'article");
      throw err;
    }
  }, []);

  const updateArticle = useCallback(async (id, data) => {
    setError(null);
    try {
      const updated = await articleService.updateArticle(id, data);
      setArticles((prev) => prev.map((a) => (a.id === id ? updated : a)));
      return updated;
    } catch (err) {
      setError(err?.message || "Erreur lors de la modification de l'article");
      throw err;
    }
  }, []);

  const deleteArticle = useCallback(async (id) => {
    setError(null);
    try {
      await articleService.deleteArticle(id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      setError(err?.message || "Erreur lors de la suppression de l'article");
      throw err;
    }
  }, []);

  const addCategory = useCallback(async (data) => {
    setError(null);
    try {
      const created = await categoryService.addCategory(data);
      setCategories((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout de la catégorie");
      throw err;
    }
  }, []);

  const updateCategory = useCallback(async (id, data) => {
    setError(null);
    try {
      const updated = await categoryService.updateCategory(id, data);
      setCategories((prev) => prev.map((c) => (c.id === id ? updated : c)));
      return updated;
    } catch (err) {
      setError(err?.message || 'Erreur lors de la modification de la catégorie');
      throw err;
    }
  }, []);

  const deleteCategory = useCallback(async (id) => {
    setError(null);
    try {
      await categoryService.deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err?.message || 'Erreur lors de la suppression de la catégorie');
      throw err;
    }
  }, []);

  return {
    articles,
    categories,
    loading,
    error,
    addArticle,
    updateArticle,
    deleteArticle,
    addCategory,
    updateCategory,
    deleteCategory,
    refreshAll,
  };
}
