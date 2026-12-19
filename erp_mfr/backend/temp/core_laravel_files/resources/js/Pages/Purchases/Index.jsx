import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ purchases }) {
    return (
        <AuthenticatedLayout>
            <Head title="Purchase Bills" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold">Purchase Bills (Wholesale)</h2>
                            <Link href={route('purchases.create')} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                                New Purchase Bill
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Inv No.</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Qty (Mtrs)</th>
                                        <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase">Net Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {purchases.data.map((bill) => (
                                        <tr key={bill.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">{bill.invoice_number}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{bill.invoice_date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{bill.supplier?.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{bill.total_quantity}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">₹ {bill.net_amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
