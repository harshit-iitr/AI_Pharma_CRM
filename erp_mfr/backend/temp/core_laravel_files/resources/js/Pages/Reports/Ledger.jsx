import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Ledger({ account, startingBalance, entries, filters }) {
    const [fromDate, setFromDate] = useState(filters.from_date || '');
    const [toDate, setToDate] = useState(filters.to_date || '');

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        router.get(`/reports/ledger/${account.id}`, {
            from_date: fromDate,
            to_date: toDate,
        }, {
            preserveState: true,
        });
    };

    // Calculate sum of DR and CR in range
    const totalDr = entries.reduce((acc, entry) => acc + (entry.dc_type === 'DR' ? entry.amount : 0), 0);
    const totalCr = entries.reduce((acc, entry) => acc + (entry.dc_type === 'CR' ? entry.amount : 0), 0);

    return (
        <AuthenticatedLayout
            title={`${account.name} - Ledger`}
            header={
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <Link href="/reports/accounts" className="text-sm text-indigo-400 hover:text-indigo-300">
                                &larr; Back to Accounts List
                            </Link>
                        </div>
                        <h2 className="text-xl font-bold text-white mt-1">General Ledger Statement</h2>
                        <p className="text-sm text-gray-500 mt-0.5">{account.name} (A/C: {account.account_number})</p>
                    </div>
                    <button
                        onClick={() => window.print()}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 print:hidden"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print Ledger
                    </button>
                </div>
            }
        >
            <Head title={`${account.name} - Ledger`} />

            <div className="space-y-6">
                {/* Account Details Panel */}
                <div className="bg-gray-900/50 border border-gray-800/80 rounded-xl p-5 backdrop-blur-sm grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">Account Group</div>
                        <div className="text-sm font-medium text-white mt-1">{account.head_name || '-'}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">City / Location</div>
                        <div className="text-sm font-medium text-white mt-1">{account.city || '-'}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">Contact Details</div>
                        <div className="text-sm font-medium text-white mt-1">{account.phone || account.mobile || '-'}</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 uppercase font-semibold">Address</div>
                        <div className="text-sm font-medium text-white mt-1 truncate max-w-[200px]" title={`${account.address_line_1} ${account.address_line_2 || ''}`}>
                            {account.address_line_1 || '-'}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <form onSubmit={handleFilterSubmit} className="bg-gray-900/30 border border-gray-800/60 rounded-xl p-5 backdrop-blur-sm flex flex-wrap gap-4 items-end print:hidden">
                    <div className="w-full md:w-auto">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Statement Date From</label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="w-full md:w-auto">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Statement Date To</label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                        Load Statement
                    </button>
                </form>

                {/* Ledger Table */}
                <div className="bg-gray-900/30 border border-gray-800/80 rounded-xl overflow-hidden backdrop-blur-sm shadow-md">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-800/80 bg-gray-950/40 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    <th className="py-3 px-4">Date</th>
                                    <th className="py-3 px-4">Document / Ref</th>
                                    <th className="py-3 px-4">Narration</th>
                                    <th className="py-3 px-4 text-right">Debit (DR)</th>
                                    <th className="py-3 px-4 text-right">Credit (CR)</th>
                                    <th className="py-3 px-4 text-right">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/60 text-sm text-gray-300">
                                {/* Starting Balance Row */}
                                <tr className="bg-gray-950/20">
                                    <td className="py-3 px-4 whitespace-nowrap text-gray-500">
                                        {new Date(fromDate).toLocaleDateString()}
                                    </td>
                                    <td className="py-3 px-4 font-semibold text-gray-400">
                                        B/F Balance
                                    </td>
                                    <td className="py-3 px-4 text-gray-500">
                                        Opening balance as of {new Date(fromDate).toLocaleDateString()}
                                    </td>
                                    <td className="py-3 px-4 text-right">-</td>
                                    <td className="py-3 px-4 text-right">-</td>
                                    <td className="py-3 px-4 text-right font-semibold text-indigo-400">
                                        ₹{parseFloat(startingBalance.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {startingBalance.type}
                                    </td>
                                </tr>

                                {/* Transaction Rows */}
                                {entries.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="py-8 text-center text-gray-500">
                                            No ledger transactions found in the selected period.
                                        </td>
                                    </tr>
                                ) : (
                                    entries.map((entry, idx) => (
                                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="py-3 px-4 whitespace-nowrap">
                                                {new Date(entry.date).toLocaleDateString()}
                                            </td>
                                            <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">
                                                {entry.ref}
                                            </td>
                                            <td className="py-3 px-4 text-gray-400 max-w-[250px] truncate" title={entry.narration}>
                                                {entry.narration || '-'}
                                            </td>
                                            <td className="py-3 px-4 text-right text-emerald-400 font-medium whitespace-nowrap">
                                                {entry.dc_type === 'DR' ? `₹${entry.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-'}
                                            </td>
                                            <td className="py-3 px-4 text-right text-orange-400 font-medium whitespace-nowrap">
                                                {entry.dc_type === 'CR' ? `₹${entry.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-'}
                                            </td>
                                            <td className="py-3 px-4 text-right font-semibold text-white whitespace-nowrap">
                                                ₹{parseFloat(entry.running_balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {entry.running_balance_type}
                                            </td>
                                        </tr>
                                    ))
                                )}

                                {/* Period Summary Row */}
                                <tr className="bg-gray-950/40 border-t-2 border-gray-800 font-bold text-white">
                                    <td colSpan="3" className="py-3 px-4 text-right text-gray-400">
                                        Period Transactions Total:
                                    </td>
                                    <td className="py-3 px-4 text-right text-emerald-400">
                                        ₹{totalDr.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td className="py-3 px-4 text-right text-orange-400">
                                        ₹{totalCr.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td className="py-3 px-4 text-right">
                                        ₹{entries.length > 0 ? entries[entries.length - 1].running_balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : startingBalance.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {entries.length > 0 ? entries[entries.length - 1].running_balance_type : startingBalance.type}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
