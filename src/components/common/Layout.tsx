import type { ReactNode } from 'react';
import { BarChart3, Users, PlusCircle, Upload, TrendingUp } from 'lucide-react';

export type View = 'dashboard' | 'add' | 'bulk' | 'weekly' | 'detail';

interface Props {
  children: ReactNode;
  currentView: View;
  onNavigate: (view: View) => void;
  leadCount: number;
}

export function Layout({ children, currentView, onNavigate, leadCount }: Props) {
  const navItems: { view: View; label: string; icon: ReactNode }[] = [
    {
      view: 'dashboard',
      label: 'Dashboard',
      icon: <BarChart3 size={18} />,
    },
    {
      view: 'add',
      label: 'Add Lead',
      icon: <PlusCircle size={18} />,
    },
    {
      view: 'bulk',
      label: 'Bulk Import',
      icon: <Upload size={18} />,
    },
    {
      view: 'weekly',
      label: 'Weekly Summary',
      icon: <TrendingUp size={18} />,
    },
  ];

  return (
    <div className="min-h-screen bg-surface-secondary">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
                <Users size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-text-primary">
                  LinkedIn Signals
                </h1>
                <p className="text-xs text-text-muted">
                  Lead scoring for Humble Roots
                </p>
              </div>
            </div>
            <div className="text-sm text-text-secondary">
              <span className="font-medium">{leadCount}</span> lead
              {leadCount !== 1 ? 's' : ''} tracked
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => onNavigate(item.view)}
                className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  currentView === item.view
                    ? 'border-brand text-brand'
                    : 'border-transparent text-text-secondary hover:border-border hover:text-text-primary'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
