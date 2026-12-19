import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useCallback } from 'react';

export default function Create({ nextInvoiceNumber, accounts }) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, processing, errors } = useForm({
        invoice_number: nextInvoiceNumber,
        invoice_date: today,
        challan_number: '',
        challan_date: '',
        customer_id: '',
        customer_name: '',
        customer_address: '',
        customer_phone: '',
        transporter_name: '',
        lr_number: '',
        lr_date: '',
        agent_name: '',
        sale_type: 'CR',
        discount_percent: 0,
        discount_amount: 0,
        tax_percent: 0,
        tax_amount: 0,
        freight_charges: 0,
        packing_charges: 0,
        other_charges: 0,
        remark: '',
        items: [],
    });

    // Item entry state
    const [currentItem, setCurrentItem] = useState({
        product_code: '', product_name: '', item_category: '',
        size: '', color: '', quantity: 1, mrp: 0, rate: 0, amount: 0,
        sz1: 0, sz2: 0, sz3: 0, sz4: 0, sz5: 0, sz6: 0,
    });

    const [customerSearch, setCustomerSearch] = useState('');
    const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

    const filteredAccounts = accounts.filter(a =>
        a.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
        (a.account_number && a.account_number.toLowerCase().includes(customerSearch.toLowerCase()))
    ).slice(0, 10);

    const selectCustomer = (account) => {
        setData({
            ...data,
            customer_id: account.id,
            customer_name: account.name,
            customer_address: [account.address_line_1, account.city, account.state].filter(Boolean).join(', '),
            customer_phone: account.mobile || account.phone || '',
        });
        setCustomerSearch(account.name);
        setShowCustomerDropdown(false);
    };

    const updateCurrentItem = (field, value) => {
        const updated = { ...currentItem, [field]: value };
        // Auto-calculate amount
        if (['quantity', 'rate'].includes(field)) {
            const qty = field === 'quantity' ? parseFloat(value) || 0 : parseFloat(updated.quantity) || 0;
            const rate = field === 'rate' ? parseFloat(value) || 0 : parseFloat(updated.rate) || 0;
            updated.amount = (qty * rate).toFixed(2);
        }
        setCurrentItem(updated);
    };

    const addItem = () => {
        if (!currentItem.product_name || currentItem.quantity <= 0) return;
        const newItems = [...data.items, { ...currentItem, amount: parseFloat(currentItem.amount) || 0 }];
        setData('items', newItems);
        setCurrentItem({
            product_code: '', product_name: '', item_category: '',
            size: '', color: '', quantity: 1, mrp: 0, rate: 0, amount: 0,
            sz1: 0, sz2: 0, sz3: 0, sz4: 0, sz5: 0, sz6: 0,
        });
    };

    const removeItem = (index) => {
        const newItems = data.items.filter((_, i) => i !== index);
        setData('items', newItems);
    };

    // Totals
    const totalQty = data.items.reduce((sum, item) => sum + parseFloat(item.quantity || 0), 0);
    const grossAmount = data.items.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
    const discountAmount = parseFloat(data.discount_amount) || 0;
    const taxAmount = parseFloat(data.tax_amount) || 0;
    const freight = parseFloat(data.freight_charges) || 0;
    const packing = parseFloat(data.packing_charges) || 0;
    const otherCharges = parseFloat(data.other_charges) || 0;
    const netAmount = grossAmount - discountAmount + taxAmount + freight + packing + otherCharges;

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/sales/challans');
    };

    return (
        <AuthenticatedLayout
            title="New Sales Bill"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">Sale Entry Form</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Create a new delivery challan / sales bill</p>
                </div>
            }
        >
            <Head title="New Sales Bill" />

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Header Section */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* Left: Invoice Info */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Invoice Details
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel htmlFor="invoice_number" value="Invoice No." />
                                    <TextInput
                                        id="invoice_number"
                                        type="number"
                                        value={data.invoice_number}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('invoice_number', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.invoice_number} className="mt-1" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="invoice_date" value="Invoice Date" />
                                    <TextInput
                                        id="invoice_date"
                                        type="date"
                                        value={data.invoice_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('invoice_date', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <InputLabel htmlFor="sale_type" value="Sale Type" />
                                <div className="flex gap-4 mt-2">
                                    {[{ value: 'CR', label: 'Credit Sale' }, { value: 'CS', label: 'Cash' }, { value: 'CH', label: 'Delivery Challan' }].map(opt => (
                                        <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="sale_type"
                                                value={opt.value}
                                                checked={data.sale_type === opt.value}
                                                onChange={(e) => setData('sale_type', e.target.value)}
                                                className="text-indigo-600 focus:ring-indigo-600 bg-gray-900 border-gray-600"
                                            />
                                            <span className="text-sm text-gray-300">{opt.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Middle: Customer */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Customer
                            </h3>
                            <div className="relative">
                                <InputLabel htmlFor="customer_search" value="Customer Name" />
                                <TextInput
                                    id="customer_search"
                                    type="text"
                                    value={customerSearch}
                                    className="mt-1 block w-full"
                                    onChange={(e) => {
                                        setCustomerSearch(e.target.value);
                                        setShowCustomerDropdown(true);
                                    }}
                                    onFocus={() => setShowCustomerDropdown(true)}
                                    placeholder="Type to search..."
                                    autoComplete="off"
                                />
                                {showCustomerDropdown && customerSearch && filteredAccounts.length > 0 && (
                                    <div className="absolute z-50 w-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-48 overflow-y-auto">
                                        {filteredAccounts.map(acc => (
                                            <button
                                                key={acc.id}
                                                type="button"
                                                onClick={() => selectCustomer(acc)}
                                                className="w-full text-left px-3 py-2 hover:bg-indigo-600/20 text-sm text-gray-300 border-b border-gray-800 last:border-0"
                                            >
                                                <span className="font-medium">{acc.name}</span>
                                                {acc.city && <span className="text-gray-500 ml-2">({acc.city})</span>}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <InputError message={errors.customer_id} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="customer_address" value="Address" />
                                <TextInput
                                    id="customer_address"
                                    type="text"
                                    value={data.customer_address}
                                    className="mt-1 block w-full text-gray-400"
                                    readOnly
                                />
                            </div>
                            <div>
                                <InputLabel htmlFor="customer_phone" value="Mobile No." />
                                <TextInput
                                    id="customer_phone"
                                    type="text"
                                    value={data.customer_phone}
                                    className="mt-1 block w-full text-gray-400"
                                    readOnly
                                />
                            </div>
                        </div>

                        {/* Right: Transport & Agent */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                Transport & Agent
                            </h3>
                            <div>
                                <InputLabel htmlFor="agent_name" value="Agent Name" />
                                <TextInput
                                    id="agent_name"
                                    type="text"
                                    value={data.agent_name}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('agent_name', e.target.value)}
                                />
                            </div>
                            <div>
                                <InputLabel htmlFor="transporter_name" value="Transporter Name" />
                                <TextInput
                                    id="transporter_name"
                                    type="text"
                                    value={data.transporter_name}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('transporter_name', e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel htmlFor="lr_number" value="L/R No." />
                                    <TextInput
                                        id="lr_number"
                                        type="text"
                                        value={data.lr_number}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('lr_number', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="challan_number" value="Challan No." />
                                    <TextInput
                                        id="challan_number"
                                        type="text"
                                        value={data.challan_number}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('challan_number', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Item Entry Row */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 backdrop-blur-sm shadow-xl">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-3">
                        Add Items
                    </h3>
                    <div className="grid grid-cols-12 gap-2 items-end">
                        <div className="col-span-2">
                            <InputLabel value="Design / Code" className="text-xs" />
                            <TextInput
                                type="text"
                                value={currentItem.item_category}
                                onChange={(e) => updateCurrentItem('item_category', e.target.value)}
                                className="mt-1 block w-full text-sm"
                                placeholder="Category"
                            />
                        </div>
                        <div className="col-span-3">
                            <InputLabel value="Item Name" className="text-xs" />
                            <TextInput
                                type="text"
                                value={currentItem.product_name}
                                onChange={(e) => updateCurrentItem('product_name', e.target.value)}
                                className="mt-1 block w-full text-sm"
                                placeholder="Product name"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="Size" className="text-xs" />
                            <TextInput
                                type="text"
                                value={currentItem.size}
                                onChange={(e) => updateCurrentItem('size', e.target.value)}
                                className="mt-1 block w-full text-sm"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="Color" className="text-xs" />
                            <TextInput
                                type="text"
                                value={currentItem.color}
                                onChange={(e) => updateCurrentItem('color', e.target.value)}
                                className="mt-1 block w-full text-sm"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="MRP" className="text-xs" />
                            <TextInput
                                type="number"
                                step="0.01"
                                value={currentItem.mrp}
                                onChange={(e) => updateCurrentItem('mrp', e.target.value)}
                                className="mt-1 block w-full text-sm"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="Qty" className="text-xs" />
                            <TextInput
                                type="number"
                                step="1"
                                value={currentItem.quantity}
                                onChange={(e) => updateCurrentItem('quantity', e.target.value)}
                                className="mt-1 block w-full text-sm"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="Rate" className="text-xs" />
                            <TextInput
                                type="number"
                                step="0.01"
                                value={currentItem.rate}
                                onChange={(e) => updateCurrentItem('rate', e.target.value)}
                                className="mt-1 block w-full text-sm"
                            />
                        </div>
                        <div className="col-span-1">
                            <InputLabel value="Amount" className="text-xs" />
                            <TextInput
                                type="number"
                                step="0.01"
                                value={currentItem.amount}
                                className="mt-1 block w-full text-sm bg-gray-800/80 text-gray-400"
                                readOnly
                            />
                        </div>
                        <div className="col-span-1">
                            <button
                                type="button"
                                onClick={addItem}
                                className="w-full mt-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg transition-colors"
                            >
                                + Add
                            </button>
                        </div>
                    </div>
                    <InputError message={errors.items} className="mt-2" />
                </div>

                {/* Items Grid */}
                {data.items.length > 0 && (
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                                    <tr>
                                        <th className="px-3 py-2 w-10">#</th>
                                        <th className="px-3 py-2">Category</th>
                                        <th className="px-3 py-2">Item Name</th>
                                        <th className="px-3 py-2">Size</th>
                                        <th className="px-3 py-2">Color</th>
                                        <th className="px-3 py-2 text-right">MRP</th>
                                        <th className="px-3 py-2 text-right">Qty</th>
                                        <th className="px-3 py-2 text-right">Rate</th>
                                        <th className="px-3 py-2 text-right">Amount</th>
                                        <th className="px-3 py-2 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {data.items.map((item, i) => (
                                        <tr key={i} className="hover:bg-white/[0.02]">
                                            <td className="px-3 py-2 text-gray-500">{i + 1}</td>
                                            <td className="px-3 py-2 text-gray-400">{item.item_category}</td>
                                            <td className="px-3 py-2 text-gray-300">{item.product_name}</td>
                                            <td className="px-3 py-2 text-gray-400">{item.size}</td>
                                            <td className="px-3 py-2 text-gray-400">{item.color}</td>
                                            <td className="px-3 py-2 text-right text-gray-400">{parseFloat(item.mrp).toFixed(2)}</td>
                                            <td className="px-3 py-2 text-right text-gray-300">{item.quantity}</td>
                                            <td className="px-3 py-2 text-right text-gray-300">{parseFloat(item.rate).toFixed(2)}</td>
                                            <td className="px-3 py-2 text-right font-medium text-emerald-400">
                                                ₹{parseFloat(item.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-3 py-2">
                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(i)}
                                                    className="text-gray-600 hover:text-red-400 transition-colors"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Footer: Totals, Remark, Save */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 backdrop-blur-sm shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* Left: Remark */}
                        <div className="space-y-3">
                            <InputLabel htmlFor="remark" value="Remark" />
                            <textarea
                                id="remark"
                                value={data.remark}
                                onChange={(e) => setData('remark', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600"
                                rows={3}
                            />
                        </div>

                        {/* Middle: Additional Charges */}
                        <div className="space-y-2">
                            <h4 className="text-xs font-semibold text-gray-400 uppercase">Charges</h4>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <InputLabel value="Packing" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.packing_charges} onChange={(e) => setData('packing_charges', e.target.value)} className="mt-1 block w-full text-sm" />
                                </div>
                                <div>
                                    <InputLabel value="Freight" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.freight_charges} onChange={(e) => setData('freight_charges', e.target.value)} className="mt-1 block w-full text-sm" />
                                </div>
                                <div>
                                    <InputLabel value="Disc. %" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.discount_percent} onChange={(e) => {
                                        const pct = parseFloat(e.target.value) || 0;
                                        setData({ ...data, discount_percent: pct, discount_amount: ((grossAmount * pct) / 100).toFixed(2) });
                                    }} className="mt-1 block w-full text-sm" />
                                </div>
                                <div>
                                    <InputLabel value="Tax %" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.tax_percent} onChange={(e) => {
                                        const pct = parseFloat(e.target.value) || 0;
                                        const taxable = grossAmount - (parseFloat(data.discount_amount) || 0);
                                        setData({ ...data, tax_percent: pct, tax_amount: ((taxable * pct) / 100).toFixed(2) });
                                    }} className="mt-1 block w-full text-sm" />
                                </div>
                            </div>
                        </div>

                        {/* Right: Summary */}
                        <div className="space-y-2 bg-gray-900/50 p-4 rounded-lg border border-gray-700/30">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Total Qty</span>
                                <span className="text-gray-300 font-medium">{totalQty}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Gross Amount</span>
                                <span className="text-gray-300">₹{grossAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Discount</span>
                                <span className="text-red-400">−₹{discountAmount.toFixed ? parseFloat(discountAmount).toFixed(2) : '0.00'}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Tax</span>
                                <span className="text-gray-300">+₹{parseFloat(taxAmount).toFixed(2)}</span>
                            </div>
                            {(freight > 0 || packing > 0) && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Freight + Packing</span>
                                    <span className="text-gray-300">+₹{(freight + packing).toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-base font-bold border-t border-gray-700 pt-2 mt-2">
                                <span className="text-white">Net Amount</span>
                                <span className="text-emerald-400">₹{netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link
                        href="/sales/challans"
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                    >
                        Cancel
                    </Link>
                    <PrimaryButton disabled={processing || data.items.length === 0}>
                        Save Bill
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
