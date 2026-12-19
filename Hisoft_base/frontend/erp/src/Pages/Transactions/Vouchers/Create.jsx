import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

const colorMap = {
    emerald:'from-emerald-600 to-teal-600',  red:'from-red-700 to-rose-600',
    sky:'from-sky-600 to-cyan-600',           orange:'from-orange-600 to-amber-600',
    violet:'from-violet-600 to-purple-600',   indigo:'from-indigo-600 to-blue-600',
};

export default function Create({ type, typeMeta, allTypes, nextNumber, accounts }) {
    const today = new Date().toISOString().split('T')[0];
    const isBank = ['bank_deposit','bank_withdrawal','bank_normal'].includes(type);
    const isBill = ['cash_receipt','cash_payment','bank_deposit','bank_withdrawal'].includes(type);
    const isReceipt = ['cash_receipt','bank_deposit','cash_normal'].includes(type);

    const { data, setData, post, processing, errors } = useForm({
        voucher_type: type,
        voucher_number: nextNumber,
        voucher_date: today,
        account_id: '',
        amount: '',
        discount_percent: 0,
        discount_amount: 0,
        goods_return_amount: 0,
        commission_percent: 0,
        commission_amount: 0,
        other_deduction: 0,
        net_amount: '',
        against_bill_no: '',
        bill_amount: '',
        bank_name: '',
        cheque_number: '',
        cheque_date: '',
        agent_name: '',
        narration: '',
    });

    const [accountSearch, setAccountSearch] = useState('');
    const [showDrop, setShowDrop] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);

    const filteredAccounts = accounts.filter(a =>
        a.name.toLowerCase().includes(accountSearch.toLowerCase()) ||
        (a.account_number && a.account_number.toLowerCase().includes(accountSearch.toLowerCase()))
    ).slice(0, 12);

    const selectAccount = (acc) => {
        setSelectedAccount(acc);
        setData('account_id', acc.id);
        setAccountSearch(acc.name);
        setShowDrop(false);
    };

    const recalcNet = (updates = {}) => {
        const merged = { ...data, ...updates };
        const amount = parseFloat(merged.amount) || 0;
        const disc = parseFloat(merged.discount_amount) || 0;
        const grAmt = parseFloat(merged.goods_return_amount) || 0;
        const comm = parseFloat(merged.commission_amount) || 0;
        const other = parseFloat(merged.other_deduction) || 0;
        const net = isReceipt
            ? amount - disc - grAmt - comm - other
            : amount + disc + grAmt + comm + other;
        return { ...merged, net_amount: Math.max(0, net).toFixed(2) };
    };

    const handleAmountChange = (field, value) => {
        const updates = { [field]: value };
        if (field === 'discount_percent') {
            updates.discount_amount = ((parseFloat(data.amount)||0) * (parseFloat(value)||0) / 100).toFixed(2);
        }
        if (field === 'commission_percent') {
            updates.commission_amount = ((parseFloat(data.amount)||0) * (parseFloat(value)||0) / 100).toFixed(2);
        }
        setData(recalcNet(updates));
    };

    const gradientClass = colorMap[typeMeta.color] || colorMap.indigo;

    return (
        <AuthenticatedLayout title={`New ${typeMeta.label}`}
            header={
                <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientClass} flex items-center justify-center font-bold text-white text-sm`}>
                        {typeMeta.prefix}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">{typeMeta.label}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Create new voucher entry</p>
                    </div>
                </div>
            }>
            <Head title={`New ${typeMeta.label}`} />

            {/* Type switcher */}
            <div className="flex flex-wrap gap-2 mb-5">
                {Object.entries(allTypes).map(([t, meta]) => (
                    <Link key={t} href={route('transactions.vouchers.create', { type: t })}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                            t === type
                                ? `bg-gradient-to-r ${colorMap[meta.color]} text-white border-transparent shadow-md`
                                : 'text-gray-500 border-gray-700 hover:border-gray-500 hover:text-gray-300'
                        }`}>
                        {meta.label}
                    </Link>
                ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); post(route('transactions.vouchers.store')); }} className="space-y-5">
                {/* Header Row: Voucher info */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* Voucher meta */}
                        <div className="space-y-3">
                            <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Voucher Details</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel value="Voucher No." />
                                    <TextInput type="number" value={data.voucher_number} className="mt-1 block w-full"
                                        onChange={e => setData('voucher_number', e.target.value)} />
                                    <InputError message={errors.voucher_number} className="mt-1" />
                                </div>
                                <div>
                                    <InputLabel value="Dated" />
                                    <TextInput type="date" value={data.voucher_date} className="mt-1 block w-full"
                                        onChange={e => setData('voucher_date', e.target.value)} required />
                                    <InputError message={errors.voucher_date} className="mt-1" />
                                </div>
                            </div>
                            {isBill && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel value="Against Bill No." />
                                        <TextInput type="text" value={data.against_bill_no} className="mt-1 block w-full"
                                            onChange={e => setData('against_bill_no', e.target.value)} />
                                    </div>
                                    <div>
                                        <InputLabel value="Bill Amount" />
                                        <TextInput type="number" step="0.01" value={data.bill_amount} className="mt-1 block w-full"
                                            onChange={e => setData('bill_amount', e.target.value)} />
                                    </div>
                                </div>
                            )}
                            <div>
                                <InputLabel value="Agent Name" />
                                <TextInput type="text" value={data.agent_name} className="mt-1 block w-full"
                                    onChange={e => setData('agent_name', e.target.value)} />
                            </div>
                        </div>

                        {/* Account */}
                        <div className="space-y-3">
                            <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">
                                {isReceipt ? 'Received From' : 'Paid To'}
                            </h3>
                            <div className="relative">
                                <InputLabel value="Name of Account" />
                                <TextInput type="text" value={accountSearch} className="mt-1 block w-full"
                                    onChange={e => { setAccountSearch(e.target.value); setShowDrop(true); }}
                                    onFocus={() => setShowDrop(true)} autoComplete="off"
                                    placeholder="Type to search account..." />
                                {showDrop && filteredAccounts.length > 0 && (
                                    <div className="absolute z-50 w-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-52 overflow-y-auto">
                                        {filteredAccounts.map(acc => (
                                            <button key={acc.id} type="button" onClick={() => selectAccount(acc)}
                                                className="w-full text-left px-3 py-2 hover:bg-indigo-600/20 text-sm text-gray-300 border-b border-gray-800 last:border-0">
                                                <div className="font-medium">{acc.name}</div>
                                                <div className="text-xs text-gray-500">{acc.head_name}{acc.city ? ` • ${acc.city}` : ''}</div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <InputError message={errors.account_id} className="mt-1" />
                            </div>
                            {selectedAccount && (
                                <div className="text-xs text-gray-500 bg-gray-900/50 rounded-lg p-2 border border-gray-800">
                                    <p className="text-gray-400 font-medium">{selectedAccount.name}</p>
                                    <p>{selectedAccount.head_name}</p>
                                    {selectedAccount.city && <p>{selectedAccount.city}</p>}
                                    {selectedAccount.opening_balance > 0 && (
                                        <p className="mt-1 text-amber-500">Opening Balance: ₹{parseFloat(selectedAccount.opening_balance).toFixed(2)} {selectedAccount.opening_balance_type}</p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Bank details (if bank type) */}
                        {isBank ? (
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Bank Details</h3>
                                <div>
                                    <InputLabel value="Bank Name" />
                                    <TextInput type="text" value={data.bank_name} className="mt-1 block w-full"
                                        onChange={e => setData('bank_name', e.target.value)} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel value="Cheque No." />
                                        <TextInput type="text" value={data.cheque_number} className="mt-1 block w-full"
                                            onChange={e => setData('cheque_number', e.target.value)} />
                                    </div>
                                    <div>
                                        <InputLabel value="Cheque Date" />
                                        <TextInput type="date" value={data.cheque_date} className="mt-1 block w-full"
                                            onChange={e => setData('cheque_date', e.target.value)} />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2">Narration</h3>
                                <textarea value={data.narration} onChange={e => setData('narration', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600"
                                    rows={5} placeholder="Description / narration..." />
                            </div>
                        )}
                    </div>
                </div>

                {/* Amount Section */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                        {isReceipt ? 'Receipt Amounts' : 'Payment Amounts'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left: inputs */}
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <InputLabel value={isReceipt ? 'Receipt Amount' : 'Payment Amount'} />
                                    <TextInput type="number" step="0.01" value={data.amount} required
                                        className="mt-1 block w-full text-lg font-semibold"
                                        onChange={e => handleAmountChange('amount', e.target.value)} />
                                    <InputError message={errors.amount} className="mt-1" />
                                </div>
                                {isBill && (
                                    <>
                                        <div>
                                            <InputLabel value="Less Disc. %" />
                                            <TextInput type="number" step="0.01" value={data.discount_percent}
                                                className="mt-1 block w-full"
                                                onChange={e => handleAmountChange('discount_percent', e.target.value)} />
                                        </div>
                                        <div>
                                            <InputLabel value="Disc. Amount" />
                                            <TextInput type="number" step="0.01" value={data.discount_amount}
                                                className="mt-1 block w-full"
                                                onChange={e => handleAmountChange('discount_amount', e.target.value)} />
                                        </div>
                                        <div>
                                            <InputLabel value="Goods Return Amt" />
                                            <TextInput type="number" step="0.01" value={data.goods_return_amount}
                                                className="mt-1 block w-full"
                                                onChange={e => handleAmountChange('goods_return_amount', e.target.value)} />
                                        </div>
                                        <div>
                                            <InputLabel value="Less Comm. %" />
                                            <TextInput type="number" step="0.01" value={data.commission_percent}
                                                className="mt-1 block w-full"
                                                onChange={e => handleAmountChange('commission_percent', e.target.value)} />
                                        </div>
                                        <div>
                                            <InputLabel value="Comm. Amount" />
                                            <TextInput type="number" step="0.01" value={data.commission_amount}
                                                className="mt-1 block w-full"
                                                onChange={e => handleAmountChange('commission_amount', e.target.value)} />
                                        </div>
                                    </>
                                )}
                                <div>
                                    <InputLabel value="Other Deduction" />
                                    <TextInput type="number" step="0.01" value={data.other_deduction}
                                        className="mt-1 block w-full"
                                        onChange={e => handleAmountChange('other_deduction', e.target.value)} />
                                </div>
                            </div>
                        </div>

                        {/* Right: summary */}
                        <div className="bg-gray-900/50 rounded-xl border border-gray-700/30 p-5 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">{isReceipt ? 'Receipt Amount' : 'Payment Amount'}</span>
                                <span className="text-gray-300">₹{parseFloat(data.amount||0).toFixed(2)}</span>
                            </div>
                            {parseFloat(data.discount_amount) > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Less Discount</span>
                                    <span className="text-red-400">−₹{parseFloat(data.discount_amount).toFixed(2)}</span>
                                </div>
                            )}
                            {parseFloat(data.goods_return_amount) > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Goods Return</span>
                                    <span className="text-red-400">−₹{parseFloat(data.goods_return_amount).toFixed(2)}</span>
                                </div>
                            )}
                            {parseFloat(data.commission_amount) > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Commission</span>
                                    <span className="text-red-400">−₹{parseFloat(data.commission_amount).toFixed(2)}</span>
                                </div>
                            )}
                            <div className="border-t border-gray-700 pt-3 mt-3">
                                <div>
                                    <InputLabel value="Net Amount" />
                                    <TextInput type="number" step="0.01" value={data.net_amount} required
                                        className="mt-1 block w-full text-xl font-bold text-emerald-400"
                                        onChange={e => setData('net_amount', e.target.value)} />
                                    <InputError message={errors.net_amount} className="mt-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {isBank && data.narration !== undefined && (
                        <div className="mt-4">
                            <InputLabel value="Narration" />
                            <textarea value={data.narration} onChange={e => setData('narration', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600"
                                rows={2} placeholder="Description / narration..." />
                        </div>
                    )}
                </div>

                {/* Submit */}
                <div className="flex items-center justify-end gap-4 bg-gray-900/50 p-4 border border-gray-800 rounded-xl">
                    <Link href={route('transactions.vouchers.index', { type })}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors">
                        Cancel
                    </Link>
                    <PrimaryButton disabled={processing}>Save Voucher</PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
