import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { menuItems, getHref } from './Sidebar';
import { useTheme } from '@/Contexts/ThemeContext';

export default function MobileNav() {
    const { url, props } = usePage();
    const user = props.auth.user;
    const { theme, toggleTheme } = useTheme();

    const [activeDrawer, setActiveDrawer] = useState(null); // null, 'Manufacturing', 'Transactions', 'Reports', 'Menu'

    const handleTabClick = (label) => {
        if (activeDrawer === label) {
            setActiveDrawer(null); // Toggle off
        } else {
            setActiveDrawer(label);
        }
    };

    const isGroupActive = (item) => {
        if (!item.children) return false;
        return item.children.some(child => url.includes(child.match));
    };

    const isItemActive = (item) => {
        if (item.children) return isGroupActive(item);
        if (item.routeName) {
            return url.startsWith('/' + item.routeName.replace('.', '/')) || route().current(item.routeName);
        }
        return false;
    };

    const renderDrawerContent = () => {
        if (!activeDrawer) return null;

        if (activeDrawer === 'Menu') {
            // Special Menu drawer (Masters, Theme, Logout)
            const mastersItem = menuItems.find(m => m.label === 'Masters');
            return (
                <div className="p-4 space-y-6">
                    <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Masters</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {mastersItem.children.map(child => (
                                <Link
                                    key={child.label}
                                    href={getHref(child)}
                                    onClick={() => setActiveDrawer(null)}
                                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                        url.includes(child.match)
                                            ? 'bg-indigo-500/20 text-indigo-400'
                                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                                    }`}
                                >
                                    {child.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Preferences</h3>
                        <button
                            onClick={toggleTheme}
                            className="w-full flex items-center justify-between px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl text-sm font-medium text-gray-300 transition-colors"
                        >
                            <span className="flex items-center gap-2">
                                {theme === 'dark' ? (
                                    <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                                ) : (
                                    <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                )}
                                Theme
                            </span>
                            <span className="text-gray-400">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                        </button>
                    </div>

                    <div className="border-t border-gray-800 pt-4 mt-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-200">{user?.name}</p>
                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                </div>
                            </div>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                            </Link>
                        </div>
                    </div>
                </div>
            );
        }

        // Standard dynamic menu drawer (Mfg, Trans, Rep)
        const item = menuItems.find(m => m.label === activeDrawer);
        if (!item || !item.children) return null;

        const isAdmin = user?.email === 'test@example.com' || (props.auth.roles && props.auth.roles.includes('Superadmin'));

        return (
            <div className="p-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{item.label}</h3>
                <div className="grid grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto pb-6 pr-1">
                    {item.children.filter(c => !c.hidden || isAdmin).map(child => (
                        <Link
                            key={child.label}
                            href={getHref(child)}
                            onClick={() => setActiveDrawer(null)}
                            className={`px-3 py-2.5 rounded-xl text-sm font-medium text-center transition-colors shadow-sm flex flex-col items-center justify-center gap-1 ${
                                url.includes(child.match)
                                    ? 'bg-indigo-600 text-white shadow-indigo-500/20'
                                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                        >
                            {child.label}
                        </Link>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <>
            {/* Drawer Backdrop Overlay */}
            {activeDrawer && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
                    onClick={() => setActiveDrawer(null)}
                />
            )}

            {/* Bottom Drawer */}
            <div className={`fixed bottom-16 left-0 right-0 bg-gray-900 border-t border-gray-800 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-40 md:hidden transition-transform duration-300 transform ${activeDrawer ? 'translate-y-0' : 'translate-y-full'}`}>
                {/* Pull indicator */}
                <div className="w-full flex justify-center py-2" onClick={() => setActiveDrawer(null)}>
                    <div className="w-12 h-1.5 bg-gray-700 rounded-full"></div>
                </div>
                {renderDrawerContent()}
            </div>

            {/* Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 w-full h-16 bg-gray-950/90 backdrop-blur-md border-t border-gray-800 z-50 md:hidden flex items-center justify-around px-2 pb-safe shadow-2xl print:hidden">
                
                {/* Home */}
                <Link
                    href={route('dashboard')}
                    onClick={() => setActiveDrawer(null)}
                    className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${route().current('dashboard') ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" /></svg>
                    <span className="text-[10px] font-medium">Home</span>
                </Link>

                {/* Manufacturing */}
                <button
                    onClick={() => handleTabClick('Manufacturing')}
                    className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeDrawer === 'Manufacturing' || (isGroupActive(menuItems.find(m => m.label === 'Manufacturing')) && !activeDrawer) ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    <span className="text-[10px] font-medium">Mfg</span>
                </button>

                {/* Transactions */}
                <button
                    onClick={() => handleTabClick('Transactions')}
                    className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeDrawer === 'Transactions' || (isGroupActive(menuItems.find(m => m.label === 'Transactions')) && !activeDrawer) ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                    <span className="text-[10px] font-medium">Trans</span>
                </button>

                {/* Reports */}
                <button
                    onClick={() => handleTabClick('Reports')}
                    className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeDrawer === 'Reports' || (isGroupActive(menuItems.find(m => m.label === 'Reports')) && !activeDrawer) ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    <span className="text-[10px] font-medium">Reports</span>
                </button>

                {/* Menu (More) */}
                <button
                    onClick={() => handleTabClick('Menu')}
                    className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeDrawer === 'Menu' || (isGroupActive(menuItems.find(m => m.label === 'Masters')) && !activeDrawer) ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    <span className="text-[10px] font-medium">Menu</span>
                </button>

            </nav>
        </>
    );
}
