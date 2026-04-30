import { Sidebar } from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';

export function Layout({ children, activeCategory, onSelectCategory }) {
  const { theme } = useTheme();

  return (
    <div className={cn(
        "min-h-screen font-sans selection:bg-purple-500/30 transition-colors duration-500",
        theme === 'dark' 
          ? "bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white" 
          : "bg-gray-50 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 text-gray-900"
    )}>
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"></div>
      
      {/* Glow effects */}
      <div className={cn(
          "fixed top-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 transition-colors duration-500",
          theme === 'dark' ? "bg-purple-500/20" : "bg-purple-500/10"
      )}></div>
      <div className={cn(
          "fixed bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 transition-colors duration-500",
          theme === 'dark' ? "bg-blue-500/10" : "bg-blue-500/5"
      )}></div>

      <Sidebar activeCategory={activeCategory} onSelectCategory={onSelectCategory} />
      
      <main className="ml-64 p-8 min-h-screen relative z-10">
        <div className="max-w-7xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
