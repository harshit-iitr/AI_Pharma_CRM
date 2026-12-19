import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ManufacturingAccountsList({ accounts, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('reports.manufacturing-accounts'), { search }, { preserveState: true, replace: true });
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const fmt = (n, d = 2) => parseFloat(n || 0).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

    return (
        <AuthenticatedLayout
            title="Manufacturing Ledger — Select Account"
            header={
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-white">Manufacturing Ledger</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Select an account to view their service &amp; payment statement</p>
                    </div>
                </div>
            }
        >
            <Head title="Manufacturing Ledger — Select Account" />

            <div className="space-y-5">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex gap-3">
                    <div className="flex-1 relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search by account name, number or group..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-700/60 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                        />
                    </div>
                    <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-500/20">
                        Search
                    </button>
                </form>

                {/* Accounts Grid */}
                <div className="bg-gray-900/40 border border-gray-800/60 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-800/80 bg-gray-950/50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    <th className="py-3.5 px-5">A/C #</th>
                                    <th className="py-3.5 px-5">Account Name</th>
                                    <th className="py-3.5 px-5">Group</th>
                                    <th className="py-3.5 px-5">City</th>
                                    <th className="py-3.5 px-5">Phone</th>
                                    <th className="py-3.5 px-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/40 text-sm text-gray-300">
                                {accounts.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="py-12 text-center text-gray-500">
                                            <svg className="w-10 h-10 mx-auto mb-3 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            No accounts found
                                        </td>
                                    </tr>
                                ) : accounts.data.map(acc => (
                                    <tr key={acc.id} className="hover:bg-white/[0.025] transition-colors group">
                                        <td className="py-3.5 px-5 font-mono text-xs text-indigo-400 font-bold">{acc.account_number}</td>
                                        <td className="py-3.5 px-5 font-semibold text-white">{acc.name}</td>
                                        <td className="py-3.5 px-5 text-gray-400">{acc.head_name || '—'}</td>
                                        <td className="py-3.5 px-5 text-gray-400">{acc.city || '—'}</td>
                                        <td className="py-3.5 px-5 text-gray-400 font-mono text-xs">{acc.phone || acc.mobile || '—'}</td>
                                        <td className="py-3.5 px-5 text-right">
                                            <Link
                                                href={route('reports.manufacturing-ledger', acc.id)}
                                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold rounded-lg transition-all border border-indigo-500/20 hover:border-transparent group-hover:bg-indigo-600/30"
                                            >
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                                View Ledger
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {accounts.last_page > 1 && (
                        <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-800/60 bg-gray-950/20">
                            <p className="text-xs text-gray-500">
                                Showing {accounts.from}–{accounts.to} of {accounts.total} accounts
                            </p>
                            <div className="flex gap-1.5">
                                {accounts.links.map((link, i) => (
                                    <button
                                        key={i}
                                        onClick={() => link.url && handlePageChange(link.url)}
                                        disabled={!link.url}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                            link.active ? 'bg-indigo-600 text-white' :
                                            link.url ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-900 text-gray-600 cursor-not-allowed'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
