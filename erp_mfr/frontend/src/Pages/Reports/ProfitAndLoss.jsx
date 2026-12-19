import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function ProfitAndLoss({ asOfDate, trading, pnl }) {
    const [date, setDate] = useState(asOfDate);

    const filterReport = () => {
        router.get(route('reports.profit-and-loss'), { as_of_date: date }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Profit & Loss Account" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <div className="bg-white shadow-sm sm:rounded-lg p-6 mb-6 flex flex-col md:flex-row justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Trading and Profit & Loss A/C</h2>
                            <p className="text-sm text-gray-500">For the period ending {asOfDate}</p>
                        </div>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <input type="date" className="rounded-md border-gray-300" value={date} onChange={e => setDate(e.target.value)} />
                            <button onClick={filterReport} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">Filter</button>
                        </div>
                    </div>

                    {/* Trading Account */}
                    <h3 className="text-lg font-bold text-gray-700 mb-2">Trading Account</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-300 rounded-t-lg overflow-hidden mb-8 shadow-sm">
                        
                        {/* Debit Side - Particulars */}
                        <div className="bg-white border-r border-gray-300">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Particulars (Dr.)</div>
                            <div className="p-4 space-y-2">
                                <div className="flex justify-between"><span>Opening Stock</span><span>-</span></div>
                                <div className="flex justify-between"><span>Purchases</span><span>₹ {trading.purchases.toFixed(2)}</span></div>
                                <div className="flex justify-between"><span>Manufacturing Exp (Labor/Masters)</span><span>₹ {trading.mfg_expense.toFixed(2)}</span></div>
                                
                                {trading.gross_profit > 0 && (
                                    <div className="flex justify-between font-bold text-green-700 mt-6 pt-4 border-t border-dashed">
                                        <span>To Gross Profit (c/d)</span><span>₹ {trading.gross_profit.toFixed(2)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Credit Side - Particulars */}
                        <div className="bg-white">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Particulars (Cr.)</div>
                            <div className="p-4 space-y-2">
                                <div className="flex justify-between">
                                    <span>Sales<br/><span className="text-xs text-gray-500 ml-4">Less: Returns (₹ {trading.sales_return.toFixed(2)})</span></span>
                                    <span>₹ {trading.net_sales.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500"><span>Closing Stock (Estimated)</span><span>₹ {trading.closing_stock.toFixed(2)}</span></div>
                                
                                {trading.gross_profit < 0 && (
                                    <div className="flex justify-between font-bold text-red-700 mt-6 pt-4 border-t border-dashed">
                                        <span>By Gross Loss (c/d)</span><span>₹ {Math.abs(trading.gross_profit).toFixed(2)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Profit and Loss Account */}
                    <h3 className="text-lg font-bold text-gray-700 mb-2">Profit & Loss Account</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-300 rounded-t-lg overflow-hidden shadow-sm">
                        
                        {/* Debit Side - Particulars */}
                        <div className="bg-white border-r border-gray-300">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Particulars (Dr.)</div>
                            <div className="p-4 space-y-2">
                                {trading.gross_profit < 0 && (
                                    <div className="flex justify-between font-bold text-red-700 mb-4 pb-2 border-b">
                                        <span>To Gross Loss (b/d)</span><span>₹ {Math.abs(trading.gross_profit).toFixed(2)}</span>
                                    </div>
                                )}
                                
                                <div className="flex justify-between"><span>Discount Allowed</span><span>₹ {pnl.discount_allowed.toFixed(2)}</span></div>
                                <div className="flex justify-between"><span>Commission Paid</span><span>₹ {pnl.commissions.toFixed(2)}</span></div>
                                
                                {pnl.expense_accounts.map((exp, i) => (
                                    <div key={i} className="flex justify-between"><span>{exp.name}</span><span>₹ {exp.amount.toFixed(2)}</span></div>
                                ))}

                                {pnl.net_profit > 0 && (
                                    <div className="flex justify-between font-black text-green-700 mt-6 pt-4 border-t-2 border-gray-800">
                                        <span>To Net Profit (transferred to Capital)</span><span>₹ {pnl.net_profit.toFixed(2)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Credit Side - Particulars */}
                        <div className="bg-white">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Particulars (Cr.)</div>
                            <div className="p-4 space-y-2">
                                {trading.gross_profit > 0 && (
                                    <div className="flex justify-between font-bold text-green-700 mb-4 pb-2 border-b">
                                        <span>By Gross Profit (b/d)</span><span>₹ {trading.gross_profit.toFixed(2)}</span>
                                    </div>
                                )}
                                
                                <div className="flex justify-between"><span>Discount Received</span><span>₹ {pnl.discount_received.toFixed(2)}</span></div>
                                
                                {pnl.net_profit < 0 && (
                                    <div className="flex justify-between font-black text-red-700 mt-6 pt-4 border-t-2 border-gray-800">
                                        <span>By Net Loss (transferred to Capital)</span><span>₹ {Math.abs(pnl.net_profit).toFixed(2)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
