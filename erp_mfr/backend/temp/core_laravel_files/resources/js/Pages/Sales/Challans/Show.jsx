import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ challan }) {
    const saleTypeLabel = { CS: 'Cash Sale', CR: 'Credit Sale', CH: 'Delivery Challan' };
    const saleTypeColor = { CS: 'text-emerald-400', CR: 'text-amber-400', CH: 'text-sky-400' };

    return (
        <AuthenticatedLayout
            title={`Bill #${challan.invoice_number}`}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Sales Bill #{challan.invoice_number}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {new Date(challan.invoice_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                            <span className={`ml-3 font-medium ${saleTypeColor[challan.sale_type] || 'text-gray-400'}`}>
                                {saleTypeLabel[challan.sale_type] || challan.sale_type}
                            </span>
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link
                            href={`/sales/challans/${challan.id}/edit`}
                            className="px-4 py-2 bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            ✏ Edit
                        </Link>
                        <Link
                            href="/sales/challans"
                            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                        >
                            ← Back to List
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Bill #${challan.invoice_number}`} />

            <div className="space-y-5">
                {/* Header Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Customer */}
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm">
                        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Customer</h3>
                        <p className="text-lg font-semibold text-white">{challan.customer_name || 'Cash Customer'}</p>
                        {challan.customer_address && <p className="text-sm text-gray-400 mt-1">{challan.customer_address}</p>}
                        {challan.customer_phone && (
                            <p className="text-sm text-gray-500 mt-1">
                                <span className="text-gray-600">📱</span> {challan.customer_phone}
                            </p>
                        )}
                    </div>

                    {/* Transport */}
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm">
                        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Transport</h3>
                        <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Transporter</span>
                                <span className="text-gray-300">{challan.transporter_name || '—'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">L/R No.</span>
                                <span className="text-gray-300">{challan.lr_number || '—'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Challan No.</span>
                                <span className="text-gray-300">{challan.challan_number || '—'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Agent</span>
                                <span className="text-gray-300">{challan.agent_name || '—'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm">
                        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Summary</h3>
                        <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Total Qty</span>
                                <span className="text-gray-300 font-medium">{parseFloat(challan.total_quantity).toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Gross Amount</span>
                                <span className="text-gray-300">₹{parseFloat(challan.gross_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                            </div>
                            {parseFloat(challan.discount_amount) > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Discount ({challan.discount_percent}%)</span>
                                    <span className="text-red-400">−₹{parseFloat(challan.discount_amount).toFixed(2)}</span>
                                </div>
                            )}
                            {parseFloat(challan.tax_amount) > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Tax ({challan.tax_percent}%)</span>
                                    <span className="text-gray-300">+₹{parseFloat(challan.tax_amount).toFixed(2)}</span>
                                </div>
                            )}
                            {(parseFloat(challan.freight_charges) > 0 || parseFloat(challan.packing_charges) > 0) && (
                                <div className="flex justify-between">
                                    <span className="text-gray-500">Freight + Packing</span>
                                    <span className="text-gray-300">+₹{(parseFloat(challan.freight_charges) + parseFloat(challan.packing_charges)).toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-base font-bold border-t border-gray-700 pt-2 mt-2">
                                <span className="text-white">Net Amount</span>
                                <span className="text-emerald-400">₹{parseFloat(challan.net_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Items Table */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
                    <div className="px-5 py-3 border-b border-gray-700/50">
                        <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">
                            Items ({challan.items?.length || 0})
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                                <tr>
                                    <th className="px-4 py-3 w-10">#</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Product Name</th>
                                    <th className="px-4 py-3">Size</th>
                                    <th className="px-4 py-3">Color</th>
                                    <th className="px-4 py-3 text-right">MRP</th>
                                    <th className="px-4 py-3 text-right">Qty</th>
                                    <th className="px-4 py-3 text-right">Rate</th>
                                    <th className="px-4 py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/50">
                                {(challan.items || []).map((item, i) => (
                                    <tr key={item.id} className="hover:bg-white/[0.02]">
                                        <td className="px-4 py-3 text-gray-500">{item.serial_number || i + 1}</td>
                                        <td className="px-4 py-3 text-gray-400">{item.item_category || '—'}</td>
                                        <td className="px-4 py-3 text-gray-300 font-medium">{item.product_name}</td>
                                        <td className="px-4 py-3 text-gray-400">{item.size || '—'}</td>
                                        <td className="px-4 py-3 text-gray-400">{item.color || '—'}</td>
                                        <td className="px-4 py-3 text-right text-gray-400">{parseFloat(item.mrp).toFixed(2)}</td>
                                        <td className="px-4 py-3 text-right text-gray-300">{parseFloat(item.quantity).toFixed(0)}</td>
                                        <td className="px-4 py-3 text-right text-gray-300">{parseFloat(item.rate).toFixed(2)}</td>
                                        <td className="px-4 py-3 text-right font-medium text-emerald-400">
                                            ₹{parseFloat(item.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Remark */}
                {challan.remark && (
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 backdrop-blur-sm">
                        <span className="text-xs font-semibold text-gray-500 uppercase">Remark:</span>
                        <p className="text-sm text-gray-300 mt-1">{challan.remark}</p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
