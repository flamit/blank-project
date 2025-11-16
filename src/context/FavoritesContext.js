import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [favoriteItems, setFavoriteItems] = useState(new Map());

  const toggleFavorite = useCallback((item) => {
    const id = item.id ?? item.date + '_' + (item.countryCode || '') + '_' + (item.name || '');
    setFavoriteIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setFavoriteItems(prev => {
      const next = new Map(prev);
      if (next.has(id)) next.delete(id);
      else next.set(id, { ...item, id });
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    favoriteIds,
    favoriteItems,
    isFavorite: (id) => favoriteIds.has(id),
    toggleFavorite
  }), [favoriteIds, favoriteItems, toggleFavorite]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}