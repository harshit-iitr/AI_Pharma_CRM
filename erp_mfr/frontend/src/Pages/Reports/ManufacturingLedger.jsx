import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const MFG_TYPE_COLORS = {
    'Issue to Cutting':          { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20', dot: 'bg-orange-400' },
    'Received from Cutting':     { bg: 'bg-lime-500/10',   text: 'text-lime-400',   border: 'border-lime-500/20',   dot: 'bg-lime-400' },
    'Issue for Stitch':          { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20', dot: 'bg-violet-400' },
    'Received from Stitching':   { bg: 'bg-fuchsia-500/10', text: 'text-fuchsia-400', border: 'border-fuchsia-500/20', dot: 'bg-fuchsia-400' },
    'Issue for Press':           { bg: 'bg-sky-500/10',    text: 'text-sky-400',    border: 'border-sky-500/20',    dot: 'bg-sky-400' },
    'Receive from Pressed':      { bg: 'bg-cyan-500/10',   text: 'text-cyan-400',   border: 'border-cyan-500/20',   dot: 'bg-cyan-400' },
    'Issue for Packing':         { bg: 'bg-teal-500/10',   text: 'text-teal-400',   border: 'border-teal-500/20',   dot: 'bg-teal-400' },
    'Receive from Packed':       { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-400' },
};

const fmt = (n, d = 2) =>
    parseFloat(n || 0).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

const fmtDate = (d) => {
    if (!d) return '—';
    const dt = new Date(d);
    return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export default function ManufacturingLedger({ account, entries, openingBalance, closingBalance, summary, filters }) {
    const [fromDate, setFromDate] = useState(filters.from_date || '');
    const [toDate, setToDate]     = useState(filters.to_date || '');
    const [filterType, setFilterType] = useState('all'); // 'all' | 'service' | 'payment'

    const handleFilter = (e) => {
        e.preventDefault();
        router.get(route('reports.manufacturing-ledger', account.id), { from_date: fromDate, to_date: toDate }, { preserveState: true });
    };

    const filteredEntries = entries.filter(e => {
        if (filterType === 'service') return e.type === 'Service';
        if (filterType === 'payment') return e.type === 'Payment';
        return true;
    });

    const netBalance = closingBalance.amount;
    const isOwing    = closingBalance.type === 'DR'; // We owe them

    return (
        <AuthenticatedLayout
            title={`${account.name} — Manufacturing Ledger`}
            header={
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Link
                                href={route('reports.manufacturing-accounts')}
                                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                All Accounts
                            </Link>
                        </div>
                        <h2 className="text-xl font-bold text-white">{account.name}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            A/C #{account.account_number} · Manufacturing Ledger
                        </p>
                    </div>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-xl transition-colors print:hidden border border-gray-700/60"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print
                    </button>
                </div>
            }
        >
            <Head title={`${account.name} — Manufacturing Ledger`} />

            <div className="space-y-5">

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-900/50 border border-gray-800/60 rounded-2xl p-4 backdrop-blur-sm">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Opening Balance</p>
                        <p className={`text-xl font-bold font-mono ${openingBalance.type === 'DR' ? 'text-amber-400' : 'text-emerald-400'}`}>
                            ₹{fmt(openingBalance.amount)}
                        </p>
                        <p className={`text-xs mt-0.5 font-semibold ${openingBalance.type === 'DR' ? 'text-amber-500/70' : 'text-emerald-500/70'}`}>
                            {openingBalance.type === 'DR' ? 'Payable (We Owe)' : 'Receivable (They Owe)'}
                        </p>
                    </div>
                    <div className="bg-gray-900/50 border border-orange-500/15 rounded-2xl p-4 backdrop-blur-sm">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Services Billed</p>
                        <p className="text-xl font-bold font-mono text-orange-400">₹{fmt(summary.total_service)}</p>
                        <p className="text-xs mt-0.5 text-orange-500/70 font-semibold">{summary.challan_count} challans</p>
                    </div>
                    <div className="bg-gray-900/50 border border-emerald-500/15 rounded-2xl p-4 backdrop-blur-sm">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Payments Made</p>
                        <p className="text-xl font-bold font-mono text-emerald-400">₹{fmt(summary.total_payment)}</p>
                        <p className="text-xs mt-0.5 text-emerald-500/70 font-semibold">{summary.voucher_count} vouchers</p>
                    </div>
                    <div className={`border rounded-2xl p-4 backdrop-blur-sm ${
                        isOwing ? 'bg-red-900/20 border-red-500/25' : 'bg-emerald-900/20 border-emerald-500/25'
                    }`}>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Closing Balance</p>
                        <p className={`text-xl font-bold font-mono ${isOwing ? 'text-red-400' : 'text-emerald-400'}`}>
                            ₹{fmt(closingBalance.amount)}
                        </p>
                        <p className={`text-xs mt-0.5 font-semibold ${isOwing ? 'text-red-400/70' : 'text-emerald-400/70'}`}>
                            {isOwing ? '⚠ Balance Payable' : '✓ Balance Receivable'}
                        </p>
                    </div>
                </div>

                {/* Account Info + Filters */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 print:hidden">
                    {/* Account info */}
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-2xl p-4 backdrop-blur-sm">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Account Details</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <span className="text-gray-500 text-xs">Group</span>
                                <p className="text-white font-medium">{account.head_name || '—'}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-xs">City</span>
                                <p className="text-white font-medium">{account.city || '—'}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-xs">Phone</span>
                                <p className="text-white font-medium font-mono">{account.phone || account.mobile || '—'}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-xs">Address</span>
                                <p className="text-white font-medium truncate">{account.address_line_1 || '—'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Date filters */}
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-2xl p-4 backdrop-blur-sm">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Filter Period</h3>
                        <form onSubmit={handleFilter} className="flex flex-col gap-3">
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="text-xs text-gray-500 mb-1 block">From Date</label>
                                    <input
                                        type="date" value={fromDate}
                                        onChange={e => setFromDate(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-950/80 border border-gray-700/60 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500/60 transition-colors"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-xs text-gray-500 mb-1 block">To Date</label>
                                    <input
                                        type="date" value={toDate}
                                        onChange={e => setToDate(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-950/80 border border-gray-700/60 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500/60 transition-colors"
                                    />
                                </div>
                            </div>
                            <button type="submit"
                                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-500/20">
                                Load Statement
                            </button>
                        </form>
                    </div>
                </div>

                {/* Type Filter Tabs */}
                <div className="flex items-center gap-2 print:hidden">
                    <span className="text-xs text-gray-500 font-semibold mr-1">Show:</span>
                    {[
                        { id: 'all',     label: 'All Transactions', count: entries.length },
                        { id: 'service', label: 'Services Only',    count: summary.challan_count },
                        { id: 'payment', label: 'Payments Only',    count: summary.voucher_count },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setFilterType(tab.id)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                                filterType === tab.id
                                    ? 'bg-indigo-600 text-white border-indigo-500'
                                    : 'bg-gray-900/40 text-gray-400 border-gray-700/50 hover:bg-gray-800/60 hover:text-white'
                            }`}
                        >
                            {tab.label}
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                filterType === tab.id ? 'bg-white/20' : 'bg-gray-700/60'
                            }`}>{tab.count}</span>
                        </button>
                    ))}
                </div>

                {/* Ledger Table */}
                <div className="bg-gray-900/30 border border-gray-800/60 rounded-2xl overflow-hidden backdrop-blur-sm shadow-xl">

                    {/* Print header (hidden on screen) */}
                    <div className="hidden print:block p-6 border-b border-gray-200">
                        <h1 className="text-2xl font-bold text-black">{account.name} — Manufacturing Ledger</h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Period: {fmtDate(filters.from_date)} to {fmtDate(filters.to_date)} · A/C #{account.account_number}
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-gray-800/80 bg-gray-950/50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    <th className="py-3.5 px-4 whitespace-nowrap">Date</th>
                                    <th className="py-3.5 px-4">Type</th>
                                    <th className="py-3.5 px-4">Ref / Document</th>
                                    <th className="py-3.5 px-4">Narration / Details</th>
                                    <th className="py-3.5 px-4 text-right text-orange-400">Service (DR)</th>
                                    <th className="py-3.5 px-4 text-right text-emerald-400">Payment (CR)</th>
                                    <th className="py-3.5 px-4 text-right">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/40 text-gray-300">

                                {/* Opening Balance Row */}
                                <tr className="bg-indigo-950/20">
                                    <td className="py-3 px-4 text-xs text-gray-500 whitespace-nowrap">{fmtDate(filters.from_date)}</td>
                                    <td className="py-3 px-4">
                                        <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded text-xs font-bold">B/F</span>
                                    </td>
                                    <td className="py-3 px-4 font-semibold text-indigo-300 text-xs">Opening Balance</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">Balance carried forward as of {fmtDate(filters.from_date)}</td>
                                    <td className="py-3 px-4 text-right">—</td>
                                    <td className="py-3 px-4 text-right">—</td>
                                    <td className={`py-3 px-4 text-right font-bold font-mono text-sm ${openingBalance.type === 'DR' ? 'text-amber-400' : 'text-emerald-400'}`}>
                                        ₹{fmt(openingBalance.amount)}
                                        <span className={`ml-1 text-[10px] px-1 rounded ${openingBalance.type === 'DR' ? 'text-amber-500' : 'text-emerald-500'}`}>{openingBalance.type}</span>
                                    </td>
                                </tr>

                                {/* Transaction Rows */}
                                {filteredEntries.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="py-14 text-center text-gray-500">
                                            <svg className="w-10 h-10 mx-auto mb-3 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            No transactions found in this period.
                                        </td>
                                    </tr>
                                ) : filteredEntries.map((entry, idx) => {
                                    const isService = entry.type === 'Service';
                                    const typeStyle = isService
                                        ? (MFG_TYPE_COLORS[entry.type_label] || { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20', dot: 'bg-indigo-400' })
                                        : { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-400' };

                                    return (
                                        <tr key={idx} className={`hover:bg-white/[0.02] transition-colors ${isService ? 'border-l-2 border-l-orange-500/30' : 'border-l-2 border-l-emerald-500/30'}`}>
                                            <td className="py-3 px-4 whitespace-nowrap text-xs text-gray-400">
                                                {fmtDate(entry.date)}
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold border ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${typeStyle.dot}`} />
                                                    {entry.type_label}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 font-semibold text-white text-xs whitespace-nowrap">
                                                {entry.ref}
                                                {entry.challan_id && (
                                                    <Link
                                                        href={route('manufacturing.stock-challans.show', entry.challan_id)}
                                                        className="ml-2 text-indigo-400 hover:text-indigo-300 print:hidden"
                                                        title="View challan"
                                                    >
                                                        <svg className="inline w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                        </svg>
                                                    </Link>
                                                )}
                                            </td>
                                            <td className="py-3 px-4 text-gray-400 text-xs max-w-[260px]">
                                                <span title={entry.narration} className="line-clamp-2">{entry.narration || '—'}</span>
                                            </td>
                                            <td className="py-3 px-4 text-right font-mono font-semibold whitespace-nowrap">
                                                {isService ? (
                                                    <span className="text-orange-400">₹{fmt(entry.amount)}</span>
                                                ) : '—'}
                                            </td>
                                            <td className="py-3 px-4 text-right font-mono font-semibold whitespace-nowrap">
                                                {!isService ? (
                                                    <span className="text-emerald-400">₹{fmt(entry.amount)}</span>
                                                ) : '—'}
                                            </td>
                                            <td className="py-3 px-4 text-right font-mono font-bold whitespace-nowrap">
                                                <span className={entry.running_balance_type === 'DR' ? 'text-amber-300' : 'text-emerald-300'}>
                                                    ₹{fmt(entry.running_balance)}
                                                </span>
                                                <span className={`ml-1 text-[10px] px-1 py-0.5 rounded ${entry.running_balance_type === 'DR' ? 'text-amber-500' : 'text-emerald-500'}`}>
                                                    {entry.running_balance_type}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {/* Closing / Period Total Row */}
                                <tr className="bg-gray-950/50 border-t-2 border-gray-700/60 font-bold text-white">
                                    <td colSpan="4" className="py-4 px-4 text-right text-sm text-gray-400 font-semibold">
                                        Period Total:
                                    </td>
                                    <td className="py-4 px-4 text-right text-orange-400 font-mono">
                                        ₹{fmt(summary.total_service)}
                                    </td>
                                    <td className="py-4 px-4 text-right text-emerald-400 font-mono">
                                        ₹{fmt(summary.total_payment)}
                                    </td>
                                    <td className={`py-4 px-4 text-right font-mono text-base ${isOwing ? 'text-red-400' : 'text-emerald-400'}`}>
                                        ₹{fmt(closingBalance.amount)}
                                        <span className={`ml-1 text-xs px-1.5 py-0.5 rounded font-bold ${isOwing ? 'bg-red-500/15 text-red-400' : 'bg-emerald-500/15 text-emerald-400'}`}>
                                            {closingBalance.type}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer note */}
                <p className="text-center text-xs text-gray-600 print:hidden">
                    DR = Amount Payable to Account · CR = Amount Paid / Credit
                </p>
            </div>

            {/* Print-only styles */}
            <style>{`
                @media print {
                    body { background: white !important; color: black !important; }
                    table { border-collapse: collapse; }
                    th, td { border: 1px solid #e5e7eb; padding: 6px 10px; font-size: 11px; }
                    th { background: #f3f4f6; }
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
