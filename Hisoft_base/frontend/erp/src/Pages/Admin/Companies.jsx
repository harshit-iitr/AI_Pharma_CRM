import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import { Head, useForm, router } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function Companies({ auth, companies, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCompany, setEditingCompany] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        address_line_1: '',
        address_line_2: '',
        phone: '',
        fax: '',
        email: '',
        pan_number: '',
        gst_number: '',
    });

    const handleSearch = (query) => {
        router.get(route('admin.companies.index'), { search: query }, { preserveState: true, replace: true });
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const openModal = (company = null) => {
        clearErrors();
        if (company) {
            setEditingCompany(company);
            setData({
                name: company.name || '',
                address_line_1: company.address_line_1 || '',
                address_line_2: company.address_line_2 || '',
                phone: company.phone || '',
                fax: company.fax || '',
                email: company.email || '',
                pan_number: company.pan_number || '',
                gst_number: company.gst_number || '',
            });
        } else {
            setEditingCompany(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => reset(), 200);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingCompany) {
            put(route('admin.companies.update', editingCompany.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('admin.companies.index'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this company?')) {
            router.delete(route('admin.companies.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const columns = [
        { label: 'Company Name', key: 'name' },
        { label: 'Email', key: 'email' },
        { label: 'Phone', key: 'phone' },
        { label: 'GST Number', key: 'gst_number' },
        { label: 'PAN Number', key: 'pan_number' },
        {
            label: 'Actions',
            key: 'actions',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={() => openModal(row)}
                        className="px-2 py-1 text-xs font-semibold text-indigo-600 bg-indigo-100 rounded hover:bg-indigo-200"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete(row.id)}
                        className="px-2 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded hover:bg-red-200"
                    >
                        Delete
                    </button>
                </div>
            )
        }
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                        Company Management
                    </h2>
                    <PrimaryButton onClick={() => openModal()}>Add New Company</PrimaryButton>
                </div>
            }
        >
            <Head title="Companies" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <DataTable
                            columns={columns}
                            data={companies.data}
                            pagination={companies}
                            searchValue={search}
                            onSearch={handleSearch}
                            onPageChange={handlePageChange}
                            emptyMessage="No companies found."
                        />
                    </div>
                </div>
            </div>

            <Modal show={isModalOpen} onClose={closeModal} maxWidth="2xl">
                <form onSubmit={submit} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-6">
                        {editingCompany ? 'Edit Company' : 'Add New Company'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1 md:col-span-2">
                            <InputLabel htmlFor="name" value="Company Name *" />
                            <TextInput
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 block w-full"
                                required
                            />
                            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                        </div>

                        <div>
                            <InputLabel htmlFor="email" value="Email Address" />
                            <TextInput
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                        </div>

                        <div>
                            <InputLabel htmlFor="phone" value="Phone Number" />
                            <TextInput
                                id="phone"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
                        </div>

                        <div>
                            <InputLabel htmlFor="gst_number" value="GST Number" />
                            <TextInput
                                id="gst_number"
                                value={data.gst_number}
                                onChange={(e) => setData('gst_number', e.target.value)}
                                className="mt-1 block w-full uppercase"
                            />
                            {errors.gst_number && <div className="text-red-500 text-xs mt-1">{errors.gst_number}</div>}
                        </div>

                        <div>
                            <InputLabel htmlFor="pan_number" value="PAN Number" />
                            <TextInput
                                id="pan_number"
                                value={data.pan_number}
                                onChange={(e) => setData('pan_number', e.target.value)}
                                className="mt-1 block w-full uppercase"
                            />
                            {errors.pan_number && <div className="text-red-500 text-xs mt-1">{errors.pan_number}</div>}
                        </div>

                        <div className="col-span-1 md:col-span-2">
                            <InputLabel htmlFor="address_line_1" value="Address Line 1" />
                            <TextInput
                                id="address_line_1"
                                value={data.address_line_1}
                                onChange={(e) => setData('address_line_1', e.target.value)}
                                className="mt-1 block w-full"
                            />
                        </div>

                        <div className="col-span-1 md:col-span-2">
                            <InputLabel htmlFor="address_line_2" value="Address Line 2" />
                            <TextInput
                                id="address_line_2"
                                value={data.address_line_2}
                                onChange={(e) => setData('address_line_2', e.target.value)}
                                className="mt-1 block w-full"
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="fax" value="Fax" />
                            <TextInput
                                id="fax"
                                value={data.fax}
                                onChange={(e) => setData('fax', e.target.value)}
                                className="mt-1 block w-full"
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>Cancel</SecondaryButton>
                        <PrimaryButton className="ms-3" disabled={processing}>
                            {editingCompany ? 'Update Company' : 'Save Company'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
