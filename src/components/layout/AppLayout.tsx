import { ReactNode, useState } from 'react';
import { Home, LayoutDashboard, Calendar as CalendarIcon, BarChart3, Settings, Plus, HeartHandshake } from 'lucide-react';
import { cn } from '../../lib/utils';
import LeadDetailSheet from '../features/LeadDetailSheet';
import { Lead } from '../../types';

interface AppLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: any) => void;
}

export default function AppLayout({ children, currentPage, onNavigate }: AppLayoutProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);

  const navItems = [
    { id: 'today', icon: Home, label: 'วันนี้' },
    { id: 'board', icon: LayoutDashboard, label: 'บอร์ด' },
    { id: 'calendar', icon: CalendarIcon, label: 'ปฏิทิน' },
    { id: 'stats', icon: BarChart3, label: 'สถิติ' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg-cream selection:bg-brand-light">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border-pastel bg-white h-full relative z-10 shadow-sm">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand to-peach flex items-center justify-center shadow-pastel text-white">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-peach">LeadLove</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-medium",
                currentPage === item.id 
                  ? "bg-brand/10 text-brand scale-[1.02]" 
                  : "text-text-sub hover:bg-gray-50 hover:text-text-main"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
          
          <div className="pt-8 pb-2">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">อื่นๆ</p>
          </div>
          
          <button
            onClick={() => onNavigate('settings')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-medium",
              currentPage === 'settings' 
                ? "bg-brand/10 text-brand scale-[1.02]" 
                : "text-text-sub hover:bg-gray-50 hover:text-text-main"
            )}
          >
            <Settings className="w-5 h-5" />
            ตั้งค่าระบบ
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto pb-20 md:pb-0 relative">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 py-6">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-border-pastel px-6 py-3 flex justify-between items-center z-40 pb-safe">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-200",
              currentPage === item.id ? "text-brand scale-110" : "text-gray-400 hover:text-text-main"
            )}
          >
            <item.icon className={cn("w-6 h-6", currentPage === item.id && "fill-brand/20")} strokeWidth={currentPage === item.id ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsAddOpen(true)}
        className="fixed bottom-20 md:bottom-8 right-4 md:right-8 w-14 h-14 bg-gradient-to-br from-brand to-peach rounded-full flex items-center justify-center text-white shadow-pastel hover:scale-110 transition-transform duration-200 z-50 group"
      >
        <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" strokeWidth={3} />
      </button>

      {/* Global Add Lead Modal */}
      {isAddOpen && (
        <LeadDetailSheet 
          isOpen={isAddOpen} 
          onClose={() => setIsAddOpen(false)} 
          leadId="new-col-1"
        />
      )}
    </div>
  );
}
