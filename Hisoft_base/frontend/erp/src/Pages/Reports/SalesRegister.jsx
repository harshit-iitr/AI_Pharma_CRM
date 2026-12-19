import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function SalesRegister({ invoices, returns, invoiceSummary, returnsSummary, filters }) {
    const [fromDate, setFromDate] = useState(filters.from_date || '');
    const [toDate, setToDate] = useState(filters.to_date || '');
    const [search, setSearch] = useState(filters.search || '');
    const [activeTab, setActiveTab] = useState('invoices');

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        router.get('/reports/sales-register', {
            from_date: fromDate,
            to_date: toDate,
            search: search,
        }, {
            preserveState: true,
        });
    };

    const handleClearFilters = () => {
        const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
        const lastDay = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().split('T')[0];
        setFromDate(firstDay);
        setToDate(lastDay);
        setSearch('');
        router.get('/reports/sales-register', {
            from_date: firstDay,
            to_date: lastDay,
            search: '',
        });
    };

    const currentData = activeTab === 'invoices' ? invoices : returns;
    const currentSummary = activeTab === 'invoices' ? invoiceSummary : returnsSummary;

    return (
        <AuthenticatedLayout
            title="Sales Register"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Sales Register</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Track invoices, credit returns, and sales metrics</p>
                </div>
            }
        >
            <Head title="Sales Register" />

            <div className="space-y-6">
                {/* Filters */}
                <form onSubmit={handleFilterSubmit} className="bg-gray-900/50 border border-gray-800/80 rounded-xl p-5 backdrop-blur-sm flex flex-wrap gap-4 items-end">
                    <div className="w-full md:w-auto flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Search Customer</label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Customer name..."
                            className="w-full bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="w-full md:w-auto">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">From Date</label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="w-full md:w-auto">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">To Date</label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5"
                        >
                            Apply Filters
                        </button>
                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                        >
                            Reset
                        </button>
                    </div>
                </form>

                {/* Metric Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Total Quantity</div>
                        <div className="text-xl font-bold text-white mt-1">{parseFloat(currentSummary.total_qty).toLocaleString()}</div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Gross Amount</div>
                        <div className="text-xl font-bold text-white mt-1">₹{parseFloat(currentSummary.gross_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Discount</div>
                        <div className="text-xl font-bold text-white mt-1">₹{parseFloat(currentSummary.discount_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Tax Amount</div>
                        <div className="text-xl font-bold text-white mt-1">₹{parseFloat(currentSummary.tax_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border-indigo-500/20">
                        <div className="text-xs text-indigo-400 uppercase font-semibold">Net Amount</div>
                        <div className="text-xl font-bold text-indigo-300 mt-1">₹{parseFloat(currentSummary.net_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-800">
                    <button
                        onClick={() => setActiveTab('invoices')}
                        className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
                            activeTab === 'invoices'
                                ? 'border-indigo-500 text-white'
                                : 'border-transparent text-gray-400 hover:text-gray-200'
                        }`}
                    >
                        Sales Invoices ({invoices.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('returns')}
                        className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
                            activeTab === 'returns'
                                ? 'border-indigo-500 text-white'
                                : 'border-transparent text-gray-400 hover:text-gray-200'
                        }`}
                    >
                        Sales Returns ({returns.length})
                    </button>
                </div>

                {/* Data Table */}
                <div className="bg-gray-900/30 border border-gray-800/80 rounded-xl overflow-hidden backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-800/80 bg-gray-950/40 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    <th className="py-3.5 px-4">Date</th>
                                    <th className="py-3.5 px-4">Bill No</th>
                                    <th className="py-3.5 px-4">Challan Ref</th>
                                    <th className="py-3.5 px-4">Customer Name</th>
                                    <th className="py-3.5 px-4 text-right">Quantity</th>
                                    <th className="py-3.5 px-4 text-right">Gross Amount</th>
                                    <th className="py-3.5 px-4 text-right">Discount</th>
                                    <th className="py-3.5 px-4 text-right">Tax</th>
                                    <th className="py-3.5 px-4 text-right">Net Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/60 text-sm text-gray-300">
                                {currentData.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" className="py-8 text-center text-gray-500">
                                            No register records found for the selected range.
                                        </td>
                                    </tr>
                                ) : (
                                    currentData.map((row) => (
                                        <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="py-3 px-4 whitespace-nowrap">
                                                {new Date(row.invoice_date).toLocaleDateString()}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-indigo-400">
                                                {row.invoice_number}
                                            </td>
                                            <td className="py-3 px-4 text-gray-500 whitespace-nowrap">
                                                {row.challan_number ? `Chl #${row.challan_number}` : '-'}
                                            </td>
                                            <td className="py-3 px-4 font-medium text-white truncate max-w-[200px]" title={row.customer_name}>
                                                {row.customer_name || 'N/A'}
                                            </td>
                                            <td className="py-3 px-4 text-right whitespace-nowrap">
                                                {parseFloat(row.total_quantity).toLocaleString()}
                                            </td>
                                            <td className="py-3 px-4 text-right whitespace-nowrap">
                                                ₹{parseFloat(row.gross_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="py-3 px-4 text-right text-gray-500 whitespace-nowrap">
                                                ₹{parseFloat(row.discount_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="py-3 px-4 text-right text-gray-500 whitespace-nowrap">
                                                ₹{parseFloat(row.tax_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="py-3 px-4 text-right font-semibold text-white whitespace-nowrap">
                                                ₹{parseFloat(row.net_amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
