import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

const quickLinks = [
    { label: 'Stock-In Cloth', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cloth' }, color: 'from-blue-500 to-cyan-500', icon: '🧵' },
    { label: 'Issue to Cutting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cutting' }, color: 'from-orange-500 to-amber-500', icon: '✂️' },
    { label: 'Received from Cutting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_cutting' }, color: 'from-indigo-500 to-purple-500', icon: '📥' },
    { label: 'Issue for Stitch', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'stitching' }, color: 'from-purple-500 to-pink-500', icon: '🪡' },
    { label: 'Received from Stitching', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_stitching' }, color: 'from-pink-500 to-rose-500', icon: '📥' },
    { label: 'Issue for Press', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'pressing' }, color: 'from-cyan-500 to-blue-500', icon: '♨️' },
    { label: 'Receive from Pressed', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_pressing' }, color: 'from-blue-500 to-indigo-500', icon: '📥' },
    { label: 'Issue for Packing', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'packing' }, color: 'from-violet-500 to-purple-500', icon: '📦' },
    { label: 'Receive from Packed', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_packing' }, color: 'from-purple-500 to-fuchsia-500', icon: '📥' },
    { label: 'Stock-In Ready', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'ready' }, color: 'from-emerald-500 to-green-500', icon: '📦' },
    { label: 'Wastage Pieces', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'wastage' }, color: 'from-red-500 to-rose-500', icon: '🗑️', hidden: true },
    { label: 'Wastage Sale', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'wastage_sale' }, color: 'from-red-400 to-orange-400', icon: '💰', hidden: true },
    { label: 'GR of Cloth Roll', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cloth_roll_gr' }, color: 'from-teal-500 to-cyan-500', icon: '📜', hidden: true },
    { label: 'MIX Item Shifting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'mix_shifting' }, color: 'from-indigo-500 to-violet-500', icon: '🔀', hidden: true },
];

const getHref = (link) => {
    try {
        return route(link.routeName, link.routeParams || {});
    } catch (e) {
        console.error(`Route generation failed for ${link.routeName}`, e);
        return '#';
    }
};

export default function Dashboard() {
    const { auth } = usePage().props;
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => setShowToast(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [showToast]);

    return (
        <AuthenticatedLayout
            title="Dashboard"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Dashboard</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Welcome to HiSoft Manufacturing ERP</p>
                </div>
            }
        >
            <Head title="Dashboard" />

            {auth.user.approval_status !== 'approved' ? (
                <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700 shadow-sm text-center relative overflow-hidden">
                    <h3 className="text-xl font-bold text-white mb-2">Account Status: {auth.user.approval_status.toUpperCase()}</h3>
                    <p className="text-gray-400 mb-6">
                        {auth.user.approval_status === 'rejected' 
                            ? 'Your registration request has been rejected.' 
                            : 'Thanks for signing up! Before getting started, you need to wait for an administrator to approve your account and assign your company.'}
                    </p>
                    
                    {auth.user.approval_status === 'pending' && (
                        <button 
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                            onClick={() => setShowToast(true)}
                        >
                            Send Request Reminder
                        </button>
                    )}
                </div>
            ) : (
                <>
                    {/* Manufacturing Quick access grid */}
                    <div className="mb-8">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Manufacturing — Quick Access</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {quickLinks.filter((link) => {
                                if (link.hidden) return false;
                                if (auth.allowed_menus && auth.allowed_menus.length > 0) {
                                    const permKey = link.permissionKey || (link.routeParams && link.routeParams.type ? `${link.routeName}.${link.routeParams.type}` : link.routeName);
                                    return auth.allowed_menus.includes(permKey);
                                }
                                return true;
                            }).map((link) => (
                                <Link
                                    key={link.label}
                                    href={getHref(link)}
                                    className="group relative bg-gray-800/50 rounded-xl border border-gray-700/50 p-5 hover:border-gray-600/50 transition-all duration-300 overflow-hidden"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                    <span className="text-2xl mb-3 block">{link.icon}</span>
                                    <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{link.label}</p>
                                    <svg className="absolute top-4 right-4 w-4 h-4 text-gray-700 group-hover:text-gray-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Transactions Quick access grid */}
                    <div className="mb-8">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Transactions — Quick Access</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Cash Entry (Normal)', routeName: 'transactions.vouchers.index', routeParams: { type: 'cash_normal' }, color: 'from-violet-500 to-purple-500', icon: '💵' },
                                { label: 'Bank Entry (Normal)', routeName: 'transactions.vouchers.index', routeParams: { type: 'bank_normal' }, color: 'from-indigo-500 to-blue-500', icon: '🏦' }
                            ].filter((link) => {
                                if (auth.allowed_menus && auth.allowed_menus.length > 0) {
                                    const permKey = link.permissionKey || (link.routeParams && link.routeParams.type ? `${link.routeName}.${link.routeParams.type}` : link.routeName);
                                    return auth.allowed_menus.includes(permKey);
                                }
                                return true;
                            }).map((link) => (
                                <Link
                                    key={link.label}
                                    href={getHref(link)}
                                    className="group relative bg-gray-800/50 rounded-xl border border-gray-700/50 p-5 hover:border-gray-600/50 transition-all duration-300 overflow-hidden"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                    <span className="text-2xl mb-3 block">{link.icon}</span>
                                    <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{link.label}</p>
                                    <svg className="absolute top-4 right-4 w-4 h-4 text-gray-700 group-hover:text-gray-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* Bottom Toast Notification */}
            {showToast && (
                <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
                    <div className="bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-medium">Request reminder sent successfully!</span>
                    </div>
                </div>
            )}

        </AuthenticatedLayout>
    );
}
