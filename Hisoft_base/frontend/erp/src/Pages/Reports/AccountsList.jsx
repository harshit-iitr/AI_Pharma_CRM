import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function AccountsList({ accounts, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (query) => {
        router.get(
            route('reports.accounts'),
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const columns = [
        { label: 'A/C Number', key: 'account_number', width: '120px' },
        { label: 'Name', key: 'name' },
        { label: 'Head / Group', key: 'head_name' },
        { label: 'City', key: 'city' },
        {
            label: 'Current Balance',
            key: 'current_balance',
            render: (row) => (
                <span className={`font-semibold ${row.current_balance_type === 'CR' ? 'text-orange-400' : 'text-emerald-400'}`}>
                    ₹{parseFloat(row.current_balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {row.current_balance_type}
                </span>
            ),
        },
        {
            label: 'Actions',
            key: 'actions',
            width: '120px',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <Link
                        href={route('reports.ledger', row.id)}
                        className="px-2.5 py-1 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold rounded transition-colors"
                        title="View Account Ledger"
                    >
                        View Ledger
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            title="Account Balances"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Accounts List & Ledgers</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Search accounts and review statement of ledgers</p>
                </div>
            }
        >
            <Head title="Accounts List" />

            <div className="space-y-4">
                <DataTable
                    columns={columns}
                    data={accounts.data}
                    pagination={accounts}
                    searchValue={search}
                    onSearch={handleSearch}
                    onPageChange={handlePageChange}
                    emptyMessage="No accounts found."
                />
            </div>
        </AuthenticatedLayout>
    );
}
