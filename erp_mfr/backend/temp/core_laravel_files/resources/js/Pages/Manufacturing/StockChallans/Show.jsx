import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const SIZES = ['28', '30', '32', '34', '36', '38', '40', '42', '44', '46'];

export default function Show({ challan, typeLabel }) {
    const items = challan.items || [];
    
    // Lookup states
    const [readyFinishedItems, setReadyFinishedItems] = useState([]);
    const [clothStockItems, setClothStockItems] = useState([]);
    
    // Barcode print states
    const [barcodeList, setBarcodeList] = useState([]);
    const [printTitle, setPrintTitle] = useState('');

    const handlePrintThisEntry = () => {
        const barcodes = (challan.items || []).map(item => ({
            barcode: item.barcode,
            color: item.color,
            size: item.size,
            rate: parseFloat(item.rate) || 0,
            fabric: item.fabric || challan.fabric || '',
            brand: item.unit || challan.supplier_name || 'HISOFT',
            mrp: parseFloat(challan.mrp) || 0,
            design_number: challan.design_number || ''
        }));
        setBarcodeList(barcodes);
        setPrintTitle(`Barcodes - Ready Entry #${challan.purchase_number || challan.id}`);
        setTimeout(() => {
            window.print();
        }, 150);
    };

    const handlePrintDesignBarcodes = () => {
        if (!challan.design_number) return;
        axios.get(route('manufacturing.stock-challans.lookup.design-barcodes'), {
            params: { design_number: challan.design_number }
        })
        .then(res => {
            setBarcodeList(res.data || []);
            setPrintTitle(`Barcodes - Design No: ${challan.design_number}`);
            setTimeout(() => {
                window.print();
            }, 150);
        })
        .catch(err => {
            console.error(err);
            alert('Failed to load barcodes for design.');
        });
    };

    // Fetch lookup reference data on mount (only for cloth challans)
    useEffect(() => {
        if (challan.type === 'cloth') {
            if (challan.design_number) {
                axios.get(route('manufacturing.stock-challans.lookup.ready-finished'), {
                    params: { design_number: challan.design_number }
                })
                .then(res => {
                    setReadyFinishedItems(res.data || []);
                })
                .catch(err => console.error(err));
            }

            if (challan.lot_number) {
                axios.get(route('manufacturing.stock-challans.lookup.cloth-stock'), {
                    params: { challan_number: challan.lot_number }
                })
                .then(res => {
                    setClothStockItems(res.data || []);
                })
                .catch(err => console.error(err));
            }
        }
    }, [challan.design_number, challan.lot_number, challan.type]);

    // Pivot flat items to grid rows for Ready matrix display
    const pivotItemsToGrid = (flatItems) => {
        const groups = {};
        flatItems.forEach(item => {
            const color = item.color || '';
            if (!groups[color]) {
                groups[color] = {
                    color: color,
                    sz28: 0, sz30: 0, sz32: 0, sz34: 0, sz36: 0, sz38: 0, sz40: 0, sz42: 0, sz44: 0, sz46: 0,
                    total_qty: 0,
                    rate: parseFloat(item.rate) || 0,
                    amount: 0
                };
            }
            const sizeKey = 'sz' + String(item.size).trim();
            if (sizeKey in groups[color]) {
                groups[color][sizeKey] += parseFloat(item.quantity) || 0;
            }
            groups[color].total_qty += parseFloat(item.quantity) || 0;
            groups[color].amount += parseFloat(item.amount) || 0;
        });
        return Object.values(groups);
    };

    const readyGridRows = challan.type === 'ready' ? pivotItemsToGrid(items) : [];

    const pivotStitchingItemsToGrid = (flatItems) => {
        const groups = {};
        flatItems.forEach(item => {
            const barcode = item.barcode || '';
            if (!groups[barcode]) {
                groups[barcode] = {
                    barcode: barcode,
                    color: item.color || '',
                    wastage: parseFloat(item.wastage || 0),
                    unit: item.unit || '',
                    rate: parseFloat(item.rate || 0),
                    avg_meter: parseFloat(item.avg_meter || 0),
                    rate_per_piece: parseFloat(item.rate_per_piece || 0),
                    fabric: item.fabric || '',
                    supplier_name: item.remark || '',
                    sz28: 0, sz30: 0, sz32: 0, sz34: 0, sz36: 0, sz38: 0, sz40: 0, sz42: 0, sz44: 0, sz46: 0,
                    total_qty: 0,
                };
            }
            const sizeKey = 'sz' + String(item.size).trim();
            if (sizeKey in groups[barcode]) {
                groups[barcode][sizeKey] += parseFloat(item.quantity) || 0;
            }
            groups[barcode].total_qty += parseFloat(item.quantity) || 0;
        });
        return Object.values(groups);
    };

    const stitchingGridRows = (['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)) ? pivotStitchingItemsToGrid(items) : [];
    const totalQty = items.reduce((sum, item) => sum + parseFloat(item.quantity || 0), 0);
    const totalAmt = items.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
    const totalFinishedQty = readyFinishedItems.reduce((sum, row) => sum + (parseFloat(row.total_qty) || 0), 0);

    const getColumnTotalQty = (sz) => {
        return readyGridRows.reduce((sum, row) => sum + (row['sz' + sz] || 0), 0);
    };

    const formatDate = (date) => {
        if (!date) return '—';
        return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    let fields = [];
    if (challan.type === 'cutting') {
        fields = [
            { label: 'Cutting Date', value: formatDate(challan.challan_date) },
            { label: 'Cutting No', value: challan.purchase_number || '—' },
            { label: 'Stock No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Rate', value: challan.rate ? `₹${parseFloat(challan.rate).toFixed(2)}` : '—' },
            { label: 'Master Name', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'stitching') {
        fields = [
            { label: 'Stitch Date', value: formatDate(challan.challan_date) },
            { label: 'Stitch No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Cutting No', value: challan.purchase_number || '—' },
            { label: 'Job Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Stitching Person', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'rec_cutting') {
        fields = [
            { label: 'Recv Date', value: formatDate(challan.challan_date) },
            { label: 'Recv Cut No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Cutting No', value: challan.purchase_number || '—' },
            { label: 'Cutting Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Master Name', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'rec_stitching') {
        fields = [
            { label: 'Recv Date', value: formatDate(challan.challan_date) },
            { label: 'Recv Stitch No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Stitch No', value: challan.purchase_number || '—' },
            { label: 'Stitch Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Stitching Person', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'pressing') {
        fields = [
            { label: 'Press Date', value: formatDate(challan.challan_date) },
            { label: 'Press No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Recv Stitch No', value: challan.purchase_number || '—' },
            { label: 'Press Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Press man', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'rec_pressing') {
        fields = [
            { label: 'Recv Date', value: formatDate(challan.challan_date) },
            { label: 'Recv Press No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Press No', value: challan.purchase_number || '—' },
            { label: 'Pressed Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Press man', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'packing') {
        fields = [
            { label: 'Pack Date', value: formatDate(challan.challan_date) },
            { label: 'Pack No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Recv Press No', value: challan.purchase_number || '—' },
            { label: 'Pack Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Packing Person', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'rec_packing') {
        fields = [
            { label: 'Recv Date', value: formatDate(challan.challan_date) },
            { label: 'Recv Pack No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Pack No', value: challan.purchase_number || '—' },
            { label: 'Packed Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Supplier', value: challan.supplier_name || '—' },
            { label: 'Packing Person', value: challan.issued_to || '—' },
        ];
    } else if (challan.type === 'ready') {
        fields = [
            { label: 'SRedyNo', value: challan.purchase_number || '—' },
            { label: 'Date', value: formatDate(challan.challan_date) },
            { label: 'Challan No.', value: challan.lot_number || '—' },
            { label: 'Serial No (Recv Packed No)', value: challan.challan_number || '—' },
            { label: 'Design No', value: challan.design_number || '—' },
            { label: 'MRP', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' },
            { label: 'J. RATE', value: challan.rate ? `₹${parseFloat(challan.rate).toFixed(2)}` : '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
            { label: 'Fit', value: challan.length || '—' },
            { label: 'BRAND', value: challan.supplier_name || '—' },
        ];
    } else {
        fields = [
            { label: 'Date', value: formatDate(challan.challan_date) },
            { label: 'Stock-In No', value: challan.challan_number || '—' },
            { label: 'Challan No', value: challan.lot_number || '—' },
            { label: 'Design No', value: challan.design_number || '—' },
            { label: 'Fabric', value: challan.fabric || '—' },
        ];

        if (challan.type === 'cloth' || challan.type === 'ready') {
            fields.push({ label: 'MRP', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' });
            fields.push({ label: challan.type === 'ready' ? 'Job Rate' : 'Rate', value: challan.rate ? `₹${parseFloat(challan.rate).toFixed(2)}` : '—' });
        } else {
            fields.push({ label: 'MRP / Rate', value: challan.mrp ? `₹${parseFloat(challan.mrp).toFixed(2)}` : '—' });
        }

        fields.push({ label: 'Supplier', value: challan.supplier_name || challan.customer?.name || '—' });

        if (challan.type !== 'cloth' && challan.type !== 'ready') {
            fields.push({ label: 'Issued To', value: challan.issued_to || '—' });
        }
    }

    return (
        <>
            <AuthenticatedLayout
            title={`${typeLabel} #${challan.purchase_number || challan.id}`}
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link
                            href={route('manufacturing.stock-challans.index', { type: challan.type })}
                            className="p-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <div>
                            <h2 className="text-xl font-bold text-white">{typeLabel}</h2>
                            <p className="text-sm text-gray-500">Stock-In #{challan.challan_number || challan.id}</p>
                        </div>
                    </div>
                    <div className="flex flex-nowrap gap-2 no-print shrink-0">
                        {challan.type === 'ready' && (
                            <>
                                <button
                                    onClick={handlePrintThisEntry}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20 transition-all font-bold"
                                >
                                    Barcode
                                </button>
                                <button
                                    onClick={handlePrintDesignBarcodes}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-lg shadow-lg shadow-purple-500/20 transition-all font-bold"
                                >
                                    BARCODE_dsg
                                </button>
                            </>
                        )}
                        <Link
                            href={route('manufacturing.stock-challans.edit', challan.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-lg border border-gray-700/50 transition-all font-bold"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`${typeLabel} #${challan.id}`} />

            {/* Header info */}
            <div className={`bg-gray-800/50 rounded-xl border border-gray-700/50 backdrop-blur-sm mb-6 ${(challan.type === 'cutting' || challan.type === 'cloth') ? 'p-4' : 'p-6'}`}>
                <div className={`grid grid-cols-2 gap-y-4 gap-x-6 ${challan.type === 'cutting' ? 'md:grid-cols-7 gap-x-4 gap-y-2' : (challan.type === 'cloth' ? 'md:grid-cols-8 gap-x-4 gap-y-2' : 'md:grid-cols-4')}`}>
                    {fields.map((field) => (
                        <div key={field.label}>
                            <p className="text-xs text-gray-500 uppercase tracking-wider">{field.label}</p>
                            <p className="text-sm text-gray-200 font-bold mt-0.5">{field.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            {challan.type === 'ready' ? (
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden backdrop-blur-sm mb-6 flex flex-col justify-between no-print">
                    <div>
                        <div className="px-6 py-4 border-b border-gray-700/50">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                Expanded Garments List (One Entry Per Piece)
                            </h3>
                        </div>
                        <div className="overflow-x-auto max-h-[600px] overflow-y-auto px-6 py-4">
                            <table className="w-full text-left text-sm">
                                <thead className="text-gray-500 font-semibold border-b border-gray-700/50 bg-gray-900/50 sticky top-0">
                                    <tr>
                                        <th className="py-3 px-2 w-12 text-xs uppercase">#</th>
                                        <th className="py-3 px-2 text-center text-xs uppercase">Color</th>
                                        <th className="py-3 px-2 text-right text-xs uppercase">Qty</th>
                                        <th className="py-3 px-2 text-right text-xs uppercase">Rate</th>
                                        <th className="py-3 px-2 text-xs uppercase">Fabric</th>
                                        <th className="py-3 px-2 text-xs uppercase">Code</th>
                                        <th className="py-3 px-2 text-xs uppercase">Challan</th>
                                        <th className="py-3 px-2 text-xs uppercase">FIT</th>
                                        <th className="py-3 px-2 text-xs uppercase">Brand</th>
                                        <th className="py-3 px-2 text-right text-xs uppercase">JRate</th>
                                        <th className="py-3 px-2 text-center text-xs uppercase font-mono">Barcode</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/30 text-gray-300 font-medium">
                                    {items.map((item, idx) => (
                                        <tr key={item.id || idx} className="hover:bg-white/[0.01]">
                                            <td className="py-2.5 px-2 text-gray-600 font-mono text-xs">{item.serial_number || idx + 1}</td>
                                            <td className="py-2.5 px-2 text-center font-bold text-indigo-400">{item.color}</td>
                                            <td className="py-2.5 px-2 text-right font-mono">{parseFloat(item.quantity).toFixed(0)}</td>
                                            <td className="py-2.5 px-2 text-right font-mono">₹{parseFloat(item.rate).toFixed(2)}</td>
                                            <td className="py-2.5 px-2 text-gray-400">{item.fabric || challan.fabric || '—'}</td>
                                            <td className="py-2.5 px-2 text-gray-400">{item.remark || item.discount2 || '—'}</td>
                                            <td className="py-2.5 px-2 text-gray-400">{item.lot_number || '—'}</td>
                                            <td className="py-2.5 px-2 text-gray-400">{challan.length || '—'}</td>
                                            <td className="py-2.5 px-2 text-indigo-300 font-semibold">{item.unit || challan.supplier_name || '—'}</td>
                                            <td className="py-2.5 px-2 text-right font-mono">₹{parseFloat(challan.rate || 0).toFixed(2)}</td>
                                            <td className="py-2.5 px-2 text-center font-mono font-bold text-gray-400">{item.barcode}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="px-6 py-4 border-t border-gray-700/50 flex justify-end gap-8 bg-gray-900/30">
                        <div className="text-right">
                            <p className="text-xs text-gray-500 uppercase">Total Qty</p>
                            <p className="text-lg font-bold text-white font-mono">{totalQty.toFixed(0)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                            <p className="text-lg font-bold text-emerald-400 font-mono">₹{totalAmt.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            ) : (['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)) ? (
                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden backdrop-blur-sm mb-6 flex flex-col justify-between">
                    <div>
                        <div className="px-6 py-4 border-b border-gray-700/50">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                {(() => {
                                    const titles = {
                                        stitching: 'Stitching Selected Rolls & Sizes Grid',
                                        rec_cutting: 'Received Cutting Selected Rolls & Sizes Grid',
                                        rec_stitching: 'Received Stitching Selected Rolls & Sizes Grid',
                                        pressing: 'Pressing Selected Rolls & Sizes Grid',
                                        rec_pressing: 'Received Pressed Selected Rolls & Sizes Grid',
                                        packing: 'Packing Selected Rolls & Sizes Grid',
                                        rec_packing: 'Received Packed Selected Rolls & Sizes Grid'
                                    };
                                    return titles[challan.type] || 'Selected Rolls & Sizes Grid';
                                })()}
                            </h3>
                        </div>
                        <div className="overflow-x-auto px-6 py-4">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-gray-700/50 text-gray-500">
                                        <th className="py-2 w-8">#</th>
                                        <th className="py-2 text-center w-24">Barcode</th>
                                        <th className="py-2 text-center w-12">Col</th>
                                        <th className="py-2 text-center w-16">Wstg</th>
                                        {SIZES.map(sz => (
                                            <th key={sz} className="py-2 text-center w-10 font-semibold">{sz}</th>
                                        ))}
                                        <th className="py-2 text-right w-14 font-semibold">Qty</th>
                                        <th className="py-2 text-right w-16 font-semibold">ClothRate</th>
                                        <th className="py-2 text-right w-16 font-semibold">AvgMtr</th>
                                        <th className="py-2 text-right w-20 font-semibold">Cost/Pc</th>
                                        <th className="py-2 text-left pl-4 font-semibold">Brand</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/30 text-gray-300 font-medium">
                                    {stitchingGridRows.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                            <td className="py-2 text-gray-600 font-mono">{idx + 1}</td>
                                            <td className="py-2 text-center font-bold text-gray-400 font-mono">{row.barcode}</td>
                                            <td className="py-2 text-center font-bold text-indigo-400 font-mono">{row.color}</td>
                                            <td className="py-2 text-center font-mono text-amber-500">{row.wastage.toFixed(2)}</td>
                                            {SIZES.map(sz => (
                                                <td key={sz} className={`py-2 text-center font-mono ${row['sz' + sz] > 0 ? 'text-white font-bold' : 'text-gray-600'}`}>
                                                    {row['sz' + sz] || '0'}
                                                </td>
                                            ))}
                                            <td className="py-2 text-right font-mono font-bold text-white">{row.total_qty}</td>
                                            <td className="py-2 text-right font-mono text-gray-400">₹{row.rate.toFixed(2)}</td>
                                            <td className="py-2 text-right font-mono text-gray-400">{row.avg_meter.toFixed(2)}</td>
                                            <td className="py-2 text-right font-mono text-emerald-400 font-bold">₹{row.rate_per_piece.toFixed(2)}</td>
                                            <td className="py-2 text-left pl-4 font-bold text-indigo-300">{row.unit || '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t-2 border-gray-700 font-bold text-gray-400">
                                        <td colSpan={4} className="py-3 text-xs uppercase text-right pr-2">Totals</td>
                                        {SIZES.map(sz => (
                                            <td key={sz} className="py-3 text-center text-sm font-mono text-white">
                                                {stitchingGridRows.reduce((sum, row) => sum + (row['sz' + sz] || 0), 0) || 0}
                                            </td>
                                        ))}
                                        <td className="py-3 text-right text-sm font-mono text-emerald-400 font-bold">
                                            {stitchingGridRows.reduce((sum, row) => sum + row.total_qty, 0)}
                                        </td>
                                        <td colSpan={4}></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    <div className="px-6 py-4 border-t border-gray-700/50 flex justify-end gap-8 bg-gray-900/30">
                        <div className="text-right">
                            <p className="text-xs text-gray-500 uppercase">Total Pieces (Qty)</p>
                            <p className="text-lg font-bold text-white font-mono">
                                {stitchingGridRows.reduce((sum, row) => sum + row.total_qty, 0)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-500 uppercase">
                                {(() => {
                                    const labels = {
                                        stitching: 'JOB Amount',
                                        rec_stitching: 'JOB Amount',
                                        rec_cutting: 'Cutting Amount',
                                        pressing: 'Pressing Amount',
                                        rec_pressing: 'Pressed Amount',
                                        packing: 'Packing Amount',
                                        rec_packing: 'Packed Amount'
                                    };
                                    return labels[challan.type] || 'Amount';
                                })()}
                            </p>
                            <p className="text-lg font-bold text-emerald-400 font-mono">₹{parseFloat(challan.amount || 0).toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {/* Items table */}
                    {challan.type === 'cutting' ? (
                        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden backdrop-blur-sm mb-6">
                            <div className="px-6 py-4 border-b border-gray-700/50">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                    Barcodes Issued to Cutting ({items.length})
                                </h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-700/50">
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase w-12">#</th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Barcode</th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Color</th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Qty (Mtr)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800/50 text-gray-300">
                                        {items.map((item, idx) => (
                                            <tr key={item.id || idx} className="hover:bg-white/[0.02]">
                                                <td className="px-4 py-3 text-sm text-gray-600">{item.serial_number || idx + 1}</td>
                                                <td className="px-4 py-3 text-sm font-mono text-gray-400 font-bold">{item.barcode || '—'}</td>
                                                <td className="px-4 py-3 text-sm font-semibold text-indigo-400">{item.color || '—'}</td>
                                                <td className="px-4 py-3 text-sm text-right font-mono font-semibold">
                                                    {parseFloat(item.quantity || 0).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="border-t-2 border-gray-700 bg-gray-900/30">
                                        <tr>
                                            <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-400 text-right uppercase">
                                                Totals
                                            </td>
                                            <td className="px-4 py-3 text-sm font-bold text-white text-right font-mono">
                                                {totalQty.toFixed(2)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden backdrop-blur-sm mb-6">
                            <div className="px-6 py-4 border-b border-gray-700/50">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                    Line Items ({items.length})
                                </h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-700/50">
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase w-12">#</th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                                            {(challan.type === 'cloth' || challan.type === 'cutting') && (
                                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase w-28">Barcode</th>
                                            )}
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                                                {(challan.type === 'cloth' || challan.type === 'cutting') ? 'Color' : 'Color'}
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Size</th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Qty</th>
                                            {challan.type !== 'cloth' && (
                                                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase font-mono">Rate</th>
                                            )}
                                            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800/50 text-gray-300">
                                        {items.map((item, idx) => (
                                            <tr key={item.id || idx} className="hover:bg-white/[0.02]">
                                                <td className="px-4 py-3 text-sm text-gray-600">{item.serial_number || idx + 1}</td>
                                                <td className="px-4 py-3 text-sm">{item.product_name || '—'}</td>
                                                {(challan.type === 'cloth' || challan.type === 'cutting') && (
                                                    <td className="px-4 py-3 text-sm font-mono text-gray-400">{item.barcode || '—'}</td>
                                                )}
                                                <td className="px-4 py-3 text-sm font-semibold text-indigo-400">{item.color || '—'}</td>
                                                <td className="px-4 py-3 text-sm font-mono">{item.size || '—'}</td>
                                                <td className="px-4 py-3 text-sm text-right font-mono font-semibold">
                                                    {parseFloat(item.quantity || 0).toFixed(2)}
                                                </td>
                                                {challan.type !== 'cloth' && (
                                                    <td className="px-4 py-3 text-sm text-right font-mono">
                                                        ₹{parseFloat(item.rate || 0).toFixed(2)}
                                                    </td>
                                                )}
                                                <td className="px-4 py-3 text-sm text-emerald-400 text-right font-mono font-bold">
                                                    ₹{parseFloat(item.amount || 0).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="border-t-2 border-gray-700 bg-gray-900/30">
                                        <tr>
                                            <td colSpan={(challan.type === 'cloth' || challan.type === 'cutting') ? 5 : 4} className="px-4 py-3 text-sm font-bold text-gray-400 text-right uppercase">
                                                Totals
                                            </td>
                                            <td className="px-4 py-3 text-sm font-bold text-white text-right font-mono">
                                                {totalQty.toFixed(2)}
                                            </td>
                                            {challan.type !== 'cloth' && <td className="px-4 py-3"></td>}
                                            <td className="px-4 py-3 text-sm font-bold text-emerald-400 text-right font-mono">
                                                ₹{totalAmt.toFixed(2)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Cloth Lookup Tables Section (Side-By-Side Reference Tables) */}
                    {challan.type === 'cloth' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-gray-800/20 rounded-xl border border-gray-700/30 p-6 backdrop-blur-sm mb-6">
                            {/* Ready Finished reference */}
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="text-sm font-semibold text-gray-300">Ready Finished for Design: {challan.design_number || '—'}</h4>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500 font-semibold uppercase">Finished Total Qty:</span>
                                        <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded border border-indigo-500/20 font-mono">
                                            {totalFinishedQty}
                                        </span>
                                    </div>
                                </div>
                                <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                            <tr className="border-b border-gray-700/50">
                                                <th className="px-2 py-2 font-medium">StkNo</th>
                                                <th className="px-2 py-2 font-medium">Stock-In No</th>
                                                <th className="px-2 py-2 font-medium">Challan No</th>
                                                <th className="px-2 py-2 font-medium">MRP</th>
                                                <th className="px-1.5 py-2 text-center font-medium">Col</th>
                                                {SIZES.map(sz => (
                                                    <th key={sz} className="px-0.5 py-2 text-center font-medium">{sz}</th>
                                                ))}
                                                <th className="px-2 py-2 text-right font-medium">Qty</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                            {challan.design_number && readyFinishedItems.length > 0 ? (
                                                readyFinishedItems.map((row, idx) => (
                                                    <tr key={idx} className="hover:bg-white/[0.01]">
                                                        <td className="px-2 py-1.5 font-mono">{row.stk_no}</td>
                                                        <td className="px-2 py-1.5">{row.stock_in_no || '—'}</td>
                                                        <td className="px-2 py-1.5">{row.challan_no || '—'}</td>
                                                        <td className="px-2 py-1.5 font-mono">₹{row.mrp}</td>
                                                        <td className="px-1.5 py-1.5 text-center font-semibold text-indigo-400">{row.color}</td>
                                                        {SIZES.map(sz => (
                                                            <td key={sz} className={`px-0.5 py-1.5 text-center font-mono ${row['sz' + sz] > 0 ? 'text-white font-semibold' : 'text-gray-600'}`}>
                                                                    {row['sz' + sz] || 0}
                                                            </td>
                                                        ))}
                                                        <td className="px-2 py-1.5 text-right font-mono font-bold text-emerald-400">{row.total_qty}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={SIZES.length + 6} className="px-3 py-4 text-center text-gray-500">
                                                        No finished entries found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Cloth In Stock reference */}
                            <div>
                                <h4 className="text-sm font-semibold text-gray-300 mb-3">Cloth In Stock for Challan: {challan.lot_number || '—'}</h4>
                                <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                    <table className="w-full text-left text-xs">
                                        <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                            <tr className="border-b border-gray-700/50">
                                                <th className="px-3 py-2 font-medium">StkNo</th>
                                                <th className="px-3 py-2 font-medium">Stock-In No</th>
                                                <th className="px-3 py-2 font-medium">Date</th>
                                                <th className="px-3 py-2 font-medium">Challan No</th>
                                                <th className="px-3 py-2 font-medium">Supplier</th>
                                                <th className="px-3 py-2 font-medium">Fabric</th>
                                                <th className="px-3 py-2 text-right font-medium">Total Qty</th>
                                                <th className="px-3 py-2 text-right font-medium">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                            {challan.lot_number && clothStockItems.length > 0 ? (
                                                clothStockItems.map((row, idx) => (
                                                    <tr key={idx} className="hover:bg-white/[0.01]">
                                                        <td className="px-3 py-1.5 font-mono">{row.stk_no}</td>
                                                        <td className="px-3 py-1.5 font-semibold text-indigo-400">{row.stock_in_no || '—'}</td>
                                                        <td className="px-3 py-1.5">{row.challan_date}</td>
                                                        <td className="px-3 py-1.5">{row.challan_no || '—'}</td>
                                                        <td className="px-3 py-1.5 max-w-[120px] truncate">{row.supplier_name || '—'}</td>
                                                        <td className="px-3 py-1.5">{row.fabric || '—'}</td>
                                                        <td className="px-3 py-1.5 text-right font-mono font-bold text-white">{row.total_qty}</td>
                                                        <td className="px-3 py-1.5 text-right font-mono font-bold text-emerald-400">₹{row.total_amount.toFixed(2)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={8} className="px-3 py-4 text-center text-gray-500">
                                                        No matching cloth entries found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </AuthenticatedLayout>

        {/* Barcode print layout sheet */}
        {barcodeList.length > 0 && (
            <div className="hidden print:block bg-white text-black min-h-screen p-6 print-container">
                <h1 className="text-xl font-bold mb-6 text-center border-b-2 border-black pb-3 uppercase tracking-wider">{printTitle}</h1>
                <div className="grid grid-cols-3 gap-6">
                    {barcodeList.map((item, idx) => (
                        <div key={idx} className="border border-black p-4 rounded text-center flex flex-col justify-between h-[190px] bg-white text-black relative">
                            <div>
                                <p className="text-sm font-black uppercase tracking-widest border-b border-black pb-1 mb-1">{item.brand || 'HISOFT'}</p>
                                <div className="flex justify-between text-[11px] font-semibold">
                                    <span>D.No: {item.design_number}</span>
                                    <span>Fab: {item.fabric}</span>
                                </div>
                            </div>
                            <div className="my-3 flex justify-center items-end gap-[1.5px] h-[45px] border-y border-gray-200 py-1">
                                {[...Array(26)].map((_, i) => (
                                    <div key={i} className="bg-black h-full" style={{ width: (i % 4 === 0 ? '3px' : (i % 6 === 0 ? '4px' : '1.5px')) }}></div>
                                ))}
                            </div>
                            <div>
                                <p className="text-xs font-mono font-bold tracking-widest">{item.barcode}</p>
                                <div className="flex justify-between items-center mt-2 text-[11px] font-black border-t border-black pt-1">
                                    <span>Col: {item.color}</span>
                                    <span>Size: {item.size}</span>
                                    <span className="text-xs">MRP: ₹{parseFloat(item.mrp || 0).toFixed(0)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Custom print styles to override main design in print mode */}
        <style dangerouslySetInnerHTML={{__html: `
            @media print {
                .no-print, nav, aside, header, footer, button, a, .flex-shrink-0 {
                    display: none !important;
                }
                body, html, #app {
                    background: white !important;
                    color: black !important;
                }
                .print-container {
                    display: block !important;
                }
            }
        `}} />
        </>
    );
}
