import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Compass, 
  Train, 
  PlusCircle, 
  ShoppingBag, 
  User,
  ShieldCheck
} from 'lucide-react';
import { useSelector } from 'react-redux';
import QuickPostModal from './QuickPostModal';

export default function MobileBottomNav() {
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [quickPostOpen, setQuickPostOpen] = useState(false);

  const isAdmin = ['admin', 'super_admin'].includes(user?.role);

  const navItems = [
    {
      label: 'Explore',
      path: '/explore',
      icon: Compass,
    },
    {
      label: 'Train Swap',
      path: '/trains',
      icon: Train,
      badge: 'Live',
    },
    {
      label: 'Post',
      icon: PlusCircle,
      isPrimaryAction: true,
    },
    {
      label: 'Buy & Sell',
      path: '/buy-sell',
      icon: ShoppingBag,
    },
    {
      label: isAuthenticated ? (isAdmin ? 'Admin' : 'Account') : 'Sign In',
      path: isAuthenticated ? (isAdmin ? '/admin' : '/dashboard') : '/login',
      icon: isAdmin ? ShieldCheck : User,
    },
  ];

  return (
    <>
      <nav 
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/90 dark:border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.path && (location.pathname === item.path || 
              (item.path !== '/' && location.pathname.startsWith(item.path)));

            if (item.isPrimaryAction) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setQuickPostOpen(true)}
                  className="flex flex-col items-center justify-center -mt-4 group focus:outline-none"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#0284c7] to-sky-400 text-white flex items-center justify-center shadow-md shadow-sky-500/30 group-active:scale-95 transition-transform duration-150">
                    <PlusCircle className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 mt-0.5">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-150 relative ${
                  isActive
                    ? 'text-[#0284c7] font-black'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 transition-transform duration-150 ${isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
                  {item.badge && (
                    <span className="absolute -top-1 -right-2 px-1 py-0.2 rounded-full bg-emerald-500 text-white text-[8px] font-black leading-none">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] tracking-tight mt-1 ${isActive ? 'font-extrabold text-[#0284c7]' : ''}`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-[#0284c7] mt-0.5" />
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      <QuickPostModal
        isOpen={quickPostOpen}
        onClose={() => setQuickPostOpen(false)}
      />
    </>
  );
}
