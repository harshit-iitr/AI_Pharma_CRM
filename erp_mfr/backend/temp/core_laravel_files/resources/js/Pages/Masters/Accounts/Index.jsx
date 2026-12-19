import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ accounts, filters, nextId, accountTypes }) {
    const [search, setSearch] = useState(filters.search || '');
    const [showForm, setShowForm] = useState(false);
    const [editingAccount, setEditingAccount] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        account_number: '',
        head_name: '',
        name: '',
        account_type_id: '',
        designation: '',
        contact_person: '',
        email: '',
        phone: '',
        mobile: '',
        address_line_1: '',
        address_line_2: '',
        address_line_3: '',
        city: '',
        state: 'MP',
        country: 'India',
        pincode: '',
        gst_number: '',
        opening_balance: 0.00,
        opening_balance_type: 'DR',
        status: 'active',
        photo: null,
        rate: '',
    });

    const handleSearch = (query) => {
        router.get(
            route('masters.accounts.index'),
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this account?')) {
            router.delete(route('masters.accounts.destroy', id));
        }
    };

    const handleAdd = () => {
        reset();
        clearErrors();
        setEditingAccount(null);
        setPhotoPreview(null);
        setShowForm(true);
    };

    const handleEdit = (account) => {
        setEditingAccount(account);
        setPhotoPreview(account.photo_path ? `/storage/${account.photo_path}` : null);
        clearErrors();
        setData({
            account_number: account.account_number || '',
            head_name: account.head_name || '',
            name: account.name || '',
            account_type_id: account.account_type_id || '',
            designation: account.designation || '',
            contact_person: account.contact_person || '',
            email: account.email || '',
            phone: account.phone || '',
            mobile: account.mobile || '',
            address_line_1: account.address_line_1 || '',
            address_line_2: account.address_line_2 || '',
            address_line_3: account.address_line_3 || '',
            city: account.city || '',
            state: account.state || 'MP',
            country: account.country || 'India',
            pincode: account.pincode || '',
            gst_number: account.gst_number || '',
            opening_balance: account.opening_balance || 0.00,
            opening_balance_type: account.opening_balance_type || 'DR',
            status: account.status || 'active',
            photo: null,
            rate: account.rate || '',
        });
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingAccount(null);
        setPhotoPreview(null);
        reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingAccount) {
            // Because PHP doesn't support files via PUT, we spoof PUT using post
            router.post(route('masters.accounts.update', editingAccount.id), {
                _method: 'put',
                ...data,
            }, {
                forceFormData: true,
                onSuccess: () => {
                    setShowForm(false);
                    setEditingAccount(null);
                    setPhotoPreview(null);
                    reset();
                },
            });
        } else {
            post(route('masters.accounts.store'), {
                onSuccess: () => {
                    setShowForm(false);
                    reset();
                },
            });
        }
    };

    const columns = [
        { 
            label: 'A/C Number', 
            key: 'account_number',
            render: (row) => (
                <span className="font-semibold text-indigo-400">{row.account_number}</span>
            )
        },
        {
            label: 'Name',
            key: 'name',
            render: (row) => (
                <div className="flex items-center gap-3">
                    {row.photo_path ? (
                        <img
                            src={`/storage/${row.photo_path}`}
                            alt={row.name}
                            className="w-9 h-9 rounded-full object-cover border border-gray-750 flex-shrink-0"
                        />
                    ) : (
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-655 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {row.name.charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div>
                        <div className="font-medium text-white">{row.name}</div>
                        {row.designation && (
                            <div className="text-xs text-gray-400 mt-0.5">{row.designation}</div>
                        )}
                    </div>
                </div>
            )
        },
        {
            label: 'Type',
            key: 'account_type',
            render: (row) => (
                <span className="text-xs text-gray-300 font-medium px-2 py-0.5 rounded bg-gray-800/80 border border-gray-700/50">
                    {row.account_type?.name || '-'}
                </span>
            )
        },
        {
            label: 'Rate',
            key: 'rate',
            render: (row) => row.rate ? `₹${parseFloat(row.rate).toFixed(2)}` : '-'
        },
        { label: 'City', key: 'city' },
        { label: 'Mobile / Phone', key: 'mobile', render: (row) => row.mobile || row.phone || '-' },
        {
            label: 'Status',
            key: 'status',
            render: (row) => (
                <span
                    className={`px-2 py-0.5 text-xs font-semibold rounded-full ${row.status === 'active'
                        ? 'bg-emerald-550/10 text-emerald-450'
                        : 'bg-red-550/10 text-red-450'
                    }`}
                >
                    {row.status}
                </span>
            ),
        },
        {
            label: 'Actions',
            key: 'actions',
            width: '120px',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={() => handleEdit(row)}
                        className="p-1 text-gray-400 hover:text-indigo-400 transition-colors"
                        title="Edit Account"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => handleDelete(row.id)}
                        className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                        title="Delete Account"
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
            title="Accounts Master"
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">
                            {showForm ? (editingAccount ? 'Edit Account' : 'New Account Entry') : 'Accounts / Parties'}
                        </h2>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {showForm ? 'Fill in account, statutory, and contact details' : 'Manage accounts, suppliers, and customers'}
                        </p>
                    </div>
                    {!showForm && (
                        <button
                            onClick={handleAdd}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Account
                        </button>
                    )}
                </div>
            }
        >
            <Head title="Accounts" />

            {showForm ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm shadow-xl">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            
                            {/* Column 1 - Basic Info */}
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-1.5">
                                    Basic Information
                                </h3>

                                <div>
                                    <InputLabel htmlFor="account_number" value="A/C Number / Code" />
                                    <div className="flex gap-2 mt-1">
                                        <TextInput
                                            id="account_number"
                                            type="text"
                                            name="account_number"
                                            value={data.account_number}
                                            className="block w-full text-sm py-1.5"
                                            onChange={(e) => setData('account_number', e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setData('account_number', String(nextId))}
                                            className="px-2.5 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
                                            title="Auto-Generate next A/C Number (Max ID + 1)"
                                        >
                                            Generate
                                        </button>
                                    </div>
                                    <InputError message={errors.account_number} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="name" value="Account Name" />
                                    <TextInput
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <InputLabel htmlFor="account_type_id" value="Account Type" />
                                        <a
                                            href={route('masters.account-types.index')}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                                            title="Open Account Types manager in a new tab"
                                        >
                                            Manage Types →
                                        </a>
                                    </div>
                                    <select
                                        id="account_type_id"
                                        value={data.account_type_id}
                                        onChange={(e) => setData('account_type_id', e.target.value)}
                                        className="block w-full rounded-lg border border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm px-3 py-1.5 text-sm"
                                    >
                                        <option value="">Select Account Type</option>
                                        {(accountTypes || []).map((type) => (
                                            <option key={type.id} value={type.id}>
                                                {type.name}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.account_type_id} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="head_name" value="Short Head Name" />
                                    <TextInput
                                        id="head_name"
                                        type="text"
                                        name="head_name"
                                        value={data.head_name}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('head_name', e.target.value)}
                                    />
                                    <InputError message={errors.head_name} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="status" value="Account Status" />
                                    <select
                                        id="status"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="mt-1 block w-full rounded-md border border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm px-3 py-1.5 text-sm"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                    <InputError message={errors.status} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="rate" value="Cutting Rate" />
                                    <TextInput
                                        id="rate"
                                        type="number"
                                        step="0.01"
                                        value={data.rate}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('rate', e.target.value)}
                                        placeholder="0.00"
                                    />
                                    <InputError message={errors.rate} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="photo" value="Account Photo / Logo" />
                                    <div className="mt-1.5 flex items-center gap-3">
                                        {photoPreview ? (
                                            <img
                                                src={photoPreview}
                                                alt="Preview"
                                                className="w-10 h-10 rounded-full object-cover border border-gray-700 flex-shrink-0"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-400 text-[10px] font-semibold flex-shrink-0">
                                                No Photo
                                            </div>
                                        )}
                                        <input
                                            id="photo"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                setData('photo', file);
                                                if (file) {
                                                    setPhotoPreview(URL.createObjectURL(file));
                                                } else {
                                                    setPhotoPreview(null);
                                                }
                                            }}
                                            className="block w-full text-xs text-gray-400
                                                file:mr-2 file:py-1 file:px-2.5
                                                file:rounded-full file:border-0
                                                file:text-[11px] file:font-semibold
                                                file:bg-indigo-600/10 file:text-indigo-400
                                                hover:file:bg-indigo-600/20 cursor-pointer"
                                        />
                                    </div>
                                    <InputError message={errors.photo} className="mt-1 text-xs" />
                                </div>
                            </div>

                            {/* Column 2 - Address Info */}
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-1.5">
                                    Address Details
                                </h3>

                                <div>
                                    <InputLabel htmlFor="address_line_1" value="Address Line 1" />
                                    <TextInput
                                        id="address_line_1"
                                        type="text"
                                        value={data.address_line_1}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('address_line_1', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="address_line_2" value="Address Line 2" />
                                    <TextInput
                                        id="address_line_2"
                                        type="text"
                                        value={data.address_line_2}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('address_line_2', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="address_line_3" value="Address Line 3" />
                                    <TextInput
                                        id="address_line_3"
                                        type="text"
                                        value={data.address_line_3}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('address_line_3', e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel htmlFor="city" value="City" />
                                        <TextInput
                                            id="city"
                                            type="text"
                                            value={data.city}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('city', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="pincode" value="Pincode" />
                                        <TextInput
                                            id="pincode"
                                            type="text"
                                            value={data.pincode}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('pincode', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel htmlFor="state" value="State" />
                                        <TextInput
                                            id="state"
                                            type="text"
                                            value={data.state}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('state', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="country" value="Country" />
                                        <TextInput
                                            id="country"
                                            type="text"
                                            value={data.country}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('country', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Column 3 - Contact & Statutory Info */}
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-1.5">
                                    Contact & Statutory Details
                                </h3>

                                <div>
                                    <InputLabel htmlFor="contact_person" value="Contact Person" />
                                    <TextInput
                                        id="contact_person"
                                        type="text"
                                        value={data.contact_person}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('contact_person', e.target.value)}
                                    />
                                    <InputError message={errors.contact_person} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="designation" value="Designation" />
                                    <TextInput
                                        id="designation"
                                        type="text"
                                        value={data.designation}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('designation', e.target.value)}
                                        placeholder="e.g. Manager, Owner"
                                    />
                                    <InputError message={errors.designation} className="mt-1 text-xs" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="email" value="Email Address" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    <InputError message={errors.email} className="mt-1 text-xs" />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel htmlFor="phone" value="Phone" />
                                        <TextInput
                                            id="phone"
                                            type="text"
                                            value={data.phone}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('phone', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="mobile" value="Mobile" />
                                        <TextInput
                                            id="mobile"
                                            type="text"
                                            value={data.mobile}
                                            className="mt-1 block w-full text-sm py-1.5"
                                            onChange={(e) => setData('mobile', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <InputLabel htmlFor="gst_number" value="GST Number" />
                                    <TextInput
                                        id="gst_number"
                                        type="text"
                                        value={data.gst_number}
                                        className="mt-1 block w-full text-sm py-1.5"
                                        onChange={(e) => setData('gst_number', e.target.value)}
                                    />
                                    <InputError message={errors.gst_number} className="mt-1 text-xs" />
                                </div>

                                <div className="grid grid-cols-2 gap-3 bg-gray-900/40 p-2.5 rounded-lg border border-gray-700/30">
                                    <div>
                                        <InputLabel htmlFor="opening_balance" value="Opening Bal." />
                                        <TextInput
                                            id="opening_balance"
                                            type="number"
                                            step="0.01"
                                            value={data.opening_balance}
                                            className="mt-1 block w-full bg-gray-805/85 cursor-not-allowed text-gray-400 border-gray-700/50 text-sm py-1.5"
                                            readOnly
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="opening_balance_type" value="Bal. Type" />
                                        <select
                                            id="opening_balance_type"
                                            value={data.opening_balance_type}
                                            className="mt-1 block w-full rounded-md border-gray-700 bg-gray-805/85 cursor-not-allowed text-gray-400 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm px-3 py-1.5 text-sm"
                                            disabled
                                        >
                                            <option value="DR">DR</option>
                                            <option value="CR">CR</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                        <SecondaryButton onClick={handleCancel} disabled={processing}>
                            Cancel
                        </SecondaryButton>
                        <PrimaryButton disabled={processing}>
                            {editingAccount ? 'Update Account' : 'Save Account'}
                        </PrimaryButton>
                    </div>
                </form>
            ) : (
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
            )}
        </AuthenticatedLayout>
    );
}
