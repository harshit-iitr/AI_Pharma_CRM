import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ purchases, filters }) {
    const [search, setSearch] = useState(filters?.search || '');

    const handleSearch = (query) => {
        router.get(
            route('purchases.index'),
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const columns = [
        { label: 'Inv No.', key: 'invoice_number' },
        { label: 'Date', key: 'invoice_date' },
        { label: 'Supplier', key: 'supplier', render: (row) => row.supplier?.name || '-' },
        { label: 'Qty (Mtrs)', key: 'total_quantity' },
        { label: 'Net Amount', key: 'net_amount', render: (row) => `₹ ${parseFloat(row.net_amount).toFixed(2)}` },
        {
            label: 'Actions',
            key: 'actions',
            width: '80px',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <Link
                        href={route('purchases.show', row.id)}
                        className="p-1 text-gray-400 hover:text-indigo-400 transition-colors"
                        title="View Bill"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            title="Purchase Bills"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Purchase Bills (Wholesale)</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Manage all purchase entries</p>
                    </div>
                    <Link
                        href={route('purchases.create')}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Purchase Bill
                    </Link>
                </div>
            }
        >
            <Head title="Purchase Bills" />

            <div className="space-y-4">
                <DataTable
                    columns={columns}
                    data={purchases.data || purchases}
                    pagination={purchases.data ? purchases : null}
                    searchValue={search}
                    onSearch={handleSearch}
                    onPageChange={handlePageChange}
                    emptyMessage="No purchase bills found."
                />
            </div>
        </AuthenticatedLayout>
    );
}
