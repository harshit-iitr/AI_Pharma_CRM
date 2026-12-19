import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function TrialBalance({ trialBalance, totalDr, totalCr, asOfDate }) {
    const [date, setDate] = useState(asOfDate);

    const filterReport = () => {
        router.get(route('reports.trial-balance'), { as_of_date: date }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Trial Balance" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <div className="bg-white shadow-sm sm:rounded-lg p-6 mb-6 flex flex-col md:flex-row justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Trial Balance</h2>
                            <p className="text-sm text-gray-500">Statement of all debit and credit balances as of {asOfDate}</p>
                        </div>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <input type="date" className="rounded-md border-gray-300" value={date} onChange={e => setDate(e.target.value)} />
                            <button onClick={filterReport} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">Filter</button>
                        </div>
                    </div>

                    <div className="bg-white shadow-sm sm:rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left font-semibold">Account Name</th>
                                    <th className="px-6 py-3 text-left font-semibold">Account Group</th>
                                    <th className="px-6 py-3 text-right font-semibold">Debit (₹)</th>
                                    <th className="px-6 py-3 text-right font-semibold">Credit (₹)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {trialBalance.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.account_name}</td>
                                        <td className="px-6 py-4 text-gray-500">{item.group}</td>
                                        <td className="px-6 py-4 text-right text-gray-700">{item.dr_amount > 0 ? parseFloat(item.dr_amount).toFixed(2) : '-'}</td>
                                        <td className="px-6 py-4 text-right text-gray-700">{item.cr_amount > 0 ? parseFloat(item.cr_amount).toFixed(2) : '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50 font-bold text-gray-900">
                                <tr>
                                    <td colSpan="2" className="px-6 py-4 text-right">Grand Total:</td>
                                    <td className={`px-6 py-4 text-right ${totalDr !== totalCr ? 'text-red-600' : 'text-green-600'}`}>₹ {totalDr.toFixed(2)}</td>
                                    <td className={`px-6 py-4 text-right ${totalDr !== totalCr ? 'text-red-600' : 'text-green-600'}`}>₹ {totalCr.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                        {totalDr !== totalCr && (
                            <div className="p-4 bg-red-100 text-red-700 text-sm text-center">
                                Warning: Trial Balance is not balancing! Difference: ₹ {Math.abs(totalDr - totalCr).toFixed(2)}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
