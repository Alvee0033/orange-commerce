import React from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Bell, Search } from 'lucide-react';
import PageTransition from '@/components/admin/PageTransition';
import AdminMobileHeader from '@/components/admin/AdminMobileHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col lg:block">
      <AdminMobileHeader />
      <div className="hidden lg:block">
        <AdminSidebar />
      </div>
      <div className="lg:pl-64 flex-grow">
        {/* Admin Header - Desktop Only */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-border fixed top-0 right-0 left-64 z-30 px-6 hidden lg:flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search everything here..."
              className="w-full bg-muted/50 border border-transparent rounded-xl pl-10 pr-4 py-2 text-sm focus:border-primary focus:bg-white transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray hover:text-primary hover:bg-primary-light rounded-xl transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-border mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 p-1.5 pr-4 rounded-xl transition-all">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/20">
                JD
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-dark">John Doe</span>
                <span className="text-[10px] text-gray uppercase font-bold tracking-widest opacity-70">Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Admin Main Content */}
        <main className="p-4 md:p-8 lg:pt-24 mt-0 lg:mt-0">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
