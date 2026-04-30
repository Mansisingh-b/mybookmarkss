import { useState, useEffect, useCallback } from 'react';
import { INITIAL_BOOKMARKS } from '../data/bookmarks';


export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
        const saved = localStorage.getItem('quickhub-v2-bookmarks');
        return saved ? JSON.parse(saved) : INITIAL_BOOKMARKS;
    } catch (error) {
        console.error("Failed to parse bookmarks from localStorage:", error);
        return INITIAL_BOOKMARKS;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
        const saved = localStorage.getItem('quickhub-v2-favorites');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Failed to parse favorites from localStorage:", error);
        return [];
    }
  });

  const [recent, setRecent] = useState(() => {
    try {
        const saved = localStorage.getItem('quickhub-v2-recent');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Failed to parse recent from localStorage:", error);
        return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('quickhub-v2-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('quickhub-v2-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('quickhub-v2-recent', JSON.stringify(recent));
  }, [recent]);

  const addRecent = (bookmark) => {
    setRecent(prev => {
      const filtered = prev.filter(b => b.url !== bookmark.url);
      return [bookmark, ...filtered].slice(0, 5); // Keep last 5
    });
  };

  const toggleFavorite = (bookmark) => {
    setFavorites(prev => {
      const exists = prev.find(b => b.url === bookmark.url);
      if (exists) {
        return prev.filter(b => b.url !== bookmark.url);
      }
      return [...prev, bookmark];
    });
  };

  const isFavorite = (url) => favorites.some(b => b.url === url);

  const reorderBookmarks = useCallback((category, newOrder) => {
    setBookmarks(prev => ({
      ...prev,
      [category]: newOrder
    }));
  }, []);

  const updateBookmark = (url, updates) => {
    setBookmarks(prev => {
        const newBookmarks = { ...prev };
        // Find category
        for (const cat in newBookmarks) {
            const index = newBookmarks[cat].findIndex(b => b.url === url);
            if (index !== -1) {
                newBookmarks[cat][index] = { ...newBookmarks[cat][index], ...updates };
                return newBookmarks;
            }
        }
        return prev;
    });
  };

  return {
    bookmarks,
    favorites,
    recent,
    addRecent,
    toggleFavorite,
    isFavorite,
    reorderBookmarks,
    updateBookmark
  };
}
