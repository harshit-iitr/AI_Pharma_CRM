import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SaleEntryIndex({ auth, sales }) {
    const handleDelete = (id) => {
        if (!confirm('Delete this sale? Stock quantities will be restored.')) return;
        router.delete(route('manufacturing.sale-entry.destroy', id));
    };

    const badgeColor = (type) => {
        if (type === 'cash')     return 'bg-emerald-900/40 text-emerald-400 border-emerald-800/50';
        if (type === 'credit')   return 'bg-blue-900/40 text-blue-400 border-blue-800/50';
        if (type === 'delivery') return 'bg-amber-900/40 text-amber-400 border-amber-800/50';
        return 'bg-gray-800 text-gray-400';
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Sale Entry — Manufacturing" />

            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">
                            <span className="text-indigo-400">Sale</span> Entry List
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">All manufacturing sales from ready stock</p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href={route('manufacturing.sale-entry.stock-report')}
                            className="px-4 py-2 bg-emerald-600/20 border border-emerald-600/40 rounded-lg text-sm text-emerald-400 hover:bg-emerald-600/30 transition-all font-semibold"
                        >
                            📊 Stock Report
                        </Link>
                        <Link
                            href={route('manufacturing.sale-entry.create')}
                            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20"
                        >
                            + New Sale
                        </Link>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 backdrop-blur-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-900/60 text-gray-400 text-xs uppercase tracking-wider">
                                <tr className="border-b border-gray-700/50">
                                    <th className="px-4 py-3">Invoice No</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Customer</th>
                                    <th className="px-4 py-3">Type</th>
                                    <th className="px-4 py-3 text-center">Total Qty</th>
                                    <th className="px-4 py-3 text-right">Net Amount</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/40 text-gray-300">
                                {sales.data && sales.data.length > 0 ? sales.data.map(sale => (
                                    <tr key={sale.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-4 py-3 font-mono font-bold text-indigo-400">
                                            #{sale.invoice_number}
                                        </td>
                                        <td className="px-4 py-3 text-gray-400">
                                            {new Date(sale.invoice_date).toLocaleDateString('en-IN')}
                                        </td>
                                        <td className="px-4 py-3 font-medium">
                                            {sale.customer_name || '—'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-0.5 rounded-full text-xs border font-semibold capitalize ${badgeColor(sale.sale_type)}`}>
                                                {sale.sale_type}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-center font-mono">{sale.total_quantity}</td>
                                        <td className="px-4 py-3 text-right font-mono font-bold text-emerald-400">
                                            ₹{Number(sale.net_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2 justify-center">
                                                <Link href={route('manufacturing.sale-entry.show', sale.id)}
                                                    className="px-3 py-1 bg-indigo-600/20 border border-indigo-600/40 rounded text-xs text-indigo-400 hover:bg-indigo-600/30 transition-all">
                                                    View
                                                </Link>
                                                <button onClick={() => handleDelete(sale.id)}
                                                    className="px-3 py-1 bg-red-600/20 border border-red-600/40 rounded text-xs text-red-400 hover:bg-red-600/30 transition-all">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={7} className="py-16 text-center text-gray-600">
                                            No sales recorded yet.{' '}
                                            <Link href={route('manufacturing.sale-entry.create')} className="text-indigo-500 underline">
                                                Create first sale
                                            </Link>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {sales.last_page > 1 && (
                        <div className="px-4 py-3 border-t border-gray-700/50 flex gap-2 justify-end">
                            {sales.links.map((link, i) => (
                                link.url ? (
                                    <Link key={i} href={link.url}
                                        className={`px-3 py-1 rounded text-xs ${link.active
                                            ? 'bg-indigo-600 text-white font-bold'
                                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }} />
                                ) : (
                                    <span key={i} className="px-3 py-1 rounded text-xs text-gray-600"
                                        dangerouslySetInnerHTML={{ __html: link.label }} />
                                )
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
