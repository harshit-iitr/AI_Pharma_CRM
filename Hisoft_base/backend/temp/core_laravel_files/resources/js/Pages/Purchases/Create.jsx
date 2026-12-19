import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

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
        cgst_percent: 0,
        sgst_percent: 0,
        igst_percent: 0,
    });

    const addItem = () => {
        if (!currentItem.item_id || !currentItem.quantity || !currentItem.rate) return;

        const qty = parseFloat(currentItem.quantity);
        const rate = parseFloat(currentItem.rate);
        const amount = qty * rate;
        
        const cgst = (amount * parseFloat(currentItem.cgst_percent || 0)) / 100;
        const sgst = (amount * parseFloat(currentItem.sgst_percent || 0)) / 100;
        const igst = (amount * parseFloat(currentItem.igst_percent || 0)) / 100;

        const netItemAmount = amount + cgst + sgst + igst;

        const newItems = [...data.items, {
            ...currentItem,
            cgst_amount: cgst,
            sgst_amount: sgst,
            igst_amount: igst,
            amount: netItemAmount
        }];

        calculateTotals(newItems);
        setCurrentItem({ item_id: '', quantity: 0, rate: 0, cgst_percent: 0, sgst_percent: 0, igst_percent: 0 });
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
        <AuthenticatedLayout>
            <Head title="Create Purchase Bill" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-6">New Purchase Bill (Fabric)</h2>
                        <form onSubmit={submit}>
                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <div>
                                    <label className="block text-sm font-medium">Invoice No.</label>
                                    <input type="text" className="mt-1 block w-full rounded-md border-gray-300"
                                        value={data.invoice_number} onChange={e => setData('invoice_number', e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium">Date</label>
                                    <input type="date" className="mt-1 block w-full rounded-md border-gray-300"
                                        value={data.invoice_date} onChange={e => setData('invoice_date', e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium">Supplier</label>
                                    <select className="mt-1 block w-full rounded-md border-gray-300"
                                        value={data.supplier_id} onChange={e => setData('supplier_id', e.target.value)}>
                                        <option value="">Select Supplier</option>
                                        {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded mb-6">
                                <h3 className="font-semibold mb-4">Add Item</h3>
                                <div className="grid grid-cols-7 gap-2">
                                    <div className="col-span-2">
                                        <select className="w-full text-sm rounded-md border-gray-300"
                                            value={currentItem.item_id} onChange={e => setCurrentItem({...currentItem, item_id: e.target.value})}>
                                            <option value="">Item / Fabric</option>
                                            {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                                        </select>
                                    </div>
                                    <div><input type="number" placeholder="Qty (Mtrs)" className="w-full text-sm rounded-md border-gray-300" value={currentItem.quantity || ''} onChange={e => setCurrentItem({...currentItem, quantity: e.target.value})} /></div>
                                    <div><input type="number" placeholder="Rate" className="w-full text-sm rounded-md border-gray-300" value={currentItem.rate || ''} onChange={e => setCurrentItem({...currentItem, rate: e.target.value})} /></div>
                                    <div><input type="number" placeholder="CGST %" className="w-full text-sm rounded-md border-gray-300" value={currentItem.cgst_percent || ''} onChange={e => setCurrentItem({...currentItem, cgst_percent: e.target.value})} /></div>
                                    <div><input type="number" placeholder="SGST %" className="w-full text-sm rounded-md border-gray-300" value={currentItem.sgst_percent || ''} onChange={e => setCurrentItem({...currentItem, sgst_percent: e.target.value})} /></div>
                                    <div>
                                        <button type="button" onClick={addItem} className="bg-green-500 text-white px-4 py-2 rounded text-sm w-full">Add</button>
                                    </div>
                                </div>
                            </div>

                            <table className="w-full mb-6">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="p-2 text-left text-sm">Item</th>
                                        <th className="p-2 text-left text-sm">Qty</th>
                                        <th className="p-2 text-left text-sm">Rate</th>
                                        <th className="p-2 text-left text-sm">Tax Amt</th>
                                        <th className="p-2 text-left text-sm">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.items.map((it, idx) => (
                                        <tr key={idx} className="border-b">
                                            <td className="p-2 text-sm">{items.find(i=>i.id == it.item_id)?.name}</td>
                                            <td className="p-2 text-sm">{it.quantity}</td>
                                            <td className="p-2 text-sm">{it.rate}</td>
                                            <td className="p-2 text-sm">{it.cgst_amount + it.sgst_amount + it.igst_amount}</td>
                                            <td className="p-2 text-sm">{it.amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="text-right">
                                <p className="mb-2"><strong>Gross Amount: </strong> ₹ {data.gross_amount}</p>
                                <p className="mb-2"><strong>Total Tax: </strong> ₹ {data.tax_amount}</p>
                                <p className="mb-2 text-xl"><strong>Net Amount: </strong> ₹ {data.net_amount}</p>
                            </div>

                            <div className="mt-6">
                                <button type="submit" disabled={processing} className="bg-blue-600 text-white px-6 py-2 rounded font-semibold">Save Bill</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
