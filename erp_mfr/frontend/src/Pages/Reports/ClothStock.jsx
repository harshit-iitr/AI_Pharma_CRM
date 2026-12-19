import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ClothStock({ stock, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get('/reports/cloth-stock', { search }, { preserveState: true });
    };

    const handleClear = () => {
        setSearch('');
        router.get('/reports/cloth-stock', { search: '' });
    };

    return (
        <AuthenticatedLayout
            title="Cloth Stock Report"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Cloth Stock Register</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Track raw fabric meters received vs cut / issued</p>
                </div>
            }
        >
            <Head title="Cloth Stock Report" />

            <div className="space-y-6">
                {/* Search Form */}
                <form onSubmit={handleSearchSubmit} className="bg-gray-900/50 border border-gray-800/80 rounded-xl p-5 backdrop-blur-sm flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Filter by Fabric or Lot No.</label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="e.g. Cotton, 4282..."
                            className="w-full bg-gray-950/80 border border-gray-800/80 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            Filter
                        </button>
                        <button
                            type="button"
                            onClick={handleClear}
                            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                        >
                            Reset
                        </button>
                    </div>
                </form>

                {/* Summary Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Total Inward Meters</div>
                        <div className="text-xl font-bold text-white mt-1">
                            {stock.reduce((acc, row) => acc + row.in_qty, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m
                        </div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4">
                        <div className="text-xs text-gray-500 uppercase font-semibold">Total Cut / Issued</div>
                        <div className="text-xl font-bold text-white mt-1 text-gray-400">
                            {stock.reduce((acc, row) => acc + row.out_qty, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m
                        </div>
                    </div>
                    <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border-emerald-500/20">
                        <div className="text-xs text-emerald-400 uppercase font-semibold">Available Balance</div>
                        <div className="text-xl font-bold text-emerald-400 mt-1">
                            {stock.reduce((acc, row) => acc + row.balance, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m
                        </div>
                    </div>
                </div>

                {/* Stock Table */}
                <div className="bg-gray-900/30 border border-gray-800/80 rounded-xl overflow-hidden backdrop-blur-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-800/80 bg-gray-950/40 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    <th className="py-3.5 px-4">Fabric Name</th>
                                    <th className="py-3.5 px-4">Lot Number</th>
                                    <th className="py-3.5 px-4 text-right">Inward (m)</th>
                                    <th className="py-3.5 px-4 text-right">Issued (m)</th>
                                    <th className="py-3.5 px-4 text-right">Balance Stock</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/60 text-sm text-gray-300">
                                {stock.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="py-8 text-center text-gray-500">
                                            No cloth stock records found matching filters.
                                        </td>
                                    </tr>
                                ) : (
                                    stock.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="py-3 px-4 font-medium text-white">
                                                {row.fabric}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-indigo-400">
                                                {row.lot_number}
                                            </td>
                                            <td className="py-3 px-4 text-right whitespace-nowrap">
                                                {row.in_qty.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="py-3 px-4 text-right text-gray-500 whitespace-nowrap">
                                                {row.out_qty.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                            <td className="py-3 px-4 text-right whitespace-nowrap">
                                                <span className={`font-semibold ${
                                                    row.balance <= 0
                                                        ? 'text-red-400 bg-red-500/10 px-2 py-0.5 rounded'
                                                        : 'text-emerald-400'
                                                }`}>
                                                    {row.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m
                                                </span>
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
