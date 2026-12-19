import { Link, usePage, router } from '@inertiajs/react';
import { useState } from 'react';
import { useTheme } from '@/Contexts/ThemeContext';

export const menuItems = [
    {
        label: 'Dashboard',
        routeName: 'dashboard',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
            </svg>
        ),
    },
    {
        label: 'Manufacturing',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        ),
        children: [
            { label: 'Stock-In Cloth', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cloth' }, match: 'type=cloth' },
            { label: 'Issue to Cutting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cutting' }, match: 'type=cutting' },
            { label: 'Received from Cutting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_cutting' }, match: 'type=rec_cutting' },
            { label: 'Issue for Stitch', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'stitching' }, match: 'type=stitching' },
            { label: 'Received from Stitching', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_stitching' }, match: 'type=rec_stitching' },
            { label: 'Issue for Press', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'pressing' }, match: 'type=pressing' },
            { label: 'Receive from Pressed', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_pressing' }, match: 'type=rec_pressing' },
            { label: 'Issue for Packing', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'packing' }, match: 'type=packing' },
            { label: 'Receive from Packed', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'rec_packing' }, match: 'type=rec_packing' },
            { label: 'Stock-In Ready', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'ready' }, match: 'type=ready' },
            { label: 'Wastage Pieces', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'wastage' }, match: 'type=wastage', hidden: true },
            { label: 'Wastage Sale', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'wastage_sale' }, match: 'type=wastage_sale', hidden: true },
            { label: 'GR of Cloth Roll', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'cloth_roll_gr' }, match: 'type=cloth_roll_gr', hidden: true },
            { label: 'MIX Item Shifting', routeName: 'manufacturing.stock-challans.index', routeParams: { type: 'mix_shifting' }, match: 'type=mix_shifting', hidden: true },
        ],
    },
    {
        label: 'Masters',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
        ),
        children: [
            { label: 'Accounts', routeName: 'masters.accounts.index', match: '/masters/accounts' },
            { label: 'Account Types', routeName: 'masters.account-types.index', match: '/masters/account-types' },
            { label: 'Items', routeName: 'masters.items.index', match: '/masters/items' },
            { label: 'Colours', routeName: 'masters.colors.index', match: '/masters/colors' },
            { label: 'Sizes', routeName: 'masters.sizes.index', match: '/masters/sizes' },
            { label: 'Categories', routeName: 'masters.categories.index', match: '/masters/categories' },
        ],
    },
    {

        label: 'Transactions',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
        ),
        children: [
            { label: 'Sales Challan Entry', routeName: 'sales.challans.index', match: '/sales/challans', hidden: true },
            { label: 'Invoice Entry', routeName: 'sales.invoices.index', match: '/sales/invoices', hidden: true },
            { label: 'L/R Detail Entry', routeName: 'sales.challans.lr-entry', match: '/sales/challans/lr-entry', hidden: true },
            { label: 'Sales Return Entry', routeName: 'sales.returns.index', match: '/sales/returns', hidden: true },
            { label: 'Cash Receipt (Bill)', routeName: 'transactions.vouchers.index', routeParams: { type: 'cash_receipt' }, match: 'type=cash_receipt', hidden: true },
            { label: 'Cash Payment (Bill)', routeName: 'transactions.vouchers.index', routeParams: { type: 'cash_payment' }, match: 'type=cash_payment', hidden: true },
            { label: 'Bank Deposit (Bill)', routeName: 'transactions.vouchers.index', routeParams: { type: 'bank_deposit' }, match: 'type=bank_deposit', hidden: true },
            { label: 'Bank Withdrawal (Bill)', routeName: 'transactions.vouchers.index', routeParams: { type: 'bank_withdrawal' }, match: 'type=bank_withdrawal', hidden: true },
            { label: 'Cash Entry (Normal)', routeName: 'transactions.vouchers.index', routeParams: { type: 'cash_normal' }, match: 'type=cash_normal' },
            { label: 'Bank Entry (Normal)', routeName: 'transactions.vouchers.index', routeParams: { type: 'bank_normal' }, match: 'type=bank_normal' },
            { label: 'Journal Voucher (JV)', routeName: 'transactions.journals.index', match: '/transactions/journals', hidden: true },
            { label: 'Purchase Entry', routeName: 'purchases.index', match: '/purchases/bills' },
        ],

    },
    {
        label: 'Reports',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        children: [
            { label: 'Sales Register', routeName: 'reports.sales-register', match: '/reports/sales-register' },
            { label: 'Finished Goods Stock', routeName: 'reports.finished-goods-stock', match: '/reports/finished-goods-stock' },
            { label: 'Cloth Stock', routeName: 'reports.cloth-stock', match: '/reports/cloth-stock' },
            { label: 'Account Ledgers', routeName: 'reports.accounts', match: '/reports/accounts' },
            { label: 'Mfg Ledger', routeName: 'reports.manufacturing-accounts', match: '/reports/manufacturing' },
            { label: 'Trial Balance', routeName: 'reports.trial-balance', match: '/reports/trial-balance' },
            { label: 'Profit & Loss', routeName: 'reports.profit-and-loss', match: '/reports/profit-and-loss' },
            { label: 'Balance Sheet', routeName: 'reports.balance-sheet', match: '/reports/balance-sheet' },
            { label: 'GST Report', routeName: 'reports.gst-report', match: '/reports/gst-report' },
            { label: 'Commissions', routeName: 'reports.commissions', match: '/reports/commissions' },
        ],
    },
    {
        label: 'Superadmin',
        requiredRole: 'Superadmin',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        ),
        children: [
            { label: 'User Approvals', routeName: 'admin.users.index', match: '/admin/users' },
            { label: 'Companies', routeName: 'admin.companies.index', match: '/admin/companies' },
            { label: 'Menu Permissions', routeName: 'admin.menu-permissions.index', match: '/admin/menu-permissions' },
        ],
    },
];

