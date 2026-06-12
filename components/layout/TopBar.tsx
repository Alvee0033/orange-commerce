import React from 'react';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Phone, Mail } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-primary text-white py-2 px-4 text-sm hidden md:block">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>+880 1234 567890</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={14} />
            <span>info@orangecommerce.bd</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href={routes.trackOrder} className="hover:underline">Track Order</Link>
          <div className="flex items-center gap-4">
            <Link href={routes.login} className="hover:underline">Login</Link>
            <span className="opacity-50">|</span>
            <Link href={routes.register} className="hover:underline">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
