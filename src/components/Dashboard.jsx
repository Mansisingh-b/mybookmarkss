import { useState, useMemo } from 'react';
import { Header } from './Header';
import { BookmarkCard } from './BookmarkCard';

import { CATEGORIES } from '../data/bookmarks';
import { useBookmarks } from '../hooks/useBookmarks';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';


export function Dashboard({ activeCategory }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { bookmarks, favorites, recent, toggleFavorite, addRecent, isFavorite, updateBookmark } = useBookmarks();
  // Filter bookmarks based on active category and search query
  const displayedBookmarks = useMemo(() => {
    let list = [];
    if (activeCategory === 'all') {
       Object.values(bookmarks).forEach(l => list.push(...l));
    } else {
       list = bookmarks[activeCategory] || [];
    }

    if (searchQuery) {
      const allBookmarks = Object.values(bookmarks).flat();
      return allBookmarks.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.url.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return list;
  }, [bookmarks, activeCategory, searchQuery]);

  const SECTION_VARIANTS = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="w-full pb-20">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      {/* Search Mode */}
      {searchQuery && (
        <motion.div initial="hidden" animate="visible" variants={SECTION_VARIANTS}>
          <h3 className="text-xl font-semibold text-white mb-4">
              Search Results ({displayedBookmarks.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedBookmarks.map((bookmark) => (
              <BookmarkCard 
                key={bookmark.url} 
                bookmark={bookmark} 
                isFavorite={isFavorite(bookmark.url)}
                onToggleFavorite={toggleFavorite}
                onOpen={addRecent}
                onUpdate={updateBookmark}
              />
            ))}
          </div>
          {displayedBookmarks.length === 0 && (
            <p className="text-gray-500 mt-8 text-center">No bookmarks found for "{searchQuery}"</p>
          )}
        </motion.div>
      )}

      {/* Normal Mode */}
      {!searchQuery && (
        <div className="space-y-12">
            {/* Favorites Section */}
            {favorites.length > 0 && (
                <motion.section initial="hidden" animate="visible" variants={SECTION_VARIANTS}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1 h-6 rounded-full bg-yellow-400"></div>
                        <h3 className="text-xl font-semibold text-white">Favorites</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favorites.map((bookmark) => (
                            <BookmarkCard 
                                key={bookmark.url} 
                                bookmark={bookmark}
                                isFavorite={true}
                                onToggleFavorite={toggleFavorite}
                                onOpen={addRecent}
                                onUpdate={updateBookmark}
                            />
                        ))}
                    </div>
                </motion.section>
            )}

            {/* Recent Section */}
            {recent.length > 0 && (
                <motion.section initial="hidden" animate="visible" variants={SECTION_VARIANTS}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1 h-6 rounded-full bg-blue-400"></div>
                        <h3 className="text-xl font-semibold text-white">Recently Opened</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {recent.map((bookmark) => (
                            <BookmarkCard 
                                key={bookmark.url} 
                                bookmark={bookmark}
                                isFavorite={isFavorite(bookmark.url)}
                                onToggleFavorite={toggleFavorite}
                                onOpen={addRecent}
                                onUpdate={updateBookmark}
                            />
                        ))}
                    </div>
                </motion.section>
            )}

            {/* Category Section (Sortable - Disabled for debugging) */}
            <motion.section initial="hidden" animate="visible" variants={SECTION_VARIANTS}>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-6 rounded-full bg-linear-to-b from-purple-400 to-pink-400"></div>
                    <h3 className="text-xl font-semibold text-white">
                        {CATEGORIES.find(c => c.id === activeCategory)?.label || 'All'} Resources
                    </h3>
                </div>
                
                {/* 
                <DndContext 
                  sensors={sensors} 
                  collisionDetection={closestCenter} 
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext 
                    items={displayedBookmarks.map(b => b.url)} 
                    strategy={rectSortingStrategy}
                  >
                */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {displayedBookmarks.map((bookmark) => (
                            /* 
                            <SortableBookmark 
                                key={bookmark.url} 
                                bookmark={bookmark}
                                isFavorite={isFavorite(bookmark.url)}
                                onToggleFavorite={toggleFavorite}
                                onOpen={addRecent}
                                onUpdate={updateBookmark}
                            />
                            */
                            <BookmarkCard 
                                key={bookmark.url} 
                                bookmark={bookmark}
                                isFavorite={isFavorite(bookmark.url)}
                                onToggleFavorite={toggleFavorite}
                                onOpen={addRecent}
                                onUpdate={updateBookmark}
                            />
                        ))}
                    </div>
                {/* 
                  </SortableContext>
                  <DragOverlay>
                    {activeDragItem ? (
                       <BookmarkCard bookmark={activeDragItem} isFavorite={isFavorite(activeDragItem.url)} /> 
                    ) : null}
                  </DragOverlay>
                </DndContext>
                */}

                {displayedBookmarks.length === 0 && (
                    <div className="text-center py-10 text-gray-500 border border-dashed border-white/10 rounded-xl">
                        No bookmarks in this category yet.
                    </div>
                )}
            </motion.section>
        </div>
      )}
    </div>
  );
}
