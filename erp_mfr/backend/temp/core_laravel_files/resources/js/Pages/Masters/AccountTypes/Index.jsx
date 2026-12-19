import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ accountTypes, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const { data, setData, post, reset, processing, errors } = useForm({
        name: '',
    });

    const handleSearch = (query) => {
        router.get(
            route('masters.account-types.index'),
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('masters.account-types.store'), {
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this account type?')) {
            router.delete(route('masters.account-types.destroy', id));
        }
    };

    const columns = [
        { label: 'Type ID', key: 'id', width: '100px' },
        { label: 'Account Type Name', key: 'name' },
        {
            label: 'Actions',
            key: 'actions',
            width: '100px',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={() => handleDelete(row.id)}
                        className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                        title="Delete Account Type"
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
            title="Account Types Master"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Account Types Master</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Manage party categories and account groupings</p>
                </div>
            }
        >
            <Head title="Account Types" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: List */}
                <div className="lg:col-span-2 space-y-4">
                    <DataTable
                        columns={columns}
                        data={accountTypes.data}
                        pagination={accountTypes}
                        searchValue={search}
                        onSearch={handleSearch}
                        onPageChange={handlePageChange}
                        emptyMessage="No account types found."
                    />
                </div>

                {/* Right Column: Add Form */}
                <div>
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl sticky top-6">
                        <h3 className="text-md font-semibold text-white mb-4">Quick Add Account Type</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <InputLabel htmlFor="name" value="Account Type Name" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g. Distributor"
                                    className="mt-1 block w-full"
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <PrimaryButton disabled={processing} className="w-full justify-center">
                                Add Account Type
                            </PrimaryButton>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
