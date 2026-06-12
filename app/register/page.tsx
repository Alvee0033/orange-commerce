"use client";

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { routes } from '@/lib/routes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, Mail, ArrowRight, ArrowLeft, User } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000'}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });
      if (!res.ok) throw new Error('Registration failed');
      router.push(routes.account);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-shell min-h-screen flex items-center justify-center py-12 px-4 relative">
      {/* Floating Back Link */}
      <Link href={routes.home} className="absolute top-6 left-6 inline-flex items-center gap-2 text-xs font-extrabold text-zinc-650 hover:text-primary transition-colors cursor-pointer">
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <div className="admin-panel max-w-md w-full border-white/80 bg-white/88 shadow-[0_20px_70px_-34px_rgba(26,26,26,0.26)] backdrop-blur-md p-8 space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2 select-none">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center shadow-md shadow-primary/20 rotate-3">
              <span className="text-white font-extrabold text-lg -rotate-3">O</span>
            </div>
            <h1 className="text-lg font-heading font-black text-zinc-900 tracking-tight leading-none">
              Orange <span className="text-primary italic">Commerce</span>
            </h1>
          </div>
          <div className="space-y-1 mt-2">
            <h2 className="text-xl font-black text-zinc-900 tracking-tight">Create Account</h2>
            <p className="text-xs text-zinc-500 font-medium">Join Orange Commerce to track orders and save favorites</p>
          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={onSubmit} className="space-y-4">
          {/* Name Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">First Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
                <Input 
                  placeholder="First name" 
                  className="pl-9 h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Last Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
                <Input 
                  placeholder="Last name" 
                  className="pl-9 h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Email field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
              <Input 
                type="email" 
                placeholder="you@example.com" 
                className="pl-9 h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-wider text-zinc-400 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
              <Input 
                type="password" 
                placeholder="Min 8 characters" 
                className="pl-9 h-10 rounded-xl border border-zinc-250 bg-white/90 focus-visible:ring-primary text-xs font-bold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 rounded-lg p-2.5 text-center">
              <p className="text-[10px] text-red-650 font-black">{error}</p>
            </div>
          )}

          {/* Submit */}
          <Button 
            type="submit" 
            disabled={loading} 
            className="w-full h-11 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-primary/20 mt-2 cursor-pointer flex items-center justify-center gap-1.5"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            <ArrowRight size={12} />
          </Button>
        </form>

        {/* Social Login Section */}
        <div className="space-y-3 pt-2">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-150" />
            </div>
            <span className="relative bg-white/95 px-3 text-[9px] font-black text-zinc-400 uppercase tracking-widest">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              type="button"
              className="flex items-center justify-center gap-2 h-10 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-extrabold text-xs transition-all duration-200 cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5.04c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 1.68 14.96 1 12 1 7.35 1 3.4 3.67 1.48 7.56l3.75 2.91C6.11 7.22 8.82 5.04 12 5.04z"
                />
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.75 2.91c2.2-2.02 3.48-5 3.48-8.64z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.23 14.77c-.24-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27L1.48 7.32C.54 9.21 0 11.3 0 13.5s.54 4.29 1.48 6.18l3.75-2.91z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.24 0 5.97-1.09 7.96-2.96l-3.75-2.91c-1.16.78-2.65 1.25-4.21 1.25-3.18 0-5.89-2.18-6.77-5.43l-3.75 2.91C3.4 20.33 7.35 23 12 23z"
                />
              </svg>
              Google
            </button>
            
            <button 
              type="button"
              className="flex items-center justify-center gap-2 h-10 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-extrabold text-xs transition-all duration-200 cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>
        </div>

        {/* Footnote Link */}
        <div className="text-center pt-2 border-t border-zinc-100">
          <p className="text-xs text-zinc-500 font-bold">
            Already have an account?{' '}
            <Link href={routes.login} className="text-primary hover:underline font-black">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
