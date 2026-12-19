import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function SaleIndex({ sales }) {
    const handleDelete = (id) => {
        if (confirm('Delete this sale? This will restore the sold quantities.')) {
            router.delete(route('sales.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Sales List</h2>
                    <div className="flex gap-3">
                        <Link href={route('sales.create')}
                            className="px-4 py-1.5 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-all">
                            + New Sale Entry
                        </Link>
                        <Link href={route('sales.stock-in-report')}
                            className="px-4 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-all">
                            📦 Stock-In Report
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Sales List" />

            <div className="py-4 px-4">
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-900/50 text-gray-400 border-b border-gray-700/50">
                                <tr>
                                    <th className="px-4 py-3 text-left font-medium">Invoice No</th>
                                    <th className="px-4 py-3 text-left font-medium">Date</th>
                                    <th className="px-4 py-3 text-left font-medium">Customer</th>
                                    <th className="px-4 py-3 text-center font-medium">Type</th>
                                    <th className="px-4 py-3 text-center font-medium">Items</th>
                                    <th className="px-4 py-3 text-right font-medium">Total Qty</th>
                                    <th className="px-4 py-3 text-right font-medium">Net Amount</th>
                                    <th className="px-4 py-3 text-center font-medium w-24">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                {sales?.data?.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="py-12 text-center text-gray-500">
                                            No sales found. Click "+ New Sale Entry" to create one.
                                        </td>
                                    </tr>
                                ) : (
                                    sales?.data?.map(sale => (
                                        <tr key={sale.id} className="hover:bg-white/[0.02]">
                                            <td className="px-4 py-2.5 font-mono font-bold text-indigo-400">{sale.invoice_number}</td>
                                            <td className="px-4 py-2.5">{sale.invoice_date}</td>
                                            <td className="px-4 py-2.5 font-medium">{sale.customer_name || 'Cash'}</td>
                                            <td className="px-4 py-2.5 text-center">
                                                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                                                    sale.sale_type === 'credit' ? 'bg-blue-900/40 text-blue-300' :
                                                    sale.sale_type === 'challan' ? 'bg-amber-900/40 text-amber-300' :
                                                    'bg-green-900/40 text-green-300'
                                                }`}>
                                                    {sale.sale_type}
                                                </span>
                                            </td>
                                            <td className="px-4 py-2.5 text-center font-mono">{sale.details_count}</td>
                                            <td className="px-4 py-2.5 text-right font-mono">{sale.total_qty}</td>
                                            <td className="px-4 py-2.5 text-right font-mono font-bold text-amber-400">₹{parseFloat(sale.net_amount).toFixed(2)}</td>
                                            <td className="px-4 py-2.5 text-center">
                                                <Link href={route('sales.show', sale.id)}
                                                    className="text-indigo-400 hover:text-indigo-300 text-xs mr-2">View</Link>
                                                <button onClick={() => handleDelete(sale.id)}
                                                    className="text-red-400 hover:text-red-300 text-xs">Del</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {sales?.links && (
                        <div className="px-4 py-3 border-t border-gray-700/50 flex gap-1 flex-wrap">
                            {sales.links.map((link, i) => (
                                <Link key={i} href={link.url ?? '#'}
                                    className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : link.url
                                                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                                                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
