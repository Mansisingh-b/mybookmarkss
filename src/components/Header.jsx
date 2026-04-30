import { Search, Bell, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export function Header({ searchQuery, onSearchChange }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between mb-8 sticky top-0 z-50 py-4 bg-[#0f0c29]/80 backdrop-blur-xl -mx-8 px-8 border-b border-white/5 transition-colors duration-300 dark:bg-[#0f0c29]/80 bg-white/50">
      <div className="flex flex-col">
        <h2 className={cn("text-2xl font-bold transition-colors", theme === 'dark' ? "text-white" : "text-gray-900")}>
            My Bookmarks
        </h2>
        <p className={cn("text-sm transition-colors", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
            Curated ecosystem for learning and productivity.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-400 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Find a resource..." 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className={cn(
              "w-64 border rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none transition-all placeholder:text-gray-500",
              theme === 'dark' 
                ? "bg-white/5 border-white/10 text-white focus:bg-white/10 focus:border-purple-500/50" 
                : "bg-black/5 border-black/5 text-gray-900 focus:bg-white focus:border-purple-500"
            )}
          />
        </div>

        <button 
          onClick={toggleTheme}
          className={cn(
            "p-2 rounded-full transition-colors",
            theme === 'dark' ? "hover:bg-white/10 text-gray-400 hover:text-white" : "hover:bg-black/5 text-gray-600 hover:text-gray-900"
          )}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className={cn(
            "p-2 rounded-full transition-colors",
            theme === 'dark' ? "hover:bg-white/10 text-gray-400 hover:text-white" : "hover:bg-black/5 text-gray-600 hover:text-gray-900"
          )}
        >
          <Bell size={20} />
        </button>
        <button className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-[1px]">
          <div className="w-full h-full rounded-full flex items-center justify-center text-xs font-bold overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full bg-white/10" />
          </div>
        </button>
      </div>
    </header>
  );
}
