import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function StockInReport({ items }) {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // all | available | sold

    const filtered = (items || []).filter(item => {
        const matchSearch = !search ||
            String(item.barcode).includes(search) ||
            String(item.design_no).toLowerCase().includes(search.toLowerCase()) ||
            String(item.color).toLowerCase().includes(search.toLowerCase()) ||
            String(item.size).includes(search);

        const matchStatus =
            filterStatus === 'all' ? true :
            filterStatus === 'available' ? item.available_qty > 0 :
            filterStatus === 'sold' ? item.sold_qty > 0 : true;

        return matchSearch && matchStatus;
    });

    const totalStock = filtered.reduce((s, i) => s + (parseFloat(i.total_qty) || 0), 0);
    const totalSold = filtered.reduce((s, i) => s + (parseFloat(i.sold_qty) || 0), 0);
    const totalAvail = filtered.reduce((s, i) => s + (parseFloat(i.available_qty) || 0), 0);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Stock-In Ready Report</h2>
                    <div className="flex gap-3">
                        <Link href={route('sales.create')}
                            className="px-4 py-1.5 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-all">
                            + New Sale Entry
                        </Link>
                        <Link href={route('sales.index')}
                            className="px-4 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-all">
                            📋 Sale List
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Stock-In Ready Report" />

            <div className="py-4 px-4">
                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 text-center">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Stock-In Pcs</p>
                        <p className="text-2xl font-bold font-mono text-white">{totalStock}</p>
                    </div>
                    <div className="bg-green-900/20 rounded-xl border border-green-700/40 p-4 text-center">
                        <p className="text-xs text-green-500 uppercase tracking-wider mb-1">Available Pcs</p>
                        <p className="text-2xl font-bold font-mono text-green-400">{totalAvail}</p>
                    </div>
                    <div className="bg-amber-900/20 rounded-xl border border-amber-700/40 p-4 text-center">
                        <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">Sold Pcs</p>
                        <p className="text-2xl font-bold font-mono text-amber-400">{totalSold}</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-3 mb-4 flex flex-wrap items-center gap-3">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search barcode, design, color, size..."
                        className="flex-1 min-w-52 px-3 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500 placeholder-gray-600"
                    />
                    <div className="flex gap-1">
                        {[['all', 'All', 'gray'], ['available', 'Available', 'green'], ['sold', 'Has Sales', 'amber']].map(([val, label, color]) => (
                            <button key={val} onClick={() => setFilterStatus(val)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                    filterStatus === val
                                        ? color === 'green' ? 'bg-green-700 text-white' : color === 'amber' ? 'bg-amber-700 text-white' : 'bg-indigo-700 text-white'
                                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                                }`}>
                                {label}
                            </button>
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">{filtered.length} records</span>
                </div>

                {/* Table */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                    <div className="overflow-x-auto max-h-[550px] overflow-y-auto">
                        <table className="w-full text-xs">
                            <thead className="bg-gray-900/60 text-gray-400 sticky top-0 z-10">
                                <tr className="border-b border-gray-700/50">
                                    <th className="px-3 py-2.5 text-left font-medium">#</th>
                                    <th className="px-3 py-2.5 text-left font-medium font-mono">Barcode</th>
                                    <th className="px-3 py-2.5 text-left font-medium">Design No</th>
                                    <th className="px-3 py-2.5 text-center font-medium">Size</th>
                                    <th className="px-3 py-2.5 text-left font-medium">Color</th>
                                    <th className="px-3 py-2.5 text-right font-medium">MRP</th>
                                    <th className="px-3 py-2.5 text-center font-medium bg-blue-900/20">Total Pcs</th>
                                    <th className="px-3 py-2.5 text-center font-medium bg-amber-900/20">Sold Pcs</th>
                                    <th className="px-3 py-2.5 text-center font-medium bg-green-900/20">Avail Pcs</th>
                                    <th className="px-3 py-2.5 text-center font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={10} className="py-12 text-center text-gray-600">
                                            No stock-in records found.
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((item, idx) => {
                                        const isFullySold = item.available_qty <= 0;
                                        return (
                                            <tr key={idx} className={`hover:bg-white/[0.02] ${isFullySold ? 'opacity-60' : ''}`}>
                                                <td className="px-3 py-1.5 text-gray-500">{idx + 1}</td>
                                                <td className="px-3 py-1.5 font-mono font-bold text-indigo-400">{item.barcode}</td>
                                                <td className="px-3 py-1.5">{item.design_no || '—'}</td>
                                                <td className="px-3 py-1.5 text-center font-bold text-white">{item.size}</td>
                                                <td className="px-3 py-1.5">{item.color}</td>
                                                <td className="px-3 py-1.5 text-right font-mono text-amber-400">₹{parseFloat(item.mrp).toFixed(2)}</td>
                                                <td className="px-3 py-1.5 text-center font-mono font-bold bg-blue-900/10">{item.total_qty}</td>
                                                <td className="px-3 py-1.5 text-center font-mono font-bold text-amber-400 bg-amber-900/10">
                                                    {item.sold_qty > 0 ? item.sold_qty : <span className="text-gray-600">0</span>}
                                                </td>
                                                <td className="px-3 py-1.5 text-center font-mono font-bold text-green-400 bg-green-900/10">{item.available_qty}</td>
                                                <td className="px-3 py-1.5 text-center">
                                                    {isFullySold ? (
                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-900/40 text-red-300">SOLD OUT</span>
                                                    ) : item.sold_qty > 0 ? (
                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-900/40 text-amber-300">PARTIAL</span>
                                                    ) : (
                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-900/40 text-green-300">IN STOCK</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
