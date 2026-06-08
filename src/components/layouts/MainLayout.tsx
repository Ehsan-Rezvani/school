import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { RouteGuard } from '../common/RouteGuard';

export default function MainLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <RouteGuard>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <Sidebar 
          isMobileOpen={isMobileSidebarOpen} 
          setIsMobileOpen={setIsMobileSidebarOpen} 
        />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Navbar onMenuClick={() => setIsMobileSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto bg-muted/20">
            <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </RouteGuard>
  );
}
