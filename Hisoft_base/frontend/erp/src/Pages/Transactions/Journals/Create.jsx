import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Create({ nextNumber, accounts }) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, processing, errors } = useForm({
        voucher_date: today,
        voucher_number: nextNumber,
        entries: [
            { account_id: '', account_name: '', dc_type: 'DR', amount: '', narration: '' },
            { account_id: '', account_name: '', dc_type: 'CR', amount: '', narration: '' },
        ],
    });

    const [totals, setTotals] = useState({ debit: 0, credit: 0, diff: 0 });
    const [searchQuery, setSearchQuery] = useState({});
    const [activeDrop, setActiveDrop] = useState(null); // row index with open dropdown

    useEffect(() => {
        let dr = 0;
        let cr = 0;
        data.entries.forEach(e => {
            const amt = parseFloat(e.amount) || 0;
            if (e.dc_type === 'DR') {
                dr += amt;
            } else {
                cr += amt;
            }
        });
        setTotals({
            debit: dr,
            credit: cr,
            diff: Math.abs(dr - cr),
        });
    }, [data.entries]);

    const handleEntryChange = (index, field, value) => {
        const newEntries = [...data.entries];
        newEntries[index][field] = value;
        setData('entries', newEntries);
    };

    const addRow = () => {
        setData('entries', [
            ...data.entries,
            { account_id: '', account_name: '', dc_type: 'DR', amount: '', narration: '' }
        ]);
    };

    const removeRow = (index) => {
        if (data.entries.length <= 2) {
            alert('A journal voucher must have at least 2 entries.');
            return;
        }
        const newEntries = data.entries.filter((_, i) => i !== index);
        setData('entries', newEntries);
    };

    const selectAccount = (index, account) => {
        const newEntries = [...data.entries];
        newEntries[index].account_id = account.id;
        newEntries[index].account_name = account.name;
        setData('entries', newEntries);
        
        // Update search query state
        setSearchQuery(prev => ({ ...prev, [index]: account.name }));
        setActiveDrop(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (totals.diff > 0.001) {
            alert('Cannot save: Debits and Credits must balance.');
            return;
        }
        post('/transactions/journals');
    };

    return (
        <AuthenticatedLayout title="New Journal Voucher"
            header={
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-md">
                        JV
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">New Journal Voucher</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Create new double-entry adjustment voucher</p>
                    </div>
                </div>
            }>
            <Head title="New Journal Voucher" />

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header Info */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">Voucher Header</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <InputLabel value="Voucher No." />
                            <TextInput type="number" value={data.voucher_number} className="mt-1 block w-full"
                                onChange={e => setData('voucher_number', e.target.value)} required />
                            <InputError message={errors.voucher_number} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel value="Dated" />
                            <TextInput type="date" value={data.voucher_date} className="mt-1 block w-full"
                                onChange={e => setData('voucher_date', e.target.value)} required />
                            <InputError message={errors.voucher_date} className="mt-1" />
                        </div>
                    </div>
                </div>

                {/* Ledger Entries Grid */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 shadow-xl">
                    <div className="flex items-center justify-between border-b border-gray-700 pb-3 mb-4">
                        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Ledger Entries</h3>
                        <button type="button" onClick={addRow}
                            className="px-3 py-1 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white rounded-lg text-xs font-semibold transition-all">
                            + Add Entry Line
                        </button>
                    </div>

                    {errors.entries && (
                        <div className="mb-4 text-sm text-red-500 font-medium bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                            {errors.entries}
                        </div>
                    )}

                    <div className="space-y-3">
                        {data.entries.map((entry, index) => {
                            const currentSearch = searchQuery[index] !== undefined ? searchQuery[index] : entry.account_name;
                            const filteredAccounts = accounts.filter(a =>
                                a.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                                (a.account_number && a.account_number.toLowerCase().includes(currentSearch.toLowerCase()))
                            ).slice(0, 10);

                            return (
                                <div key={index} className="flex flex-col md:flex-row md:items-center gap-3 p-3 bg-gray-900/40 border border-gray-800 rounded-xl relative">
                                    {/* Account Selection */}
                                    <div className="flex-1 relative">
                                        <InputLabel value="Account Name" className="md:hidden" />
                                        <input type="text" value={currentSearch}
                                            onChange={e => {
                                                setSearchQuery(prev => ({ ...prev, [index]: e.target.value }));
                                                setActiveDrop(index);
                                                // reset account_id if changing search string
                                                if (entry.account_id) {
                                                    const updated = [...data.entries];
                                                    updated[index].account_id = '';
                                                    updated[index].account_name = '';
                                                    setData('entries', updated);
                                                }
                                            }}
                                            onFocus={() => setActiveDrop(index)}
                                            placeholder="Type to search account..."
                                            className="mt-1 block w-full rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 placeholder-gray-600" />
                                        
                                        {activeDrop === index && filteredAccounts.length > 0 && (
                                            <div className="absolute z-50 w-full mt-1 bg-gray-950 border border-gray-700 rounded-lg shadow-2xl max-h-52 overflow-y-auto">
                                                {filteredAccounts.map(acc => (
                                                    <button key={acc.id} type="button" onClick={() => selectAccount(index, acc)}
                                                        className="w-full text-left px-3 py-2 hover:bg-indigo-600/20 text-sm text-gray-300 border-b border-gray-800 last:border-0 transition-colors">
                                                        <div className="font-semibold text-xs text-indigo-400">{acc.account_number}</div>
                                                        <div className="font-medium text-sm">{acc.name}</div>
                                                        <div className="text-xs text-gray-500">{acc.head_name} {acc.city ? `• ${acc.city}` : ''}</div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        {errors[`entries.${index}.account_id`] && (
                                            <div className="text-red-500 text-xs mt-1">{errors[`entries.${index}.account_id`]}</div>
                                        )}
                                    </div>

                                    {/* Debit/Credit */}
                                    <div className="w-full md:w-28">
                                        <InputLabel value="Dr / Cr" className="md:hidden" />
                                        <select value={entry.dc_type}
                                            onChange={e => handleEntryChange(index, 'dc_type', e.target.value)}
                                            className="mt-1 block w-full rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600">
                                            <option value="DR">Debit (DR)</option>
                                            <option value="CR">Credit (CR)</option>
                                        </select>
                                    </div>

                                    {/* Amount */}
                                    <div className="w-full md:w-40">
                                        <InputLabel value="Amount" className="md:hidden" />
                                        <div className="relative mt-1">
                                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 text-sm">₹</span>
                                            <input type="number" step="0.01" min="0.01" value={entry.amount}
                                                onChange={e => handleEntryChange(index, 'amount', e.target.value)}
                                                placeholder="0.00"
                                                className="block w-full pl-7 rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 text-right" required />
                                        </div>
                                        {errors[`entries.${index}.amount`] && (
                                            <div className="text-red-500 text-xs mt-1">{errors[`entries.${index}.amount`]}</div>
                                        )}
                                    </div>

                                    {/* Narration */}
                                    <div className="flex-1">
                                        <InputLabel value="Narration" className="md:hidden" />
                                        <input type="text" value={entry.narration}
                                            onChange={e => handleEntryChange(index, 'narration', e.target.value)}
                                            placeholder="Line item narration..."
                                            className="mt-1 block w-full rounded-lg border-gray-700 bg-gray-900 text-gray-300 text-sm focus:border-indigo-600 focus:ring-indigo-600 placeholder-gray-600" />
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center justify-end mt-2 md:mt-1">
                                        <button type="button" onClick={() => removeRow(index)}
                                            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Remove line">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Balances Summary panel */}
                <div className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="flex flex-wrap items-center gap-6">
                        <div>
                            <span className="text-xs text-gray-500 font-semibold block uppercase">Total Debits</span>
                            <span className="text-xl font-bold text-emerald-400">₹{totals.debit.toFixed(2)}</span>
                        </div>
                        <div className="h-8 w-px bg-gray-700 hidden md:block"></div>
                        <div>
                            <span className="text-xs text-gray-500 font-semibold block uppercase">Total Credits</span>
                            <span className="text-xl font-bold text-rose-400">₹{totals.credit.toFixed(2)}</span>
                        </div>
                        {totals.diff > 0.001 && (
                            <>
                                <div className="h-8 w-px bg-gray-700 hidden md:block"></div>
                                <div>
                                    <span className="text-xs text-gray-500 font-semibold block uppercase">Difference</span>
                                    <span className="text-xl font-bold text-amber-500">₹{totals.diff.toFixed(2)}</span>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="flex gap-3">
                        <Link href="/transactions/journals"
                            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium rounded-lg transition-colors">
                            Cancel
                        </Link>
                        <button type="submit" disabled={processing || totals.diff > 0.001}
                            className={`px-4 py-2 text-white text-sm font-semibold rounded-lg shadow-lg transition-all duration-200 ${
                                totals.diff > 0.001
                                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed border border-gray-600/30'
                                    : 'bg-indigo-600 hover:bg-indigo-500'
                            }`}>
                            {processing ? 'Saving...' : 'Save Journal'}
                        </button>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
