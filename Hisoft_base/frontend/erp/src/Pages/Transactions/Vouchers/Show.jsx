import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

const colorMap = {
    emerald: 'text-emerald-400', red: 'text-red-400', sky: 'text-sky-400',
    orange: 'text-orange-400',   violet: 'text-violet-400', indigo: 'text-indigo-400',
};
const gradientMap = {
    emerald:'from-emerald-600 to-teal-600', red:'from-red-700 to-rose-600',
    sky:'from-sky-600 to-cyan-600',          orange:'from-orange-600 to-amber-600',
    violet:'from-violet-600 to-purple-600',  indigo:'from-indigo-600 to-blue-600',
};

export default function Show({ voucher, typeMeta }) {
    const amtColor = colorMap[typeMeta.color] || 'text-indigo-400';
    const gradClass = gradientMap[typeMeta.color] || gradientMap.indigo;
    const isBank = ['bank_deposit','bank_withdrawal','bank_normal'].includes(voucher.voucher_type);
    const isBill = ['cash_receipt','cash_payment','bank_deposit','bank_withdrawal'].includes(voucher.voucher_type);

    const Row = ({ label, value, highlight }) => (
        <div className="flex justify-between items-center py-2 border-b border-gray-800/50 last:border-0">
            <span className="text-sm text-gray-500">{label}</span>
            <span className={`text-sm font-medium ${highlight ? amtColor : 'text-gray-300'}`}>{value}</span>
        </div>
    );

    return (
        <AuthenticatedLayout title={`${typeMeta.label} — ${typeMeta.prefix}-${voucher.voucher_number || voucher.id}`}
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradClass} flex items-center justify-center font-bold text-white text-sm`}>
                            {typeMeta.prefix}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {typeMeta.label} — #{typeMeta.prefix}-{voucher.voucher_number || voucher.id}
                            </h2>
                            <p className="text-sm text-gray-500 mt-0.5">
                                {new Date(voucher.voucher_date).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}
                            </p>
                        </div>
                    </div>
                    <Link href={route('transactions.vouchers.index', { type: voucher.voucher_type })}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors">
                        ← Back
                    </Link>
                </div>
            }>
            <Head title={`${typeMeta.label} #${voucher.voucher_number}`} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Account Info */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
                    <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Account</h3>
                    <p className="text-lg font-semibold text-white">{voucher.account_name}</p>
                    {voucher.agent_name && <p className="text-sm text-gray-400 mt-1">Agent: {voucher.agent_name}</p>}
                    {isBill && voucher.against_bill_no && (
                        <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                            <p className="text-xs text-amber-400 font-medium">Against Bill: {voucher.against_bill_no}</p>
                            {parseFloat(voucher.bill_amount) > 0 && (
                                <p className="text-xs text-gray-500">Bill Amt: ₹{parseFloat(voucher.bill_amount).toFixed(2)}</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Bank / Narration */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
                    {isBank ? (
                        <>
                            <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Bank Details</h3>
                            <Row label="Bank" value={voucher.bank_name || '—'} />
                            <Row label="Cheque No." value={voucher.cheque_number || '—'} />
                            <Row label="Cheque Date" value={voucher.cheque_date ? new Date(voucher.cheque_date).toLocaleDateString('en-IN') : '—'} />
                        </>
                    ) : (
                        <>
                            <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Narration</h3>
                            <p className="text-sm text-gray-400">{voucher.narration || '—'}</p>
                        </>
                    )}
                    {isBank && voucher.narration && (
                        <div className="mt-3">
                            <p className="text-xs text-gray-500 font-medium uppercase">Narration</p>
                            <p className="text-sm text-gray-400 mt-1">{voucher.narration}</p>
                        </div>
                    )}
                </div>

                {/* Amount Summary */}
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
                    <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Amount Details</h3>
                    <Row label="Gross Amount" value={`₹${parseFloat(voucher.amount).toLocaleString('en-IN',{minimumFractionDigits:2})}`} />
                    {parseFloat(voucher.discount_amount) > 0 && (
                        <Row label={`Discount (${voucher.discount_percent}%)`} value={`−₹${parseFloat(voucher.discount_amount).toFixed(2)}`} />
                    )}
                    {parseFloat(voucher.goods_return_amount) > 0 && (
                        <Row label="Goods Return" value={`−₹${parseFloat(voucher.goods_return_amount).toFixed(2)}`} />
                    )}
                    {parseFloat(voucher.commission_amount) > 0 && (
                        <Row label={`Commission (${voucher.commission_percent}%)`} value={`−₹${parseFloat(voucher.commission_amount).toFixed(2)}`} />
                    )}
                    {parseFloat(voucher.other_deduction) > 0 && (
                        <Row label="Other Deduction" value={`−₹${parseFloat(voucher.other_deduction).toFixed(2)}`} />
                    )}
                    <div className="flex justify-between items-center pt-3 mt-1">
                        <span className="text-base font-bold text-white">Net Amount</span>
                        <span className={`text-xl font-bold ${amtColor}`}>
                            ₹{parseFloat(voucher.net_amount).toLocaleString('en-IN',{minimumFractionDigits:2})}
                        </span>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
