import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen" style={{ marginLeft: '16rem' }}>
        <div className="max-w-7xl mx-auto px-10 py-12">
          {children}
        </div>
      </main>
    </div>
  );
};

