import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function LrEntry({ challans, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedChallan, setSelectedChallan] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        transporter_name: '',
        lr_number: '',
        lr_date: '',
    });

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/sales/challans/lr-entry', { search }, { preserveState: true });
    };

    const handleSelectChallan = (challan) => {
        setSelectedChallan(challan);
        setData({
            transporter_name: challan.transporter_name || '',
            lr_number: challan.lr_number || '',
            lr_date: challan.lr_date || '',
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedChallan) return;

        post(`/sales/challans/${selectedChallan.id}/lr-entry`, {
            onSuccess: () => {
                setSelectedChallan(null);
                reset();
            },
        });
    };

    return (
        <AuthenticatedLayout
            title="L/R Detail Entry"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">L/R Detail Entry</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Manage transport and Lorry Receipt details for sales challans</p>
                </div>
            }
        >
            <Head title="L/R Detail Entry" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left side: Search & List */}
                <div className="lg:col-span-8 space-y-4">
                    {/* Search */}
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 backdrop-blur-sm shadow-xl">
                        <form onSubmit={handleSearch} className="flex gap-3">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by customer, invoice #, challan #..."
                                className="flex-1 rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 placeholder-gray-600"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                            >
                                Search
                            </button>
                        </form>
                    </div>

                    {/* Table */}
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                                    <tr>
                                        <th className="px-4 py-3">Invoice #</th>
                                        <th className="px-4 py-3">Challan #</th>
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Transporter</th>
                                        <th className="px-4 py-3">L/R No.</th>
                                        <th className="px-4 py-3">L/R Date</th>
                                        <th className="px-4 py-3 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {challans.data.length === 0 ? (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-12 text-center text-gray-500">
                                                No challans found.
                                            </td>
                                        </tr>
                                    ) : (
                                        challans.data.map((chl) => (
                                            <tr
                                                key={chl.id}
                                                className={`hover:bg-white/[0.02] transition-colors ${
                                                    selectedChallan?.id === chl.id ? 'bg-indigo-600/10' : ''
                                                }`}
                                            >
                                                <td className="px-4 py-3 font-medium text-gray-300">
                                                    {chl.invoice_number}
                                                </td>
                                                <td className="px-4 py-3 text-gray-400">{chl.challan_number || '—'}</td>
                                                <td className="px-4 py-3 text-gray-300">{chl.customer_name || '—'}</td>
                                                <td className="px-4 py-3 text-gray-400">{chl.transporter_name || '—'}</td>
                                                <td className="px-4 py-3 text-gray-400">{chl.lr_number || '—'}</td>
                                                <td className="px-4 py-3 text-gray-400">
                                                    {chl.lr_date
                                                        ? new Date(chl.lr_date).toLocaleDateString('en-IN', {
                                                              day: '2-digit',
                                                              month: 'short',
                                                              year: 'numeric',
                                                          })
                                                        : '—'}
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleSelectChallan(chl)}
                                                        className="px-3 py-1 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white text-xs font-semibold rounded transition-colors"
                                                    >
                                                        Edit L/R
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {challans.last_page > 1 && (
                            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700/50">
                                <p className="text-xs text-gray-500">
                                    Showing {challans.from}–{challans.to} of {challans.total}
                                </p>
                                <div className="flex gap-1">
                                    {challans.links.map((link, i) => (
                                        <Link
                                            key={i}
                                            href={link.url || '#'}
                                            className={`px-3 py-1 text-xs rounded-md transition-colors ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white'
                                                    : link.url
                                                    ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                                                    : 'text-gray-700 cursor-not-allowed'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right side: Editor Form */}
                <div className="lg:col-span-4">
                    {selectedChallan ? (
                        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm shadow-xl sticky top-6 space-y-4">
                            <div>
                                <h3 className="text-lg font-bold text-white">Update L/R Details</h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Invoice #{selectedChallan.invoice_number} | {selectedChallan.customer_name}
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <InputLabel htmlFor="transporter_name" value="Transporter Name" />
                                    <TextInput
                                        id="transporter_name"
                                        type="text"
                                        value={data.transporter_name}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('transporter_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.transporter_name} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="lr_number" value="L/R Number" />
                                    <TextInput
                                        id="lr_number"
                                        type="text"
                                        value={data.lr_number}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('lr_number', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.lr_number} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="lr_date" value="L/R Date" />
                                    <TextInput
                                        id="lr_date"
                                        type="date"
                                        value={data.lr_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('lr_date', e.target.value)}
                                    />
                                    <InputError message={errors.lr_date} className="mt-1" />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedChallan(null)}
                                        className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors border border-gray-700/50"
                                    >
                                        Cancel
                                    </button>
                                    <PrimaryButton className="flex-1 justify-center" disabled={processing}>
                                        Save Details
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="bg-gray-800/20 border border-dashed border-gray-700/50 rounded-xl p-8 text-center text-gray-500 backdrop-blur-sm sticky top-6">
                            <svg className="w-12 h-12 text-gray-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-sm font-medium">Select a challan from the list to enter L/R & transport details.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
