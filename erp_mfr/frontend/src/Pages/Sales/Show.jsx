import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function SaleShow({ sale }) {
    const details = sale?.details ?? [];
    const totalQty = details.reduce((s, i) => s + parseFloat(i.qty || 0), 0);
    const totalAmount = details.reduce((s, i) => s + parseFloat(i.amount || 0), 0);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Sale Detail - Invoice #{sale.invoice_number}</h2>
                    <Link href={route('sales.index')}
                        className="px-4 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-all">
                        ← Back to List
                    </Link>
                </div>
            }
        >
            <Head title={`Sale #${sale.invoice_number}`} />

            <div className="py-4 px-4 max-w-5xl">
                {/* Header Info */}
                <div className="bg-gray-800/60 rounded-xl border border-gray-700/50 p-4 mb-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div><p className="text-gray-500 text-xs">Invoice No</p><p className="font-bold font-mono text-indigo-400">{sale.invoice_number}</p></div>
                    <div><p className="text-gray-500 text-xs">Date</p><p className="font-bold text-gray-200">{sale.invoice_date}</p></div>
                    <div><p className="text-gray-500 text-xs">Customer</p><p className="font-bold text-gray-200">{sale.customer_name || 'Cash'}</p></div>
                    <div><p className="text-gray-500 text-xs">Sale Type</p>
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                            sale.sale_type === 'credit' ? 'bg-blue-900/40 text-blue-300' :
                            sale.sale_type === 'challan' ? 'bg-amber-900/40 text-amber-300' :
                            'bg-green-900/40 text-green-300'
                        }`}>{sale.sale_type}</span>
                    </div>
                    {sale.city && <div><p className="text-gray-500 text-xs">City</p><p className="text-gray-200">{sale.city}</p></div>}
                    {sale.mobile_no && <div><p className="text-gray-500 text-xs">Mobile</p><p className="text-gray-200">{sale.mobile_no}</p></div>}
                    {sale.agent_name && <div><p className="text-gray-500 text-xs">Agent</p><p className="text-gray-200">{sale.agent_name}</p></div>}
                    {sale.challan_no && <div><p className="text-gray-500 text-xs">Challan No</p><p className="text-gray-200">{sale.challan_no}</p></div>}
                </div>

                {/* Items Table */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden mb-4">
                    <div className="px-4 py-2 bg-gray-900/40 border-b border-gray-700/50">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase">Sale Items</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead className="bg-gray-900/50 text-gray-400">
                                <tr className="border-b border-gray-700/50">
                                    <th className="px-3 py-2 text-left">#</th>
                                    <th className="px-3 py-2 text-left font-mono">Barcode</th>
                                    <th className="px-3 py-2 text-left">Design No</th>
                                    <th className="px-3 py-2 text-center">Size</th>
                                    <th className="px-3 py-2 text-left">Color</th>
                                    <th className="px-3 py-2 text-right">MRP</th>
                                    <th className="px-3 py-2 text-center">Qty</th>
                                    <th className="px-3 py-2 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                {details.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-white/[0.02]">
                                        <td className="px-3 py-1.5 text-gray-500">{idx + 1}</td>
                                        <td className="px-3 py-1.5 font-mono font-bold text-indigo-400">{item.barcode}</td>
                                        <td className="px-3 py-1.5">{item.design_no || '—'}</td>
                                        <td className="px-3 py-1.5 text-center font-bold text-white">{item.size}</td>
                                        <td className="px-3 py-1.5">{item.color}</td>
                                        <td className="px-3 py-1.5 text-right font-mono text-amber-400">₹{parseFloat(item.mrp).toFixed(2)}</td>
                                        <td className="px-3 py-1.5 text-center font-bold">{item.qty}</td>
                                        <td className="px-3 py-1.5 text-right font-mono font-bold text-green-400">₹{parseFloat(item.amount).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-900/30 border-t border-gray-700/50">
                                <tr>
                                    <td colSpan={6} className="px-3 py-2 text-right text-gray-400 text-xs">Total</td>
                                    <td className="px-3 py-2 text-center font-bold text-white">{totalQty}</td>
                                    <td className="px-3 py-2 text-right font-mono font-bold text-amber-400">₹{totalAmount.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Net Summary */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 max-w-sm ml-auto">
                    <div className="space-y-1.5 text-sm">
                        <div className="flex justify-between text-gray-400">
                            <span>Total Amount</span><span className="font-mono">₹{parseFloat(sale.total_amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Discount ({sale.discount_percent}%)</span>
                            <span className="font-mono text-red-400">-₹{parseFloat(sale.discount_amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Tax ({sale.add_tax_percent}%)</span>
                            <span className="font-mono text-green-400">+₹{parseFloat(sale.tax_amount).toFixed(2)}</span>
                        </div>
                        {parseFloat(sale.packing) > 0 && (
                            <div className="flex justify-between text-gray-400">
                                <span>Packing</span><span className="font-mono">₹{parseFloat(sale.packing).toFixed(2)}</span>
                            </div>
                        )}
                        {parseFloat(sale.freight) > 0 && (
                            <div className="flex justify-between text-gray-400">
                                <span>Freight</span><span className="font-mono">₹{parseFloat(sale.freight).toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between border-t border-gray-700/50 pt-2 mt-1">
                            <span className="font-bold text-white">Net Amount</span>
                            <span className="font-bold font-mono text-lg text-indigo-300">₹{parseFloat(sale.net_amount).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
