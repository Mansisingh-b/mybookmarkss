import { ExternalLink, Star, Upload, Pencil } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { useRef } from 'react';

export function BookmarkCard({ bookmark, isFavorite, onToggleFavorite, onOpen, onUpdate }) {
  const { title, url, customIcon } = bookmark;
  const fileInputRef = useRef(null);
  
  const getDomain = (url) => {
    try {
      return new URL(url).hostname;
    } catch (_e) {
      return '';
    }
  };

  const domain = getDomain(url);
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

  const handleClick = () => {
    if (onOpen) onOpen(bookmark);
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(bookmark);
  };

  const handleEditClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (onUpdate) {
            onUpdate(url, { customIcon: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        "group relative flex flex-col p-5 h-32 rounded-2xl",
        "bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20",
        "backdrop-blur-md transition-all duration-300",
        "hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1"
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start justify-between mb-auto">
        <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors relative overflow-hidden group/icon">
          <img 
            src={customIcon || faviconUrl} 
            alt={title} 
            className="w-6 h-6 object-contain"
            onError={(e) => {
              e.target.src = 'https://www.google.com/s2/favicons?domain=google.com&sz=64';
            }}
          />
          {onUpdate && (
              <div 
                className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/icon:opacity-100 transition-opacity cursor-pointer"
                onClick={handleEditClick}
                title="Change Icon"
              >
                  <Pencil size={12} className="text-white" />
              </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange}
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        {bookmark.badge && (
          <span className={cn(
            "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ml-2 self-start mt-1",
            bookmark.badge.toLowerCase().includes('free') ? "bg-green-500/10 text-green-400 border border-green-500/20" :
            bookmark.badge.toLowerCase().includes('trial') ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
            "bg-blue-500/10 text-blue-400 border border-blue-500/20"
          )}>
            {bookmark.badge}
          </span>
        )}

        <div className="flex gap-2 ml-auto">
            <button 
                onClick={handleFavoriteClick}
                className={cn(
                    "p-1 rounded-full hover:bg-white/20 transition-all",
                    isFavorite ? "text-yellow-400 opacity-100" : "text-gray-500 opacity-0 group-hover:opacity-100"
                )}
            >
                <Star size={16} fill={isFavorite ? "currentColor" : "none"} />
            </button>
            <ExternalLink size={16} className="text-gray-500 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="text-xs text-gray-400 mt-1 truncate">
          {domain}
        </p>
      </div>

      <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-purple-500/0 via-transparent to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition-all duration-500 pointer-events-none" />
    </motion.a>
  );
}
