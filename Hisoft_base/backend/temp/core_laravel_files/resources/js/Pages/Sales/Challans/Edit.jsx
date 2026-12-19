import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Edit({ challan, accounts }) {
    const { data, setData, put, processing, errors } = useForm({
        invoice_number: challan.invoice_number,
        invoice_date: challan.invoice_date?.split('T')[0] || challan.invoice_date,
        challan_number: challan.challan_number || '',
        customer_id: challan.customer_id || '',
        customer_name: challan.customer_name || '',
        customer_address: challan.customer_address || '',
        customer_phone: challan.customer_phone || '',
        transporter_name: challan.transporter_name || '',
        lr_number: challan.lr_number || '',
        agent_name: challan.agent_name || '',
        sale_type: challan.sale_type || 'CR',
        discount_percent: challan.discount_percent || 0,
        discount_amount: challan.discount_amount || 0,
        tax_percent: challan.tax_percent || 0,
        tax_amount: challan.tax_amount || 0,
        freight_charges: challan.freight_charges || 0,
        packing_charges: challan.packing_charges || 0,
        remark: challan.remark || '',
        items: challan.items?.map(item => ({
            product_code: item.product_code || '',
            product_name: item.product_name || '',
            item_category: item.item_category || '',
            size: item.size || '',
            color: item.color || '',
            quantity: item.quantity,
            mrp: item.mrp || 0,
            rate: item.rate,
            amount: item.amount,
            sz1: item.sz1 || 0, sz2: item.sz2 || 0, sz3: item.sz3 || 0,
            sz4: item.sz4 || 0, sz5: item.sz5 || 0, sz6: item.sz6 || 0,
        })) || [],
    });

    const [currentItem, setCurrentItem] = useState({
        product_code: '', product_name: '', item_category: '',
        size: '', color: '', quantity: 1, mrp: 0, rate: 0, amount: 0,
        sz1: 0, sz2: 0, sz3: 0, sz4: 0, sz5: 0, sz6: 0,
    });
    const [customerSearch, setCustomerSearch] = useState(challan.customer_name || '');
    const [showDropdown, setShowDropdown] = useState(false);

    const filteredAccounts = accounts.filter(a =>
        a.name.toLowerCase().includes(customerSearch.toLowerCase())
    ).slice(0, 10);

    const selectCustomer = (acc) => {
        setData({ ...data, customer_id: acc.id, customer_name: acc.name,
            customer_address: [acc.address_line_1, acc.city, acc.state].filter(Boolean).join(', '),
            customer_phone: acc.mobile || acc.phone || '' });
        setCustomerSearch(acc.name);
        setShowDropdown(false);
    };

    const updateItem = (field, value) => {
        const u = { ...currentItem, [field]: value };
        if (['quantity','rate'].includes(field)) {
            const q = field==='quantity' ? parseFloat(value)||0 : parseFloat(u.quantity)||0;
            const r = field==='rate' ? parseFloat(value)||0 : parseFloat(u.rate)||0;
            u.amount = (q * r).toFixed(2);
        }
        setCurrentItem(u);
    };

    const addItem = () => {
        if (!currentItem.product_name || currentItem.quantity <= 0) return;
        setData('items', [...data.items, { ...currentItem, amount: parseFloat(currentItem.amount)||0 }]);
        setCurrentItem({ product_code:'', product_name:'', item_category:'', size:'', color:'',
            quantity:1, mrp:0, rate:0, amount:0, sz1:0, sz2:0, sz3:0, sz4:0, sz5:0, sz6:0 });
    };
    const removeItem = (i) => setData('items', data.items.filter((_,idx) => idx !== i));

    const grossAmount = data.items.reduce((s,i) => s + parseFloat(i.amount||0), 0);
    const netAmount = grossAmount - (parseFloat(data.discount_amount)||0) + (parseFloat(data.tax_amount)||0)
        + (parseFloat(data.freight_charges)||0) + (parseFloat(data.packing_charges)||0);

    return (
        <AuthenticatedLayout title={`Edit Bill #${challan.invoice_number}`}
            header={<div>
                <h2 className="text-xl font-bold text-white">Edit Sales Bill #{challan.invoice_number}</h2>
                <p className="text-sm text-gray-500 mt-0.5">Modify delivery challan / sales bill</p>
            </div>}>
            <Head title={`Edit Bill #${challan.invoice_number}`} />
            <form onSubmit={(e) => { e.preventDefault(); put(`/sales/challans/${challan.id}`); }} className="space-y-5">

                {/* Header */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* Invoice Info */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Invoice Details</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel value="Invoice No." />
                                    <TextInput type="number" value={data.invoice_number} className="mt-1 block w-full"
                                        onChange={e => setData('invoice_number', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel value="Invoice Date" />
                                    <TextInput type="date" value={data.invoice_date} className="mt-1 block w-full"
                                        onChange={e => setData('invoice_date', e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <InputLabel value="Sale Type" />
                                <div className="flex gap-4 mt-2">
                                    {[{value:'CR',label:'Credit'},{value:'CS',label:'Cash'},{value:'CH',label:'Challan'}].map(o => (
                                        <label key={o.value} className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="sale_type" value={o.value} checked={data.sale_type===o.value}
                                                onChange={e => setData('sale_type', e.target.value)}
                                                className="text-indigo-600 focus:ring-indigo-600 bg-gray-900 border-gray-600" />
                                            <span className="text-sm text-gray-300">{o.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Customer */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Customer</h3>
                            <div className="relative">
                                <InputLabel value="Customer Name" />
                                <TextInput type="text" value={customerSearch} className="mt-1 block w-full"
                                    onChange={e => { setCustomerSearch(e.target.value); setShowDropdown(true); }}
                                    onFocus={() => setShowDropdown(true)} autoComplete="off" />
                                {showDropdown && customerSearch && filteredAccounts.length > 0 && (
                                    <div className="absolute z-50 w-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-48 overflow-y-auto">
                                        {filteredAccounts.map(acc => (
                                            <button key={acc.id} type="button" onClick={() => selectCustomer(acc)}
                                                className="w-full text-left px-3 py-2 hover:bg-indigo-600/20 text-sm text-gray-300 border-b border-gray-800 last:border-0">
                                                <span className="font-medium">{acc.name}</span>
                                                {acc.city && <span className="text-gray-500 ml-2">({acc.city})</span>}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                <InputLabel value="Address" />
                                <TextInput type="text" value={data.customer_address} className="mt-1 block w-full text-gray-400" readOnly />
                            </div>
                            <div>
                                <InputLabel value="Phone" />
                                <TextInput type="text" value={data.customer_phone} className="mt-1 block w-full text-gray-400" readOnly />
                            </div>
                        </div>

                        {/* Transport */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Transport & Agent</h3>
                            <div>
                                <InputLabel value="Agent Name" />
                                <TextInput type="text" value={data.agent_name} className="mt-1 block w-full"
                                    onChange={e => setData('agent_name', e.target.value)} />
                            </div>
                            <div>
                                <InputLabel value="Transporter" />
                                <TextInput type="text" value={data.transporter_name} className="mt-1 block w-full"
                                    onChange={e => setData('transporter_name', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel value="L/R No." />
                                    <TextInput type="text" value={data.lr_number} className="mt-1 block w-full"
                                        onChange={e => setData('lr_number', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel value="Challan No." />
                                    <TextInput type="text" value={data.challan_number} className="mt-1 block w-full"
                                        onChange={e => setData('challan_number', e.target.value)} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add Item Row */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 shadow-xl">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-3">Add Items</h3>
                    <div className="grid grid-cols-12 gap-2 items-end">
                        <div className="col-span-2"><InputLabel value="Category" className="text-xs" />
                            <TextInput type="text" value={currentItem.item_category} onChange={e=>updateItem('item_category',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-3"><InputLabel value="Item Name" className="text-xs" />
                            <TextInput type="text" value={currentItem.product_name} onChange={e=>updateItem('product_name',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="Size" className="text-xs" />
                            <TextInput type="text" value={currentItem.size} onChange={e=>updateItem('size',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="Color" className="text-xs" />
                            <TextInput type="text" value={currentItem.color} onChange={e=>updateItem('color',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="MRP" className="text-xs" />
                            <TextInput type="number" step="0.01" value={currentItem.mrp} onChange={e=>updateItem('mrp',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="Qty" className="text-xs" />
                            <TextInput type="number" value={currentItem.quantity} onChange={e=>updateItem('quantity',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="Rate" className="text-xs" />
                            <TextInput type="number" step="0.01" value={currentItem.rate} onChange={e=>updateItem('rate',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                        <div className="col-span-1"><InputLabel value="Amount" className="text-xs" />
                            <TextInput type="number" value={currentItem.amount} className="mt-1 block w-full text-sm bg-gray-800/80 text-gray-400" readOnly /></div>
                        <div className="col-span-1">
                            <button type="button" onClick={addItem}
                                className="w-full mt-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg transition-colors">+ Add</button>
                        </div>
                    </div>
                </div>

                {/* Items Table */}
                {data.items.length > 0 && (
                    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden shadow-xl">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase tracking-wider bg-gray-900/80 text-gray-400 border-b border-gray-700/50">
                                <tr>
                                    <th className="px-3 py-2 w-8">#</th>
                                    <th className="px-3 py-2">Category</th><th className="px-3 py-2">Item Name</th>
                                    <th className="px-3 py-2">Size</th><th className="px-3 py-2">Color</th>
                                    <th className="px-3 py-2 text-right">MRP</th><th className="px-3 py-2 text-right">Qty</th>
                                    <th className="px-3 py-2 text-right">Rate</th><th className="px-3 py-2 text-right">Amount</th>
                                    <th className="px-3 py-2 w-8"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/50">
                                {data.items.map((item, i) => (
                                    <tr key={i} className="hover:bg-white/[0.02]">
                                        <td className="px-3 py-2 text-gray-500">{i+1}</td>
                                        <td className="px-3 py-2 text-gray-400">{item.item_category}</td>
                                        <td className="px-3 py-2 text-gray-300">{item.product_name}</td>
                                        <td className="px-3 py-2 text-gray-400">{item.size}</td>
                                        <td className="px-3 py-2 text-gray-400">{item.color}</td>
                                        <td className="px-3 py-2 text-right text-gray-400">{parseFloat(item.mrp).toFixed(2)}</td>
                                        <td className="px-3 py-2 text-right text-gray-300">{item.quantity}</td>
                                        <td className="px-3 py-2 text-right text-gray-300">{parseFloat(item.rate).toFixed(2)}</td>
                                        <td className="px-3 py-2 text-right font-medium text-emerald-400">
                                            ₹{parseFloat(item.amount).toLocaleString('en-IN',{minimumFractionDigits:2})}</td>
                                        <td className="px-3 py-2">
                                            <button type="button" onClick={()=>removeItem(i)} className="text-gray-600 hover:text-red-400 transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <InputError message={errors.items} />

                {/* Footer */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <InputLabel value="Remark" />
                            <textarea value={data.remark} onChange={e=>setData('remark',e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600" rows={3} />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xs font-semibold text-gray-400 uppercase">Charges</h4>
                            <div className="grid grid-cols-2 gap-2">
                                <div><InputLabel value="Packing" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.packing_charges} onChange={e=>setData('packing_charges',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                                <div><InputLabel value="Freight" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.freight_charges} onChange={e=>setData('freight_charges',e.target.value)} className="mt-1 block w-full text-sm" /></div>
                                <div><InputLabel value="Disc. %" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.discount_percent} onChange={e=>{
                                        const p=parseFloat(e.target.value)||0;
                                        setData({...data,discount_percent:p,discount_amount:((grossAmount*p)/100).toFixed(2)});
                                    }} className="mt-1 block w-full text-sm" /></div>
                                <div><InputLabel value="Tax %" className="text-xs" />
                                    <TextInput type="number" step="0.01" value={data.tax_percent} onChange={e=>{
                                        const p=parseFloat(e.target.value)||0;
                                        const txb=grossAmount-(parseFloat(data.discount_amount)||0);
                                        setData({...data,tax_percent:p,tax_amount:((txb*p)/100).toFixed(2)});
                                    }} className="mt-1 block w-full text-sm" /></div>
                            </div>
                        </div>
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/30 space-y-2">
                            <div className="flex justify-between text-sm"><span className="text-gray-400">Gross Amount</span><span className="text-gray-300">₹{grossAmount.toFixed(2)}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-gray-400">Discount</span><span className="text-red-400">−₹{parseFloat(data.discount_amount||0).toFixed(2)}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-gray-400">Tax</span><span className="text-gray-300">+₹{parseFloat(data.tax_amount||0).toFixed(2)}</span></div>
                            <div className="flex justify-between text-base font-bold border-t border-gray-700 pt-2 mt-2">
                                <span className="text-white">Net Amount</span>
                                <span className="text-emerald-400">₹{netAmount.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link href={`/sales/challans/${challan.id}`}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors">Cancel</Link>
                    <PrimaryButton disabled={processing || data.items.length===0}>Update Bill</PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
