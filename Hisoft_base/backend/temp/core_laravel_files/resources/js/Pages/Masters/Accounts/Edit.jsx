import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ account }) {
    const { data, setData, put, processing, errors } = useForm({
        account_number: account.account_number || '',
        head_name: account.head_name || '',
        name: account.name || '',
        contact_person: account.contact_person || '',
        email: account.email || '',
        phone: account.phone || '',
        mobile: account.mobile || '',
        address_line_1: account.address_line_1 || '',
        address_line_2: account.address_line_2 || '',
        address_line_3: account.address_line_3 || '',
        city: account.city || '',
        state: account.state || '',
        country: account.country || '',
        pincode: account.pincode || '',
        gst_number: account.gst_number || '',
        opening_balance: account.opening_balance || 0.00,
        opening_balance_type: account.opening_balance_type || 'DR',
        status: account.status || 'active',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/masters/accounts/${account.id}`);
    };

    return (
        <AuthenticatedLayout
            title="Edit Account"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Party Modification</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Modify details for account: {account.name}</p>
                </div>
            }
        >
            <Head title="Edit Account" />

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column - General Info & Address */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Basic & Address Information
                            </h3>

                            <div>
                                <InputLabel htmlFor="account_number" value="A/C Number / Code" />
                                <TextInput
                                    id="account_number"
                                    type="text"
                                    name="account_number"
                                    value={data.account_number}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('account_number', e.target.value)}
                                    required
                                />
                                <InputError message={errors.account_number} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="name" value="Account Name" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="head_name" value="Short Head Name" />
                                <TextInput
                                    id="head_name"
                                    type="text"
                                    name="head_name"
                                    value={data.head_name}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('head_name', e.target.value)}
                                />
                                <InputError message={errors.head_name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="address_line_1" value="Address Line 1" />
                                <TextInput
                                    id="address_line_1"
                                    type="text"
                                    value={data.address_line_1}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('address_line_1', e.target.value)}
                                />
                            </div>

                            <div>
                                <InputLabel htmlFor="address_line_2" value="Address Line 2" />
                                <TextInput
                                    id="address_line_2"
                                    type="text"
                                    value={data.address_line_2}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('address_line_2', e.target.value)}
                                />
                            </div>

                            <div>
                                <InputLabel htmlFor="address_line_3" value="Address Line 3" />
                                <TextInput
                                    id="address_line_3"
                                    type="text"
                                    value={data.address_line_3}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('address_line_3', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="city" value="City" />
                                    <TextInput
                                        id="city"
                                        type="text"
                                        value={data.city}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('city', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="pincode" value="Pincode" />
                                    <TextInput
                                        id="pincode"
                                        type="text"
                                        value={data.pincode}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('pincode', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="state" value="State" />
                                    <TextInput
                                        id="state"
                                        type="text"
                                        value={data.state}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('state', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="country" value="Country" />
                                    <TextInput
                                        id="country"
                                        type="text"
                                        value={data.country}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('country', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Contact & Statutory */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Contact & Statutory Details
                            </h3>

                            <div>
                                <InputLabel htmlFor="contact_person" value="Contact Person" />
                                <TextInput
                                    id="contact_person"
                                    type="text"
                                    value={data.contact_person}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('contact_person', e.target.value)}
                                />
                                <InputError message={errors.contact_person} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="email" value="Email Address" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="phone" value="Phone" />
                                    <TextInput
                                        id="phone"
                                        type="text"
                                        value={data.phone}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('phone', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mobile" value="Mobile" />
                                    <TextInput
                                        id="mobile"
                                        type="text"
                                        value={data.mobile}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('mobile', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="gst_number" value="GST Number / Tin No." />
                                <TextInput
                                    id="gst_number"
                                    type="text"
                                    value={data.gst_number}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('gst_number', e.target.value)}
                                />
                                <InputError message={errors.gst_number} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-2 gap-4 bg-gray-900/40 p-3 rounded-lg border border-gray-700/30">
                                <div>
                                    <InputLabel htmlFor="opening_balance" value="Opening Balance" />
                                    <TextInput
                                        id="opening_balance"
                                        type="number"
                                        step="0.01"
                                        value={data.opening_balance}
                                        className="mt-1 block w-full bg-gray-800/80 cursor-not-allowed text-gray-400 border-gray-700/50"
                                        readOnly
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="opening_balance_type" value="Balance Type" />
                                    <select
                                        id="opening_balance_type"
                                        value={data.opening_balance_type}
                                        className="mt-1 block w-full rounded-md border-gray-700 bg-gray-800/80 cursor-not-allowed text-gray-400 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm"
                                        disabled
                                    >
                                        <option value="DR">DR</option>
                                        <option value="CR">CR</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="status" value="Account Status" />
                                <select
                                    id="status"
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                                <InputError message={errors.status} className="mt-2" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link
                        href="/masters/accounts"
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                    >
                        Cancel
                    </Link>
                    <PrimaryButton disabled={processing}>
                        Update Account
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
