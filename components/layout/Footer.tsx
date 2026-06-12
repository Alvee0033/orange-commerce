import React from 'react';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Facebook, Youtube, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-32 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Brand */}
          <div className="space-y-6">
            <Link href={routes.home} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <h2 className="text-2xl font-heading font-extrabold text-white tracking-tighter">
                Orange <span className="text-primary">Commerce</span>
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              "Bangladesh's Smartest Shop" — Your one-stop destination for the latest smartphones, 
              laptops, and premium gadgets with official warranty and nationwide delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href={routes.about} className="hover:text-primary transition-colors underline-offset-4 hover:underline">About Us</Link></li>
              <li><Link href={routes.products} className="hover:text-primary transition-colors underline-offset-4 hover:underline">All Products</Link></li>
              <li><Link href={routes.offers} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Special Offers</Link></li>
              <li><Link href={routes.blog} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Latest News</Link></li>
              <li><Link href={routes.contact} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full"></span>
              Customer Service
            </h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href={routes.trackOrder} className="text-primary font-bold hover:underline underline-offset-4">Track Your Order</Link></li>
              <li><Link href={routes.shipping} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Shipping & Delivery</Link></li>
              <li><Link href={routes.returns} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Returns & Refund</Link></li>
              <li><Link href={routes.faq} className="hover:text-primary transition-colors underline-offset-4 hover:underline">FAQs</Link></li>
              <li><Link href={routes.privacy} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Privacy Policy</Link></li>
              <li><Link href={routes.terms} className="hover:text-primary transition-colors underline-offset-4 hover:underline">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full"></span>
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm">Subscribe to get latest updates and offers.</p>
            <div className="flex flex-col gap-3">
              <Input 
                placeholder="Your email address" 
                className="bg-white/5 border-white/10 text-white focus-visible:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary-dark w-full">Subscribe</Button>
            </div>
            <div className="pt-4 space-y-4 text-sm text-gray-400">
              <div className="flex gap-3">
                <MapPin className="text-primary flex-shrink-0" size={18} />
                <span>Bashundhara City, Level 5, Block B, Dhaka</span>
              </div>
              <div className="flex gap-3">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <span>+880 1234 567890</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © 2026 Orange Commerce. Bangladesh's Smartest Shop. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {/* Payment Icons Placeholder */}
            {['bKash', 'Nagad', 'Visa', 'MasterCard'].map((method) => (
              <div key={method} className="bg-white/5 px-3 py-1 rounded text-[10px] font-bold text-gray-400 uppercase tracking-widest border border-white/5">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
