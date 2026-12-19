import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function GstReport({ startDate, endDate, sales, b2bSales, b2cSales, purchases, hsnSummary, summary }) {
    const [start, setStart] = useState(startDate);
    const [end, setEnd] = useState(endDate);
    const [activeTab, setActiveTab] = useState('summary'); // 'summary', 'b2b', 'b2c', 'hsn'

    const filterReport = () => {
        router.get(route('reports.gst-report'), { start_date: start, end_date: end }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="GST Report - Detailed" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Filters */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 mb-6">
                        <div className="flex flex-col md:flex-row justify-between md:items-center">
                            <h2 className="text-xl font-semibold mb-4 md:mb-0">Detailed GST Report</h2>
                            <div className="flex flex-wrap items-center gap-4">
                                <input type="date" className="rounded-md border-gray-300" value={start} onChange={e => setStart(e.target.value)} />
                                <span className="text-gray-500">to</span>
                                <input type="date" className="rounded-md border-gray-300" value={end} onChange={e => setEnd(e.target.value)} />
                                <button onClick={filterReport} className="bg-blue-600 text-white px-6 py-2 rounded shadow-sm hover:bg-blue-700 transition">Filter</button>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 mb-6 space-x-4">
                        <button 
                            className={`py-2 px-4 font-semibold ${activeTab === 'summary' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('summary')}
                        >
                            GSTR-3B Summary
                        </button>
                        <button 
                            className={`py-2 px-4 font-semibold ${activeTab === 'b2b' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('b2b')}
                        >
                            GSTR-1 (B2B)
                        </button>
                        <button 
                            className={`py-2 px-4 font-semibold ${activeTab === 'b2c' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('b2c')}
                        >
                            GSTR-1 (B2C)
                        </button>
                        <button 
                            className={`py-2 px-4 font-semibold ${activeTab === 'hsn' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('hsn')}
                        >
                            HSN Summary
                        </button>
                    </div>

                    {/* Content */}
                    {activeTab === 'summary' && (
                        <div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="bg-white shadow-sm sm:rounded-lg p-6 border-t-4 border-green-500">
                                    <h3 className="font-bold text-lg mb-4 text-gray-700">Output Tax (Sales)</h3>
                                    <div className="space-y-2">
                                        <p className="flex justify-between"><span>CGST:</span> <strong>₹ {summary.sales.cgst}</strong></p>
                                        <p className="flex justify-between"><span>SGST:</span> <strong>₹ {summary.sales.sgst}</strong></p>
                                        <p className="flex justify-between"><span>IGST:</span> <strong>₹ {summary.sales.igst}</strong></p>
                                        <hr />
                                        <p className="flex justify-between text-green-700 text-lg"><span>Total Tax:</span> <strong>₹ {summary.sales.tax}</strong></p>
                                    </div>
                                </div>
                                <div className="bg-white shadow-sm sm:rounded-lg p-6 border-t-4 border-orange-500">
                                    <h3 className="font-bold text-lg mb-4 text-gray-700">Input Tax Credit (Purchases)</h3>
                                    <div className="space-y-2">
                                        <p className="flex justify-between"><span>CGST:</span> <strong>₹ {summary.purchases.cgst}</strong></p>
                                        <p className="flex justify-between"><span>SGST:</span> <strong>₹ {summary.purchases.sgst}</strong></p>
                                        <p className="flex justify-between"><span>IGST:</span> <strong>₹ {summary.purchases.igst}</strong></p>
                                        <hr />
                                        <p className="flex justify-between text-orange-600 text-lg"><span>Total Tax:</span> <strong>₹ {summary.purchases.tax}</strong></p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 shadow-sm sm:rounded-lg p-6">
                                <h3 className="font-bold text-gray-700 mb-2">Net Liability</h3>
                                <div className="text-2xl font-black text-blue-800">
                                    ₹ { (summary.sales.tax - summary.purchases.tax).toFixed(2) }
                                </div>
                                <p className="text-sm text-blue-600 mt-1">Output Tax minus Input Tax Credit</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'b2b' && (
                        <div className="bg-white shadow-sm sm:rounded-lg overflow-hidden">
                            <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-700">B2B Sales (Registered Persons)</h3>
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{b2bSales.length} Invoices</span>
                                </div>
                                <a 
                                    href={route('reports.gst-report.export', { type: 'b2b', start_date: start, end_date: end })}
                                    target="_blank"
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm shadow flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                    Export Excel (CSV)
                                </a>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="bg-gray-100 text-gray-600">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold">GSTIN</th>
                                            <th className="px-4 py-3 text-left font-semibold">Customer</th>
                                            <th className="px-4 py-3 text-left font-semibold">Inv No.</th>
                                            <th className="px-4 py-3 text-left font-semibold">Date</th>
                                            <th className="px-4 py-3 text-right font-semibold">Taxable Val</th>
                                            <th className="px-4 py-3 text-right font-semibold">CGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">SGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">IGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">Invoice Val</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {b2bSales.length > 0 ? b2bSales.map(sale => (
                                            <tr key={sale.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 whitespace-nowrap">{sale.customer?.gst_number}</td>
                                                <td className="px-4 py-3 truncate max-w-[150px]">{sale.customer?.name}</td>
                                                <td className="px-4 py-3 whitespace-nowrap">{sale.invoice_number}</td>
                                                <td className="px-4 py-3 whitespace-nowrap">{sale.invoice_date}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(sale.gross_amount - sale.discount_amount).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.cgst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.sgst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.igst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right font-medium text-gray-900">₹ {sale.net_amount}</td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="9" className="text-center py-6 text-gray-500">No B2B sales found for this period.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'b2c' && (
                        <div className="bg-white shadow-sm sm:rounded-lg overflow-hidden">
                            <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-700">B2C Sales (Unregistered Persons)</h3>
                                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">{b2cSales.length} Invoices</span>
                                </div>
                                <a 
                                    href={route('reports.gst-report.export', { type: 'b2c', start_date: start, end_date: end })}
                                    target="_blank"
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm shadow flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                    Export Excel (CSV)
                                </a>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="bg-gray-100 text-gray-600">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold">Customer</th>
                                            <th className="px-4 py-3 text-left font-semibold">Inv No.</th>
                                            <th className="px-4 py-3 text-left font-semibold">Date</th>
                                            <th className="px-4 py-3 text-right font-semibold">Taxable Val</th>
                                            <th className="px-4 py-3 text-right font-semibold">CGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">SGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">IGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">Invoice Val</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {b2cSales.length > 0 ? b2cSales.map(sale => (
                                            <tr key={sale.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 truncate max-w-[150px]">{sale.customer?.name || sale.customer_name || 'Walk-in'}</td>
                                                <td className="px-4 py-3 whitespace-nowrap">{sale.invoice_number}</td>
                                                <td className="px-4 py-3 whitespace-nowrap">{sale.invoice_date}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(sale.gross_amount - sale.discount_amount).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.cgst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.sgst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {sale.igst_amount || 0}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right font-medium text-gray-900">₹ {sale.net_amount}</td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="8" className="text-center py-6 text-gray-500">No B2C sales found for this period.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'hsn' && (
                        <div className="bg-white shadow-sm sm:rounded-lg overflow-hidden">
                            <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-700">HSN-wise Summary of Outward Supplies</h3>
                                    <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">{hsnSummary.length} HSN Codes</span>
                                </div>
                                <a 
                                    href={route('reports.gst-report.export', { type: 'hsn', start_date: start, end_date: end })}
                                    target="_blank"
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm shadow flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                    Export Excel (CSV)
                                </a>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="bg-gray-100 text-gray-600">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold">HSN Code</th>
                                            <th className="px-4 py-3 text-right font-semibold">Total Quantity</th>
                                            <th className="px-4 py-3 text-right font-semibold">Total Value</th>
                                            <th className="px-4 py-3 text-right font-semibold">Taxable Value</th>
                                            <th className="px-4 py-3 text-right font-semibold">CGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">SGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">IGST</th>
                                            <th className="px-4 py-3 text-right font-semibold">Total Tax</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {hsnSummary.length > 0 ? hsnSummary.map((hsn, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 whitespace-nowrap font-medium">{hsn.hsn_code}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">{hsn.total_quantity}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(hsn.taxable_value + hsn.total_tax).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(hsn.taxable_value).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(hsn.cgst_amount).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(hsn.sgst_amount).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right">₹ {parseFloat(hsn.igst_amount).toFixed(2)}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right font-medium text-gray-900">₹ {parseFloat(hsn.total_tax).toFixed(2)}</td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="8" className="text-center py-6 text-gray-500">No HSN data found for this period.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