export const getPermissionKey = (item) => {
    if (item.permissionKey) return item.permissionKey;
    if (item.routeParams && item.routeParams.type) {
        return `${item.routeName}.${item.routeParams.type}`;
    }
    return item.routeName;
};

export const getHref = (item) => {
    if (item.routeName) {
        try {
            return route(item.routeName, item.routeParams || {});
        } catch (e) {
            console.error(`Route generation failed for ${item.routeName}`, e);
            return '#';
        }
    }
    return item.href || '#';
};

function SidebarGroup({ item, collapsed }) {
    const [open, setOpen] = useState(false);
    const { url, props } = usePage();
    const user = props.auth.user;

    const isChildActive = item.children?.some(
        (child) => url.includes(child.match)
    );

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isChildActive
                    ? 'bg-indigo-500/20 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
            >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && (
                    <>
                        <span className="flex-1 text-left">{item.label}</span>
                        <svg
                            className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </>
                )}
            </button>
            {!collapsed && open && (
                <div className="ml-4 mt-1 space-y-0.5 border-l border-slate-200 dark:border-gray-700/50 pl-3">
                    {item.children.filter((child) => {
                        const isAdmin = user?.email === 'test@example.com' || (props.auth.roles && props.auth.roles.includes('Superadmin'));

                        // Check if it's explicitly allowed in props.auth.allowed_menus
                        if (props.auth.allowed_menus && props.auth.allowed_menus.length > 0) {
                            if (isAdmin && item.label === 'Superadmin') return true;
                            const permKey = getPermissionKey(child);
                            return props.auth.allowed_menus.includes(permKey);
                        }

                        if (isAdmin) return true;

                        return !child.hidden;
                    }).map((child) => {
                        const href = getHref(child);
                        const active = url.includes(child.match);
                        return (
                            <Link
                                key={child.label}
                                href={href}
                                className={`block px-3 py-1.5 rounded-md text-sm transition-all duration-150 ${active
                                    ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 font-medium'
                                    : 'text-gray-500 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                                    }`}
                            >
                                {child.label}
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function Sidebar({ collapsed, setCollapsed }) {
    const { url, props } = usePage();
    const user = props.auth.user;
    const { theme, toggleTheme } = useTheme();

    return (
        <aside
            className={`hidden md:flex fixed left-0 top-0 h-screen bg-white dark:bg-gray-950 border-r border-slate-200/70 dark:border-gray-800/50 flex-col transition-all duration-300 z-40 print:hidden ${collapsed ? 'w-16' : 'w-64'
                }`}
        >
            {/* Logo / Brand */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200/70 dark:border-gray-800/50">
                {!collapsed && (
                    <Link href={route('dashboard')} className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                            Hi
                        </div>
                        <span className="text-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                            HiSoft ERP
                        </span>
                    </Link>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1.5 rounded-lg text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {collapsed ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
                {menuItems.filter(item => {
                    const isAdmin = user?.email === 'test@example.com' || (props.auth.roles && props.auth.roles.includes('Superadmin'));

                    // Always show dashboard
                    if (item.routeName === 'dashboard') return true;
                    // Hide everything else if not approved (unless admin)
                    if (!isAdmin && user?.approval_status !== 'approved') return false;
                    // Check role requirements
                    if (item.requiredRole && !isAdmin && !(props.auth.roles && props.auth.roles.includes(item.requiredRole))) {
                        return false;
                    }

                    // For top-level items without children (and not dashboard)
                    if (!item.children && item.routeName) {
                        const permKey = getPermissionKey(item);
                        if (props.auth.allowed_menus && props.auth.allowed_menus.length > 0) {
                            if (isAdmin && item.label === 'Superadmin') return true;
                            return props.auth.allowed_menus.includes(permKey);
                        }
                        if (!isAdmin && props.auth.allowed_menus && props.auth.allowed_menus.length > 0) {
                            return props.auth.allowed_menus.includes(permKey);
                        }
                    }

                    // If it has children, only show the group if at least one child is visible
                    if (item.children) {
                        if (props.auth.allowed_menus && props.auth.allowed_menus.length > 0) {
                            if (isAdmin && item.label === 'Superadmin') return true;
                            const visibleChildren = item.children.filter(child => {
                                const permKey = getPermissionKey(child);
                                return props.auth.allowed_menus.includes(permKey);
                            });
                            if (visibleChildren.length === 0) return false;
                        } else {
                            if (!isAdmin) {
                                // If no custom allowed menus set up, fallback to default hidden logic
                                const visibleChildren = item.children.filter(child => !child.hidden);
                                if (visibleChildren.length === 0) return false;
                            }
                        }
                    }

                    return true;
                }).map((item) => {
                    if (item.children) {
                        return <SidebarGroup key={item.label} item={item} collapsed={collapsed} />;
                    }
                    const active = item.routeName
                        ? url.startsWith('/' + item.routeName.replace('.', '/')) || route().current(item.routeName)
                        : false;
                    return (
                        <Link
                            key={item.label}
                            href={getHref(item)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${active
                                ? 'bg-indigo-500/20 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-200'
                                }`}
                        >
                            <span className="flex-shrink-0">{item.icon}</span>
                            {!collapsed && <span>{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* User footer */}
            <div className="border-t border-slate-200/70 dark:border-gray-800/50 p-3 space-y-2">

                {/* Superadmin Company Selector */}
                {user?.roles?.includes('Superadmin') && props.auth.companies && !collapsed && (
                    <div className="px-2 pb-2 border-b border-gray-200/50 dark:border-gray-800/50">
                        <label className="block text-[10px] uppercase font-semibold text-gray-400 mb-1">Viewing Context</label>
                        <select
                            value={props.auth.active_company_id || ''}
                            onChange={(e) => {
                                router.post(route('set-active-company'), { company_id: e.target.value }, { preserveScroll: true });
                            }}
                            className="w-full text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-300 rounded-md py-1.5 px-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option value="">All Companies (Global)</option>
                            {props.auth.companies.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                )}

                {/* ── Theme Toggle ── */}
                <button
                    id="theme-toggle"
                    onClick={toggleTheme}
                    title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    className={`flex items-center gap-3 w-full px-2 py-2 rounded-lg transition-all duration-200 text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 ${collapsed ? 'justify-center' : ''
                        }`}
                >
                    {/* Toggle pill */}
                    <div
                        className={`relative flex-shrink-0 w-10 h-5 rounded-full transition-colors duration-300 ${theme === 'light'
                            ? 'bg-amber-200 border border-amber-300'
                            : 'bg-indigo-900/60 border border-indigo-700/50'
                            }`}
                    >
                        {/* Thumb */}
                        <div
                            className={`absolute top-0.5 w-4 h-4 rounded-full shadow-md flex items-center justify-center transition-all duration-300 ${theme === 'light'
                                ? 'left-5 bg-amber-400'
                                : 'left-0.5 bg-indigo-400'
                                }`}
                        >
                            {theme === 'light' ? (
                                /* Sun icon */
                                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                /* Moon icon */
                                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                </svg>
                            )}
                        </div>
                    </div>

                    {/* Label (hidden when collapsed) */}
                    {!collapsed && (
                        <span className="text-xs font-medium">
                            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                        </span>
                    )}
                </button>

                {/* User info row */}
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 dark:text-gray-300 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-600 truncate">{user?.email}</p>
                        </div>
                    )}
                    {!collapsed && (
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="p-1.5 rounded-lg text-gray-500 dark:text-gray-600 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            title="Log out"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                        </Link>
                    )}
                </div>
            </div>
        </aside>
    );
}
