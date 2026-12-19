import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import { Head, Link, router } from '@inertiajs/react';

const TYPE_COLORS = {
    cloth: 'from-blue-500 to-cyan-500',
    cutting: 'from-orange-500 to-amber-500',
    rec_cutting: 'from-indigo-500 to-purple-500',
    stitching: 'from-purple-500 to-pink-500',
    rec_stitching: 'from-pink-500 to-rose-500',
    pressing: 'from-cyan-500 to-blue-500',
    rec_pressing: 'from-blue-500 to-indigo-500',
    packing: 'from-violet-500 to-purple-500',
    rec_packing: 'from-purple-500 to-fuchsia-500',
    ready: 'from-emerald-500 to-green-500',
    wastage: 'from-red-500 to-rose-500',
    wastage_sale: 'from-red-400 to-orange-400',
    cloth_roll_gr: 'from-teal-500 to-cyan-500',
    mix_shifting: 'from-indigo-500 to-violet-500',
};

// ── Temporarily hidden tabs ── remove a type from this set to re-enable it
const HIDDEN_TYPES = new Set(['wastage', 'wastage_sale', 'cloth_roll_gr', 'mix_shifting']);

export default function Index({ challans, currentType, search, typeLabels }) {
    const cuttingColumns = [
        {
            key: 'purchase_number',
            label: 'Cutting No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.purchase_number || '—'}</span>,
        },
        {
            key: 'challan_number',
            label: 'Stock No',
            render: (row) => row.challan_number || '—',
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Cutting Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Master Name', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Qty',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(2)}</span>,
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const standardColumns = [
        {
            key: 'id',
            label: '#',
            width: '60px',
            render: (row) => <span className="text-gray-500 font-mono text-xs">{row.id}</span>,
        },
        {
            key: 'challan_date',
            label: 'Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        { key: 'challan_number', label: 'Stock-In No', render: (row) => row.challan_number || '—' },
        { key: 'lot_number', label: 'Challan No', render: (row) => row.lot_number || '—' },
        { key: 'design_number', label: 'Design', render: (row) => row.design_number || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier / Issued To', render: (row) => row.supplier_name || row.customer?.name || row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Qty',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Amount',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'items_count',
            label: 'Items',
            render: (row) => (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-300">
                    {row.items_count || 0}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors"
                >
                    View →
                </Link>
            ),
        },
    ];

    const stitchingColumns = [
        {
            key: 'challan_number',
            label: 'Stitch No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Stitch Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Recv Cut No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Stitching Person', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Job Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const recCuttingColumns = [
        {
            key: 'challan_number',
            label: 'Recv Cut No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Recv Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Cutting No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Master Name', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Cutting Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const recStitchingColumns = [
        {
            key: 'challan_number',
            label: 'Recv Stitch No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Recv Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Stitch No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Stitching Person', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Stitch Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const pressingColumns = [
        {
            key: 'challan_number',
            label: 'Press No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Press Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Recv Stitch No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Press man', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Press Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const recPressingColumns = [
        {
            key: 'challan_number',
            label: 'Recv Press No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Recv Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Press No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Press man', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Pressed Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const packingColumns = [
        {
            key: 'challan_number',
            label: 'Pack No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Pack Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Recv Press No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Packing Person', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Pack Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const recPackingColumns = [
        {
            key: 'challan_number',
            label: 'Recv Pack No',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.challan_number || '—'}</span>,
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_date',
            label: 'Recv Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'purchase_number',
            label: 'Pack No',
            render: (row) => row.purchase_number || '—',
        },
        { key: 'length', label: 'Fit', render: (row) => row.length || '—' },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        { key: 'supplier_name', label: 'Supplier', render: (row) => row.supplier_name || '—' },
        { key: 'issued_to', label: 'Packing Person', render: (row) => row.issued_to || '—' },
        {
            key: 'quantity',
            label: 'Total Pcs',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'Packed Rate',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Total Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const readyColumns = [
        {
            key: 'purchase_number',
            label: 'SReadyNo',
            width: '100px',
            render: (row) => <span className="font-semibold text-white font-mono">{row.purchase_number || '—'}</span>,
        },
        {
            key: 'challan_date',
            label: 'Date',
            render: (row) => {
                if (!row.challan_date) return '—';
                const d = new Date(row.challan_date);
                return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
            },
        },
        {
            key: 'lot_number',
            label: 'Challan No',
            render: (row) => row.lot_number || '—',
        },
        {
            key: 'challan_number',
            label: 'Recv Packed No',
            render: (row) => row.challan_number || '—',
        },
        {
            key: 'design_number',
            label: 'Design No',
            render: (row) => row.design_number || '—',
        },
        { key: 'fabric', label: 'Fabric', render: (row) => row.fabric || '—' },
        {
            key: 'quantity',
            label: 'Total Qty',
            render: (row) => <span className="font-mono">{parseFloat(row.quantity || 0).toFixed(0)}</span>,
        },
        {
            key: 'mrp',
            label: 'MRP',
            render: (row) => <span className="font-mono">₹{parseFloat(row.mrp || 0).toFixed(2)}</span>,
        },
        {
            key: 'amount',
            label: 'Job Amt',
            render: (row) => (
                <span className="font-mono text-emerald-400">
                    ₹{parseFloat(row.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            ),
        },
        {
            key: 'actions',
            label: '',
            width: '80px',
            render: (row) => (
                <Link
                    href={route('manufacturing.stock-challans.show', row.id)}
                    className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors font-bold"
                >
                    View →
                </Link>
            ),
        },
    ];

    const columns = currentType === 'cutting' 
        ? cuttingColumns 
        : (currentType === 'stitching' 
            ? stitchingColumns 
            : (currentType === 'rec_cutting'
                ? recCuttingColumns
                : (currentType === 'rec_stitching'
                    ? recStitchingColumns
                    : (currentType === 'pressing'
                        ? pressingColumns
                        : (currentType === 'rec_pressing'
                            ? recPressingColumns
                            : (currentType === 'packing'
                                ? packingColumns
                                : (currentType === 'rec_packing'
                                    ? recPackingColumns
                                    : (currentType === 'ready' ? readyColumns : standardColumns))))))));

    const handleSearch = (value) => {
        router.get(route('manufacturing.stock-challans.index'), { type: currentType, search: value }, { preserveState: true });
    };

    const handlePageChange = (url) => {
        router.get(url, {}, { preserveState: true });
    };

    return (
        <AuthenticatedLayout
            title={typeLabels[currentType] || 'Manufacturing'}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Manufacturing</h2>
                        <p className="text-sm text-gray-500 mt-0.5">{typeLabels[currentType]}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {currentType !== 'cloth' && !HIDDEN_TYPES.has(currentType) && (
                            <a
                                href={route('manufacturing.stock-challans.export-pending', { type: currentType })}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-emerald-500/20 transition-all duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Export Pending
                            </a>
                        )}
                        <Link
                            href={route('manufacturing.stock-challans.create', { type: currentType })}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all duration-200"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            New Entry
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={typeLabels[currentType]} />

            {/* Type tabs */}
            <div className="mb-6 flex flex-wrap gap-2">
                {Object.entries(typeLabels).filter(([type]) => !HIDDEN_TYPES.has(type)).map(([type, label]) => (
                    <Link
                        key={type}
                        href={route('manufacturing.stock-challans.index', { type })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                            currentType === type
                                ? `bg-gradient-to-r ${TYPE_COLORS[type]} text-white shadow-lg`
                                : 'bg-gray-800/50 text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 border border-gray-700/50'
                        }`}
                    >
                        {label}
                    </Link>
                ))}
            </div>

            <DataTable
                columns={columns}
                data={challans.data}
                pagination={challans}
                searchValue={search}
                onSearch={handleSearch}
                onPageChange={handlePageChange}
                emptyMessage={`No ${typeLabels[currentType]} records found. Click "New Entry" to create one.`}
            />
        </AuthenticatedLayout>
    );
}
