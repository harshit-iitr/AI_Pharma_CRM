import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const colorMap = {
    emerald: { badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', btn: 'bg-emerald-600 hover:bg-emerald-500', amount: 'text-emerald-400' },
    red: { badge: 'bg-red-500/20 text-red-400 border-red-500/30', btn: 'bg-red-700 hover:bg-red-600', amount: 'text-red-400' },
    sky: { badge: 'bg-sky-500/20 text-sky-400 border-sky-500/30', btn: 'bg-sky-600 hover:bg-sky-500', amount: 'text-sky-400' },
    orange: { badge: 'bg-orange-500/20 text-orange-400 border-orange-500/30', btn: 'bg-orange-600 hover:bg-orange-500', amount: 'text-orange-400' },
    violet: { badge: 'bg-violet-500/20 text-violet-400 border-violet-500/30', btn: 'bg-violet-600 hover:bg-violet-500', amount: 'text-violet-400' },
    indigo: { badge: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30', btn: 'bg-indigo-600 hover:bg-indigo-500', amount: 'text-indigo-400' },
};

export default function Index({ vouchers, type, typeMeta, allTypes, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [fromDate, setFromDate] = useState(filters.from_date || '');
    const [toDate, setToDate] = useState(filters.to_date || '');
    const colors = colorMap[typeMeta.color] || colorMap.indigo;

    const switchType = (t) => router.get(route('transactions.vouchers.index'), { type: t });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('transactions.vouchers.index'), { type, search, from_date: fromDate, to_date: toDate }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Delete this voucher?')) router.delete(route('transactions.vouchers.destroy', id));
    };

    return (
        <AuthenticatedLayout title="Vouchers"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">{typeMeta.label}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Voucher register and entry</p>
                    </div>
                    <Link href={route('transactions.vouchers.create', { type })}
                        className={`px-4 py-2 ${colors.btn} text-white text-sm font-semibold rounded-lg shadow-lg transition-all duration-200`}>
                        + New Entry
                    </Link>
                </div>
            }>
            <Head title={typeMeta.label} />

            {/* Type tabs */}
            <div className="flex flex-wrap gap-2 mb-5">
                {Object.entries(allTypes).map(([t, meta]) => (
                    <button key={t} onClick={() => switchType(t)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${t === type ? `${colorMap[meta.color]?.badge} border-current` : 'text-gray-500 border-gray-700 hover:border-gray-600 hover:text-gray-300'
                            }`}>
                        {meta.label}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <form onSubmit={handleSearch} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-5 flex flex-wrap gap-3">
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search account, voucher #, bill #..."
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
                                <th className="px-4 py-3">Account</th>
                                <th className="px-4 py-3">Against Bill</th>
                                <th className="px-4 py-3 text-right">Amount</th>
                                <th className="px-4 py-3 text-right">Deductions</th>
                                <th className="px-4 py-3 text-right">Net Amount</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {vouchers.data.length === 0 ? (
                                <tr><td colSpan="8" className="px-4 py-12 text-center text-gray-500">
                                    <div className="flex flex-col items-center gap-2">
                                        <svg className="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>
                                        <p>No entries found.</p>
                                        <Link href={route('transactions.vouchers.create', { type })} className="text-indigo-400 hover:text-indigo-300 text-sm">
                                            Create first entry →</Link>
                                    </div>
                                </td></tr>
                            ) : vouchers.data.map(v => (
                                <tr key={v.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-4 py-3">
                                        <Link href={route('transactions.vouchers.show', v.id)} className="text-indigo-400 hover:text-indigo-300 font-medium">
                                            {typeMeta.prefix}-{v.voucher_number || v.id}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-3 text-gray-400">
                                        {new Date(v.voucher_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-4 py-3 text-gray-300">{v.account_name}</td>
                                    <td className="px-4 py-3 text-gray-500">{v.against_bill_no || '—'}</td>
                                    <td className="px-4 py-3 text-right text-gray-300">₹{parseFloat(v.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                    <td className="px-4 py-3 text-right text-gray-500">
                                        {parseFloat(v.discount_amount || 0) + parseFloat(v.goods_return_amount || 0) > 0
                                            ? `−₹${(parseFloat(v.discount_amount || 0) + parseFloat(v.goods_return_amount || 0)).toFixed(2)}`
                                            : '—'}
                                    </td>
                                    <td className={`px-4 py-3 text-right font-semibold ${colors.amount}`}>
                                        ₹{parseFloat(v.net_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Link href={route('transactions.vouchers.show', v.id)}
                                                className="p-1.5 rounded-md text-gray-500 hover:text-sky-400 hover:bg-sky-500/10 transition-colors" title="View">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            </Link>
                                            <button onClick={() => handleDelete(v.id)}
                                                className="p-1.5 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Delete">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {vouchers.last_page > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700/50">
                        <p className="text-xs text-gray-500">Showing {vouchers.from}–{vouchers.to} of {vouchers.total}</p>
                        <div className="flex gap-1">
                            {vouchers.links.map((link, i) => (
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
