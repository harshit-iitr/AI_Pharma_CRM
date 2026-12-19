import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import InputError from '@/Components/InputError';

export default function Create({ suppliers, items }) {
    const { data, setData, post, processing, errors } = useForm({
        invoice_number: '',
        invoice_date: new Date().toISOString().split('T')[0],
        supplier_id: '',
        total_quantity: 0,
        gross_amount: 0,
        discount_percent: 0,
        discount_amount: 0,
        cgst_amount: 0,
        sgst_amount: 0,
        igst_amount: 0,
        tax_amount: 0,
        net_amount: 0,
        items: []
    });

    const [currentItem, setCurrentItem] = useState({
        item_id: '',
        quantity: 0,
        rate: 0,
        gst_per: 0,
        gstty: 'CGST/SGST'
    });

    const addItem = () => {
        if (!currentItem.item_id || !currentItem.quantity || !currentItem.rate) return;

        const qty = parseFloat(currentItem.quantity);
        const rate = parseFloat(currentItem.rate);
        const amount = qty * rate;
        const taxable = amount;
        
        const gst_per = parseFloat(currentItem.gst_per || 0);
        let igst = 0, cgst = 0, sgst = 0;

        if (currentItem.gstty === 'IGST') {
            igst = (taxable * gst_per) / 100;
        } else {
            cgst = (taxable * (gst_per / 2)) / 100;
            sgst = (taxable * (gst_per / 2)) / 100;
        }

        const netItemAmount = amount + cgst + sgst + igst;

        const newItems = [...data.items, {
            ...currentItem,
            taxable: taxable,
            gst_per: gst_per,
            gstty: currentItem.gstty,
            cgst_amount: cgst,
            sgst_amount: sgst,
            igst_amount: igst,
            amount: netItemAmount
        }];

        calculateTotals(newItems);
        setCurrentItem({ item_id: '', quantity: 0, rate: 0, gst_per: 0, gstty: 'CGST/SGST' });
    };

    const calculateTotals = (itemsList) => {
        let qty = 0, gross = 0, cgst = 0, sgst = 0, igst = 0;
        itemsList.forEach(item => {
            qty += parseFloat(item.quantity);
            const amt = parseFloat(item.quantity) * parseFloat(item.rate);
            gross += amt;
            cgst += parseFloat(item.cgst_amount || 0);
            sgst += parseFloat(item.sgst_amount || 0);
            igst += parseFloat(item.igst_amount || 0);
        });

        const discAmt = (gross * parseFloat(data.discount_percent || 0)) / 100;
        const tax = cgst + sgst + igst;
        const net = (gross - discAmt) + tax;

        setData({
            ...data,
            items: itemsList,
            total_quantity: qty,
            gross_amount: gross,
            discount_amount: discAmt,
            cgst_amount: cgst,
            sgst_amount: sgst,
            igst_amount: igst,
            tax_amount: tax,
            net_amount: net
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('purchases.store'));
    };

    return (
        <AuthenticatedLayout
            title="Create Purchase Bill"
            header={
                <div>
                    <h2 className="text-xl font-bold text-white">New Purchase Bill (Fabric)</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Record a new purchase entry</p>
                </div>
            }
        >
            <Head title="Create Purchase Bill" />

            <form onSubmit={submit} className="space-y-6">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                        Bill Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <InputLabel htmlFor="invoice_number" value="Invoice No." />
                            <TextInput
                                id="invoice_number"
                                type="text"
                                className="mt-1 block w-full"
                                value={data.invoice_number}
                                onChange={e => setData('invoice_number', e.target.value)}
                            />
                            <InputError message={errors.invoice_number} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="invoice_date" value="Date" />
                            <TextInput
                                id="invoice_date"
                                type="date"
                                className="mt-1 block w-full"
                                value={data.invoice_date}
                                onChange={e => setData('invoice_date', e.target.value)}
                            />
                            <InputError message={errors.invoice_date} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="supplier_id" value="Supplier" />
                            <select
                                id="supplier_id"
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm"
                                value={data.supplier_id}
                                onChange={e => setData('supplier_id', e.target.value)}
                            >
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                            <InputError message={errors.supplier_id} className="mt-2" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm shadow-xl">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                        Add Item
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-end">
                        <div className="col-span-2">
                            <InputLabel value="Item / Fabric" />
                            <select
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm text-sm"
                                value={currentItem.item_id}
                                onChange={e => setCurrentItem({...currentItem, item_id: e.target.value})}
                            >
                                <option value="">Select Item</option>
                                {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <InputLabel value="Qty (Mtrs)" />
                            <TextInput
                                type="number"
                                className="mt-1 block w-full text-sm"
                                value={currentItem.quantity || ''}
                                onChange={e => setCurrentItem({...currentItem, quantity: e.target.value})}
                            />
                        </div>
                        <div>
                            <InputLabel value="Rate" />
                            <TextInput
                                type="number"
                                className="mt-1 block w-full text-sm"
                                value={currentItem.rate || ''}
                                onChange={e => setCurrentItem({...currentItem, rate: e.target.value})}
                            />
                        </div>
                        <div>
                            <InputLabel value="GST Type" />
                            <select
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 focus:border-indigo-600 focus:ring-indigo-600 shadow-sm text-sm"
                                value={currentItem.gstty || 'CGST/SGST'}
                                onChange={e => setCurrentItem({...currentItem, gstty: e.target.value})}
                            >
                                <option value="CGST/SGST">CGST/SGST</option>
                                <option value="IGST">IGST</option>
                            </select>
                        </div>
                        <div>
                            <InputLabel value="GST %" />
                            <TextInput
                                type="number"
                                className="mt-1 block w-full text-sm"
                                value={currentItem.gst_per || ''}
                                onChange={e => setCurrentItem({...currentItem, gst_per: e.target.value})}
                            />
                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={addItem}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-transparent shadow-sm"
                            >
                                Add Item
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-700 text-gray-400">
                                    <th className="py-3 px-4 text-sm font-medium">Item</th>
                                    <th className="py-3 px-4 text-sm font-medium">Qty</th>
                                    <th className="py-3 px-4 text-sm font-medium">Rate</th>
                                    <th className="py-3 px-4 text-sm font-medium">Tax Amt</th>
                                    <th className="py-3 px-4 text-sm font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {data.items.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="py-8 text-center text-gray-500 text-sm">
                                            No items added yet
                                        </td>
                                    </tr>
                                ) : (
                                    data.items.map((it, idx) => (
                                        <tr key={idx} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="py-3 px-4 text-sm text-gray-300">{items.find(i=>i.id == it.item_id)?.name}</td>
                                            <td className="py-3 px-4 text-sm text-gray-300">{it.quantity}</td>
                                            <td className="py-3 px-4 text-sm text-gray-300">{it.rate}</td>
                                            <td className="py-3 px-4 text-sm text-gray-300">{(it.cgst_amount + it.sgst_amount + it.igst_amount).toFixed(2)}</td>
                                            <td className="py-3 px-4 text-sm text-gray-300 text-right">{it.amount.toFixed(2)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-gray-800/80 border border-gray-700 rounded-xl p-6 shadow-xl flex justify-end">
                    <div className="w-full md:w-1/3 space-y-3">
                        <div className="flex justify-between text-gray-400 text-sm">
                            <span>Gross Amount:</span>
                            <span className="text-gray-200">₹ {data.gross_amount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-400 text-sm">
                            <span>Total Tax:</span>
                            <span className="text-gray-200">₹ {data.tax_amount.toFixed(2)}</span>
                        </div>
                        <div className="pt-3 border-t border-gray-700 flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-300">Net Amount:</span>
                            <span className="text-2xl font-bold text-indigo-400">₹ {data.net_amount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link
                        href={route('purchases.index')}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
                    >
                        Cancel
                    </Link>
                    <PrimaryButton disabled={processing}>
                        Save Bill
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
