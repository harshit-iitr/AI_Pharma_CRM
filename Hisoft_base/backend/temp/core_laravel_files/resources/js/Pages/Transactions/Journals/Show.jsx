import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ voucher_number, voucher_date, entries, total_amount }) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <AuthenticatedLayout title={`Journal Voucher #${voucher_number}`}
            header={
                <div className="flex items-center justify-between no-print">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-md">
                            JV
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Journal Voucher — #{voucher_number}</h2>
                            <p className="text-sm text-gray-500 mt-0.5">
                                {new Date(voucher_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={handlePrint}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg shadow-lg transition-all duration-200">
                            Print JV
                        </button>
                        <Link href="/transactions/journals"
                            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors">
                            ← Back
                        </Link>
                    </div>
                </div>
            }>
            <Head title={`Journal Voucher #${voucher_number}`} />

            {/* Print friendly block */}
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 shadow-xl max-w-4xl mx-auto print:bg-white print:text-black print:border-0 print:shadow-none print:p-0 print:m-0">
                {/* Print Header */}
                <div className="hidden print:block border-b-2 border-gray-300 pb-4 mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold uppercase tracking-wide">Journal Voucher</h1>
                            <p className="text-sm text-gray-600">Company JV Adjustment Ledger</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold">Voucher No: JV-{voucher_number}</p>
                            <p className="text-sm text-gray-600">Date: {new Date(voucher_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>

                {/* Meta details */}
                <div className="grid grid-cols-2 gap-4 mb-6 print:mb-4">
                    <div className="bg-gray-900/40 p-4 border border-gray-800 rounded-lg print:border-gray-300 print:bg-gray-50">
                        <span className="text-xs text-gray-500 block uppercase font-semibold">Voucher Number</span>
                        <span className="text-base font-semibold text-white print:text-black">JV-{voucher_number}</span>
                    </div>
                    <div className="bg-gray-900/40 p-4 border border-gray-800 rounded-lg print:border-gray-300 print:bg-gray-50">
                        <span className="text-xs text-gray-500 block uppercase font-semibold">Voucher Date</span>
                        <span className="text-base font-semibold text-white print:text-black">
                            {new Date(voucher_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                        </span>
                    </div>
                </div>

                {/* Ledger Entries Table */}
                <div className="border border-gray-700/50 rounded-xl overflow-hidden print:border-gray-300">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-950 text-xs uppercase tracking-wider text-gray-400 border-b border-gray-700/50 print:bg-gray-100 print:text-gray-700 print:border-gray-300">
                            <tr>
                                <th className="px-4 py-3">Account Details</th>
                                <th className="px-4 py-3 text-right">Debit (DR)</th>
                                <th className="px-4 py-3 text-right">Credit (CR)</th>
                                <th className="px-4 py-3">Narration</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800 print:divide-gray-300">
                            {entries.map((entry, index) => (
                                <tr key={entry.id || index} className="hover:bg-white/[0.01] transition-colors print:bg-transparent">
                                    <td className="px-4 py-4">
                                        <div className="font-semibold text-gray-200 print:text-black">{entry.account ? entry.account.name : entry.account_name}</div>
                                        {entry.account && (
                                            <div className="text-xs text-gray-500 print:text-gray-600">
                                                {entry.account.account_number} • {entry.account.head_name}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 text-right font-medium text-emerald-400 print:text-black">
                                        {entry.dc_type === 'DR' ? `₹${parseFloat(entry.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                                    </td>
                                    <td className="px-4 py-4 text-right font-medium text-rose-400 print:text-black">
                                        {entry.dc_type === 'CR' ? `₹${parseFloat(entry.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                                    </td>
                                    <td className="px-4 py-4 text-gray-400 print:text-black text-xs italic">
                                        {entry.narration || '—'}
                                    </td>
                                </tr>
                            ))}
                            {/* Totals Row */}
                            <tr className="bg-gray-900/50 font-bold border-t-2 border-gray-700/50 print:bg-gray-50 print:border-gray-300">
                                <td className="px-4 py-4 text-gray-300 print:text-black text-right uppercase tracking-wider text-xs">Total</td>
                                <td className="px-4 py-4 text-right text-emerald-400 print:text-black">
                                    ₹{parseFloat(total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-4 py-4 text-right text-rose-400 print:text-black">
                                    ₹{parseFloat(total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </td>
                                <td className="px-4 py-4 text-gray-500 print:text-transparent">—</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Print Signatures */}
                <div className="hidden print:grid grid-cols-2 gap-12 mt-16 pt-8 border-t border-gray-200">
                    <div className="text-center">
                        <div className="border-b border-gray-400 h-10 w-48 mx-auto"></div>
                        <p className="text-xs text-gray-500 mt-2 font-medium">Prepared By</p>
                    </div>
                    <div className="text-center">
                        <div className="border-b border-gray-400 h-10 w-48 mx-auto"></div>
                        <p className="text-xs text-gray-500 mt-2 font-medium">Authorized Signatory</p>
                    </div>
                </div>
            </div>

            {/* Custom print styles to override main design in print mode */}
            <style>{`
                @media print {
                    .no-print, nav, aside, header, footer, button, .flex-shrink-0 {
                        display: none !important;
                    }
                    body {
                        background: white !important;
                        color: black !important;
                    }
                    main {
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    .print\\:block {
                        display: block !important;
                    }
                    .print\\:grid {
                        display: grid !important;
                    }
                    .print\\:bg-white {
                        background-color: white !important;
                    }
                    .print\\:text-black {
                        color: black !important;
                    }
                    .print\\:bg-gray-50 {
                        background-color: #f9fafb !important;
                    }
                    .print\\:divide-gray-300 > :not([hidden]) ~ :not([hidden]) {
                        border-color: #d1d5db !important;
                    }
                    .print\\:border-gray-300 {
                        border-color: #d1d5db !important;
                    }
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
