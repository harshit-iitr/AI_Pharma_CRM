import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import { useState } from 'react';

export default function Index({ challans, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [saleType, setSaleType] = useState(filters.sale_type || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/sales/challans', { search, sale_type: saleType }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this sales bill?')) {
            router.delete(`/sales/challans/${id}`);
        }
    };

    const saleTypeLabel = (type) => {
        switch (type) {
            case 'CS': return 'Cash';
            case 'CR': return 'Credit';
            case 'CH': return 'Challan';
            default: return type;
        }
    };

    const saleTypeBadge = (type) => {
        const colors = {
            CS: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            CR: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            CH: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
        };
        return (
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${colors[type] || 'bg-gray-500/20 text-gray-400'}`}>
                {saleTypeLabel(type)}
            </span>
        );
    };

    return (
        <AuthenticatedLayout
            title="Sales Bills"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Sales Bill Register</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Manage delivery challans and sales bills</p>
                    </div>
                    <Link
                        href="/sales/challans/create"
                        className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-indigo-500/25 transition-all duration-200"
                    >
                        + New Sales Bill
                    </Link>
                </div>
            }
        >
            <Head title="Sales Bills" />

            {/* Filters */}
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-6 backdrop-blur-sm">
                <form onSubmit={handleSearch} className="flex items-center gap-4 flex-wrap">
                    <div className="flex-1 min-w-[200px]">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by customer, invoice #, challan #..."
                            className="w-full rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 placeholder-gray-600"
                        />
                    </div>
                    <select
                        value={saleType}
                        onChange={(e) => setSaleType(e.target.value)}
                        className="rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600"
                    >
                        <option value="">All Types</option>
                        <option value="CS">Cash</option>
                        <option value="CR">Credit</option>
                        <option value="CH">Delivery Challan</option>
                    </select>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                        Search
                    </button>
                </form>
            </div>

            {/* Table */}
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                            <tr>
                                <th className="px-4 py-3">Inv #</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Customer</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3 text-right">Items</th>
                                <th className="px-4 py-3 text-right">Qty</th>
                                <th className="px-4 py-3 text-right">Net Amount</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {challans.data.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-4 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center gap-2">
                                            <svg className="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            <p>No sales bills found.</p>
                                            <Link href="/sales/challans/create" className="text-indigo-400 hover:text-indigo-300 text-sm">
                                                Create your first sales bill →
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                challans.data.map((challan) => (
                                    <tr key={challan.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-4 py-3">
                                            <Link href={`/sales/challans/${challan.id}`} className="text-indigo-400 hover:text-indigo-300 font-medium">
                                                {challan.invoice_number}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3 text-gray-400">
                                            {new Date(challan.invoice_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-4 py-3 text-gray-300">{challan.customer_name || '—'}</td>
                                        <td className="px-4 py-3">{saleTypeBadge(challan.sale_type)}</td>
                                        <td className="px-4 py-3 text-right text-gray-400">{challan.items_count}</td>
                                        <td className="px-4 py-3 text-right text-gray-400">{parseFloat(challan.total_quantity).toFixed(0)}</td>
                                        <td className="px-4 py-3 text-right font-medium text-emerald-400">
                                            ₹{parseFloat(challan.net_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <Link
                                                    href={`/sales/challans/${challan.id}`}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-sky-400 hover:bg-sky-500/10 transition-colors"
                                                    title="View"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </Link>
                                                <Link
                                                    href={`/sales/challans/${challan.id}/edit`}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                                                    title="Edit"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(challan.id)}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                                    title="Delete"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {challans.last_page > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700/50">
                        <p className="text-xs text-gray-500">
                            Showing {challans.from}–{challans.to} of {challans.total}
                        </p>
                        <div className="flex gap-1">
                            {challans.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-3 py-1 text-xs rounded-md transition-colors ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : link.url
                                            ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                                            : 'text-gray-700 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
