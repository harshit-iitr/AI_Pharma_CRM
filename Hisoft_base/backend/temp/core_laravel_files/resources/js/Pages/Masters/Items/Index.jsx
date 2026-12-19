import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ items, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (query) => {
        router.get(
            route('masters.items.index'),
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            router.delete(route('masters.items.destroy', id));
        }
    };

    const columns = [
        { label: 'Item Code', key: 'code', render: (row) => row.code || '-' },
        { label: 'Item Name', key: 'name' },
        { label: 'Category', key: 'category', render: (row) => row.category?.name || '-' },
        { label: 'MRP', key: 'mrp', render: (row) => `₹${parseFloat(row.mrp).toFixed(2)}` },
        { label: 'Purchase Rate', key: 'purchase_rate', render: (row) => `₹${parseFloat(row.purchase_rate).toFixed(2)}` },
        { label: 'Sale Rate', key: 'sale_rate', render: (row) => `₹${parseFloat(row.sale_rate).toFixed(2)}` },
        { label: 'Current Stock', key: 'current_qty', render: (row) => `${row.current_qty} ${row.unit || 'Pcs'}` },
        {
            label: 'Actions',
            key: 'actions',
            width: '120px',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <Link
                        href={route('masters.items.edit', row.id)}
                        className="p-1 text-gray-400 hover:text-indigo-400 transition-colors"
                        title="Edit Item"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </Link>
                    <button
                        onClick={() => handleDelete(row.id)}
                        className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                        title="Delete Item"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            title="Items Master"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Items Master</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Manage products, pricing, and stock details</p>
                    </div>
                    <Link
                        href={route('masters.items.create')}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Item
                    </Link>
                </div>
            }
        >
            <Head title="Items" />

            <div className="space-y-4">
                <DataTable
                    columns={columns}
                    data={items.data}
                    pagination={items}
                    searchValue={search}
                    onSearch={handleSearch}
                    onPageChange={handlePageChange}
                    emptyMessage="No items found."
                />
            </div>
        </AuthenticatedLayout>
    );
}
