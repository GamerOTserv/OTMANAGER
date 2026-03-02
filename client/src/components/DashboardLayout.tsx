import { ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface NavItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface DashboardLayoutProps {
  children: ReactNode;
  navItems: NavItem[];
  activeNav: string;
  onNavChange: (id: string) => void;
}

export default function DashboardLayout({
  children,
  navItems,
  activeNav,
  onNavChange,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sidebarWidth = sidebarOpen ? 'w-64' : 'w-0';
  const isActive = (id: string) => activeNav === id;

  return (
    <div className="flex h-screen bg-background">
      <aside className={`${sidebarWidth} bg-white border-r border-border transition-all duration-300 overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold text-primary font-mono">DASHBOARD</h1>
          <p className="text-xs text-muted-foreground mt-1">Monitoramento & IA</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => {
            const active = isActive(item.id);
            const btnClass = active
              ? 'bg-primary text-primary-foreground font-semibold'
              : 'text-foreground hover:bg-secondary';

            return (
              <button
                key={item.id}
                onClick={() => onNavChange(item.id)}
                className={`w-full text-left px-4 py-3 rounded-md transition-all duration-200 flex items-center gap-3 ${btnClass}`}
              >
                {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">v1.0.0</p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen((s) => !s)}
            className="text-primary"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          <div className="flex-1 text-center">
            <h2 className="text-lg font-semibold text-foreground">
              Analise Tecnica - Projetos de Monitoramento e IA
            </h2>
          </div>
          <div className="w-10" />
        </header>

        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}

