import { cn } from '../lib/utils';
import { CATEGORIES } from '../data/bookmarks';
import { useTheme } from '../contexts/ThemeContext';

export function Sidebar({ activeCategory, onSelectCategory, className }) {
  const { theme } = useTheme();

  return (
    <aside className={cn(
      "w-64 h-screen backdrop-blur-xl border-r flex flex-col p-6 fixed left-0 top-0 transition-colors duration-300",
      theme === 'dark' 
        ? "bg-black/20 border-white/10" 
        : "bg-white/50 border-black/5",
      className
    )}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          QuickHub
        </h1>
      </div>

      <nav className="space-y-2 flex-1 relative z-10">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                isActive 
                  ? (theme === 'dark' ? "bg-white/10 text-white shadow-lg shadow-purple-500/10 border border-white/10" : "bg-black/5 text-gray-900 shadow-md border border-black/5")
                  : (theme === 'dark' ? "text-gray-400 hover:text-white hover:bg-white/5" : "text-gray-500 hover:text-gray-900 hover:bg-black/5")
              )}
            >
              <Icon 
                size={20} 
                className={cn(
                  "transition-colors duration-300",
                  isActive ? (theme === 'dark' ? "text-white" : "text-purple-600") : category.color
                )} 
              />
              <span className="font-medium">{category.label}</span>
              
              {isActive && (
                <div className="absolute left-0 w-1 h-8 bg-linear-to-b from-purple-500 to-pink-500 rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 text-xs text-gray-500 text-center">
        © 2026 QuickHub
      </div>
    </aside>
  );
}
