import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ item, categories }) {
    const { data, setData, put, processing, errors } = useForm({
        code: item.code || '',
        name: item.name || '',
        category_id: item.category_id || '',
        batch_number: item.batch_number || '',
        mrp: item.mrp || 0.00,
        purchase_rate: item.purchase_rate || 0.00,
        sale_rate: item.sale_rate || 0.00,
        vat_percentage: item.vat_percentage || 0.00,
        cst_percentage: item.cst_percentage || 0.00,
        current_qty: item.current_qty || 0.00,
        unit: item.unit || 'Pcs',
        location: item.location || '',
        manufacture_date: item.manufacture_date || '',
        expiry_date: item.expiry_date || '',
        sz1: item.sz1 || 0,
        sz2: item.sz2 || 0,
        sz3: item.sz3 || 0,
        sz4: item.sz4 || 0,
        sz5: item.sz5 || 0,
        sz6: item.sz6 || 0,
        is_active: item.is_active ?? true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('masters.items.update', item.id));
    };

    return (
        <AuthenticatedLayout
            title="Edit Item"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Modify Item Details</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Modify properties and pricing for item: {item.name}</p>
                </div>
            }
        >
            <Head title="Edit Item" />

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column - Core Fields */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Product details
                            </h3>

                            <div>
                                <InputLabel htmlFor="name" value="Item Name" />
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

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="code" value="Item Code / Design No" />
                                    <TextInput
                                        id="code"
                                        type="text"
                                        name="code"
                                        value={data.code}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('code', e.target.value)}
                                    />
                                    <InputError message={errors.code} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="category_id" value="Category" />
                                    <select
                                        id="category_id"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.category_id} className="mt-2" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="batch_number" value="Batch Number" />
                                    <TextInput
                                        id="batch_number"
                                        type="text"
                                        value={data.batch_number}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('batch_number', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="unit" value="Unit of Measure" />
                                    <TextInput
                                        id="unit"
                                        type="text"
                                        value={data.unit}
                                        placeholder="e.g. Pcs, Mtr, Box"
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('unit', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="location" value="Rack Location" />
                                    <TextInput
                                        id="location"
                                        type="text"
                                        value={data.location}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('location', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="current_qty" value="Opening Stock Qty" />
                                    <TextInput
                                        id="current_qty"
                                        type="number"
                                        step="0.01"
                                        value={data.current_qty}
                                        className="mt-1 block w-full bg-gray-800/80 cursor-not-allowed text-gray-400 border-gray-700/50"
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="manufacture_date" value="Manufacturing Date" />
                                    <TextInput
                                        id="manufacture_date"
                                        type="date"
                                        value={data.manufacture_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('manufacture_date', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="expiry_date" value="Expiry Date" />
                                    <TextInput
                                        id="expiry_date"
                                        type="date"
                                        value={data.expiry_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('expiry_date', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Pricing & Tax */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Pricing & Statutory
                            </h3>

                            <div>
                                <InputLabel htmlFor="mrp" value="Maximum Retail Price (MRP)" />
                                <TextInput
                                    id="mrp"
                                    type="number"
                                    step="0.01"
                                    value={data.mrp}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('mrp', e.target.value)}
                                    required
                                />
                                <InputError message={errors.mrp} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="purchase_rate" value="Purchase Rate" />
                                <TextInput
                                    id="purchase_rate"
                                    type="number"
                                    step="0.01"
                                    value={data.purchase_rate}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('purchase_rate', e.target.value)}
                                    required
                                />
                                <InputError message={errors.purchase_rate} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="sale_rate" value="Selling Rate" />
                                <TextInput
                                    id="sale_rate"
                                    type="number"
                                    step="0.01"
                                    value={data.sale_rate}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('sale_rate', e.target.value)}
                                    required
                                />
                                <InputError message={errors.sale_rate} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="vat_percentage" value="VAT %" />
                                    <TextInput
                                        id="vat_percentage"
                                        type="number"
                                        step="0.01"
                                        value={data.vat_percentage}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('vat_percentage', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="cst_percentage" value="CST %" />
                                    <TextInput
                                        id="cst_percentage"
                                        type="number"
                                        step="0.01"
                                        value={data.cst_percentage}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('cst_percentage', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="is_active" value="Active Status" />
                                <select
                                    id="is_active"
                                    value={data.is_active ? '1' : '0'}
                                    onChange={(e) => setData('is_active', e.target.value === '1')}
                                    className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm"
                                >
                                    <option value="1">Active</option>
                                    <option value="0">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legacy Sizes Card */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                        Legacy Size Specifications (sz1 - sz6)
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                            <div key={num}>
                                <InputLabel htmlFor={`sz${num}`} value={`Size ${num}`} />
                                <TextInput
                                    id={`sz${num}`}
                                    type="number"
                                    name={`sz${num}`}
                                    value={data[`sz${num}`]}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData(`sz${num}`, e.target.value)}
                                />
                                <InputError message={errors[`sz${num}`]} className="mt-2" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link
                        href={route('masters.items.index')}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                    >
                        Cancel
                    </Link>
                    <PrimaryButton disabled={processing}>
                        Update Item
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
