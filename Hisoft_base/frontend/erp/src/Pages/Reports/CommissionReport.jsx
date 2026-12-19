import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function CommissionReport({ startDate, endDate, commissions }) {
    const [start, setStart] = useState(startDate);
    const [end, setEnd] = useState(endDate);

    const filterReport = () => {
        router.get(route('reports.commissions'), { start_date: start, end_date: end }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Commission Report" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold">Agent Commission Report</h2>
                            <div className="flex space-x-4">
                                <input type="date" className="rounded-md border-gray-300" value={start} onChange={e => setStart(e.target.value)} />
                                <input type="date" className="rounded-md border-gray-300" value={end} onChange={e => setEnd(e.target.value)} />
                                <button onClick={filterReport} className="bg-blue-600 text-white px-4 py-2 rounded">Filter</button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Total Bills</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Total Sales</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Total Commission</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {commissions.length > 0 ? commissions.map((c, idx) => (
                                        <tr key={idx}>
                                            <td className="px-6 py-4 whitespace-nowrap">{c.agent_name || `Agent #${c.agent_id}`}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{c.total_bills}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">₹ {c.total_sales}</td>
                                            <td className="px-6 py-4 whitespace-nowrap font-bold text-green-600">₹ {c.total_commission}</td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No commissions found for this period.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
