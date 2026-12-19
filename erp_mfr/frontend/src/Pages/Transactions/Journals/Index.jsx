import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ journals, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [fromDate, setFromDate] = useState(filters.from_date || '');
    const [toDate, setToDate] = useState(filters.to_date || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('transactions/journals', { search, from_date: fromDate, to_date: toDate }, { preserveState: true });
    };

    const handleDelete = (voucherNumber) => {
        if (confirm(`Are you sure you want to delete Journal Voucher #${voucherNumber}? This will revert all associated account balances.`)) {
            router.delete(`transactions/journals/${voucherNumber}`);
        }
    };

    return (
        <AuthenticatedLayout title="Journal Vouchers"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Journal Vouchers (JV)</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Double-entry ledger adjustment register</p>
                    </div>
                    <Link href="transactions/journals/create"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg shadow-lg transition-all duration-200">
                        + New JV Entry
                    </Link>
                </div>
            }>
            <Head title="Journal Vouchers" />

            {/* Filters */}
            <form onSubmit={handleSearch} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-5 flex flex-wrap gap-3">
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search account, voucher #, narration..."
                    className="flex-1 min-w-[180px] rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 placeholder-gray-600" />
                <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
                    className="rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600" />
                <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
                    className="rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600" />
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors">Search</button>
            </form>

            {/* Table */}
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                            <tr>
                                <th className="px-4 py-3">Vch #</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Debited Accounts</th>
                                <th className="px-4 py-3">Credited Accounts</th>
                                <th className="px-4 py-3 text-right">Total Amount</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {journals.data.length === 0 ? (
                                <tr><td colSpan="6" className="px-4 py-12 text-center text-gray-500">
                                    <div className="flex flex-col items-center gap-2">
                                        <svg className="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>
                                        <p>No JVs found.</p>
                                        <Link href="transactions/journals/create" className="text-indigo-400 hover:text-indigo-300 text-sm">
                                            Create first Journal Voucher →</Link>
                                    </div>
                                </td></tr>
                            ) : journals.data.map(j => {
                                const debits = j.entries?.filter(e => e.dc_type === 'DR') || [];
                                const credits = j.entries?.filter(e => e.dc_type === 'CR') || [];
                                return (
                                    <tr key={j.voucher_number} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-4 py-3 font-semibold text-indigo-400">
                                            <Link href={`transactions/journals/${j.voucher_number}`} className="hover:underline">
                                                JV-{j.voucher_number}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3 text-gray-400">
                                            {new Date(j.voucher_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-4 py-3 text-gray-300">
                                            <div className="flex flex-col gap-1">
                                                {debits.map((d, index) => (
                                                    <div key={index} className="flex justify-between gap-2 max-w-xs">
                                                        <span className="truncate text-xs font-medium text-emerald-400">{d.account_name}</span>
                                                        <span className="text-xs text-gray-500">₹{parseFloat(d.amount).toFixed(2)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-gray-300">
                                            <div className="flex flex-col gap-1">
                                                {credits.map((c, index) => (
                                                    <div key={index} className="flex justify-between gap-2 max-w-xs">
                                                        <span className="truncate text-xs font-medium text-rose-400">{c.account_name}</span>
                                                        <span className="text-xs text-gray-500">₹{parseFloat(c.amount).toFixed(2)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold text-white">
                                            ₹{parseFloat(j.total_amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <Link href={`transactions/journals/${j.voucher_number}`}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-sky-400 hover:bg-sky-500/10 transition-colors" title="Print/View">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                </Link>
                                                <Link href={`transactions/journals/${j.voucher_number}/edit`}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors" title="Edit">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                </Link>
                                                <button onClick={() => handleDelete(j.voucher_number)}
                                                    className="p-1.5 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Delete">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {journals.meta && journals.meta.last_page > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700/50">
                        <p className="text-xs text-gray-500">Showing {journals.meta.from || journals.journals?.from || 0}–{journals.meta.to || journals.journals?.to || 0} of {journals.meta.total || journals.journals?.total || 0}</p>
                        <div className="flex gap-1">
                            {journals.links.map((link, i) => (
                                <Link key={i} href={link.url || '#'}
                                    className={`px-3 py-1 text-xs rounded-md transition-colors ${link.active ? 'bg-indigo-600 text-white' : link.url ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-200' : 'text-gray-700 cursor-not-allowed'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
