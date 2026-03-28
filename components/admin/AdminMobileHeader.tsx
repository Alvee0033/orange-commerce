"use client";

import React from 'react';
import Link from 'next/link';
import { Menu, Bell, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import AdminSidebar from './AdminSidebar';

const AdminMobileHeader = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="lg:hidden h-16 bg-white border-b border-border sticky top-0 z-50 px-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                        <button className="p-2 -ml-2 text-gray hover:text-primary transition-colors">
                            <Menu size={24} />
                        </button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-64 border-none">
                        <AdminSidebar isMobile onClose={() => setIsOpen(false)} />
                    </SheetContent>
                </Sheet>

                <Link href="/admin" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-white font-bold text-lg">O</span>
                    </div>
                    <span className="font-heading font-extrabold text-dark tracking-tighter text-lg">
                        Admin
                    </span>
                </Link>
            </div>

            <div className="flex items-center gap-2">
                <button className="p-2 text-gray hover:text-primary transition-colors">
                    <Search size={20} />
                </button>
                <button className="p-2 text-gray hover:text-primary transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
                </button>
            </div>
        </header>
    );
};

export default AdminMobileHeader;
