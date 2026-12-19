import Sidebar from '@/Components/Sidebar';
import MobileNav from '@/Components/MobileNav';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children, title }) {
    const [collapsed, setCollapsed] = useState(false);
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-gray-900 dark:bg-gray-900">
            <Head title={title} />
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            {/* Main content area */}
            <div
                className={`transition-all duration-300 ml-0 pb-20 md:pb-0 print:m-0 print:p-0 ${
                    collapsed ? 'md:ml-16' : 'md:ml-64'
                }`}
            >
                {/* Top header bar */}
                {header && (
                    <header className="sticky top-0 z-30 bg-gray-900/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-gray-800/50 print:hidden">
                        <div className="px-6 py-4">
                            {header}
                        </div>
                    </header>
                )}

                {/* Page content */}
                <main className="p-4 md:p-6 print:m-0 print:p-0">
                    {flash?.success && (
                        <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-center justify-between shadow-lg shadow-emerald-500/5">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="font-medium">{flash.success}</span>
                            </div>
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center justify-between shadow-lg shadow-red-500/5">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span className="font-medium">{flash.error}</span>
                            </div>
                        </div>
                    )}
                    {children}
                </main>
            </div>
            
            <MobileNav />
        </div>
    );
}
