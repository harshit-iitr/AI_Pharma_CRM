import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function BalanceSheet({ asOfDate, assets, liabilities, totalAssets, totalLiabilities }) {
    const [date, setDate] = useState(asOfDate);

    const filterReport = () => {
        router.get(route('reports.balance-sheet'), { as_of_date: date }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Balance Sheet" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <div className="bg-white shadow-sm sm:rounded-lg p-6 mb-6 flex flex-col md:flex-row justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Balance Sheet</h2>
                            <p className="text-sm text-gray-500">As on {asOfDate}</p>
                        </div>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <input type="date" className="rounded-md border-gray-300" value={date} onChange={e => setDate(e.target.value)} />
                            <button onClick={filterReport} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">Filter</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                        
                        {/* Liabilities Side */}
                        <div className="bg-white border-r border-gray-300">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Liabilities & Capital</div>
                            <div className="p-4 space-y-3 min-h-[300px]">
                                {liabilities.map((item, idx) => (
                                    <div key={idx} className="flex justify-between">
                                        <span>{item.name}</span>
                                        <span>₹ {item.amount.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-gray-50 p-4 border-t-2 border-gray-800 flex justify-between font-black text-lg">
                                <span>Total</span>
                                <span>₹ {totalLiabilities.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Assets Side */}
                        <div className="bg-white">
                            <div className="bg-gray-100 p-3 font-semibold text-center border-b border-gray-300">Assets & Properties</div>
                            <div className="p-4 space-y-3 min-h-[300px]">
                                {assets.map((item, idx) => (
                                    <div key={idx} className="flex justify-between">
                                        <span>{item.name}</span>
                                        <span>₹ {item.amount.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-gray-50 p-4 border-t-2 border-gray-800 flex justify-between font-black text-lg">
                                <span>Total</span>
                                <span>₹ {totalAssets.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {totalAssets !== totalLiabilities && (
                        <div className="mt-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-md text-center">
                            <strong>Warning:</strong> Balance Sheet does not tally. Difference: ₹ {Math.abs(totalAssets - totalLiabilities).toFixed(2)}
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
