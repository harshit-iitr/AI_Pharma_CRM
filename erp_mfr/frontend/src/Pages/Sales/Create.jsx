import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

export default function SaleCreate() {
    const today = new Date().toISOString().split('T')[0];

    // Header form state
    const [header, setHeader] = useState({
        invoice_date: today,
        customer_name: 'Cash',
        mobile_no: '',
        tin: '',
        order_no: '',
        challan_no: '',
        lr_no: '',
        city: '',
        state: '',
        agent_name: '',
        transporter_name: '',
        sale_type: 'cash',
        card_slip_no: '',
        packing: '',
        freight: '',
        remark: '',
    });

    // Barcode entry state
    const [barcodeInput, setBarcodeInput] = useState('');
    const [barcodeInfo, setBarcodeInfo] = useState(null);
    const [barcodeError, setBarcodeError] = useState('');
    const [entryQty, setEntryQty] = useState(1);
    const [entryGstPer, setEntryGstPer] = useState(0);
    const [entryGstTy, setEntryGstTy] = useState('CGST/SGST');
    const [items, setItems] = useState([]);
    const [editIdx, setEditIdx] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    // Totals
    const [discountPercent, setDiscountPercent] = useState(0);
    const [addTaxPercent, setAddTaxPercent] = useState(0);
    const [discountPercent2, setDiscountPercent2] = useState(39);
    const [addTaxPercent2, setAddTaxPercent2] = useState(12);

    const barcodeRef = useRef(null);

    useEffect(() => {
        barcodeRef.current?.focus();
    }, []);

    // Calculate totals
    const totalQty = items.reduce((s, i) => s + (parseFloat(i.qty) || 0), 0);
    const totalAmount = items.reduce((s, i) => s + (parseFloat(i.amount) || 0), 0);
    const totalTax = items.reduce((s, i) => s + (parseFloat(i.igstamt) || 0) + (parseFloat(i.cgstamt) || 0) + (parseFloat(i.sgstamt) || 0), 0);
    
    const discountAmt = Math.round((totalAmount * discountPercent) / 100 * 100) / 100;
    const afterDiscount = totalAmount - discountAmt;
    const taxAmt = Math.round((afterDiscount * addTaxPercent) / 100 * 100) / 100; // Header tax if any
    const packing = parseFloat(header.packing) || 0;
    const freight = parseFloat(header.freight) || 0;
    const netAmount = afterDiscount + taxAmt + totalTax + packing + freight;

    const handleBarcodeSearch = async (barcode) => {
        if (!barcode) { setBarcodeInfo(null); setBarcodeError(''); return; }
        try {
            const res = await axios.get(route('sales.lookup-barcode'), { params: { barcode } });
            if (res.data) {
                setBarcodeInfo(res.data);
                setBarcodeError('');
                setEntryQty(1);
            } else {
                setBarcodeInfo(null);
                setBarcodeError('Barcode not found in ready stock.');
            }
        } catch {
            setBarcodeInfo(null);
            setBarcodeError('Error looking up barcode.');
        }
    };

    const handleBarcodeKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === 'Tab') {
            e.preventDefault();
            handleBarcodeSearch(barcodeInput.trim());
        }
    };

    const handleAddToList = () => {
        if (!barcodeInfo) { setBarcodeError('Please scan a valid barcode first.'); return; }
        const qty = parseFloat(entryQty) || 1;
        if (qty <= 0) { setBarcodeError('Qty must be > 0'); return; }

        // Check available
        const alreadyAdded = items
            .filter((it, idx) => it.barcode === barcodeInfo.barcode && it.size === barcodeInfo.size && idx !== editIdx)
            .reduce((s, it) => s + (parseFloat(it.qty) || 0), 0);
        if (alreadyAdded + qty > barcodeInfo.available_qty) {
            setBarcodeError(`Only ${barcodeInfo.available_qty} pcs available for this barcode/size.`);
            return;
        }

        const amount = qty * barcodeInfo.mrp;
        const taxable = amount; // assuming MRP is taxable value, adjust if needed
        const gst_per = parseFloat(entryGstPer) || 0;
        let igstamt = 0, cgstamt = 0, sgstamt = 0;
        if (entryGstTy === 'IGST') {
            igstamt = (taxable * gst_per) / 100;
        } else {
            cgstamt = (taxable * (gst_per / 2)) / 100;
            sgstamt = (taxable * (gst_per / 2)) / 100;
        }

        const newItem = {
            barcode: barcodeInfo.barcode,
            design_no: barcodeInfo.design_no,
            size: barcodeInfo.size,
            color: barcodeInfo.color,
            mrp: barcodeInfo.mrp,
            qty: qty,
            amount: amount,
            taxable: taxable,
            gst_per: gst_per,
            gstty: entryGstTy,
            igstamt: igstamt,
            cgstamt: cgstamt,
            sgstamt: sgstamt,
            stock_challan_item_id: barcodeInfo.stock_challan_item_id,
            available_qty: barcodeInfo.available_qty,
        };

        if (editIdx !== null) {
            setItems(prev => prev.map((it, i) => i === editIdx ? newItem : it));
            setEditIdx(null);
        } else {
            setItems(prev => [...prev, newItem]);
        }
        setBarcodeInput('');
        setBarcodeInfo(null);
        setBarcodeError('');
        setEntryQty(1);
        barcodeRef.current?.focus();
    };

    const handleEdit = (idx) => {
        const item = items[idx];
        setBarcodeInput(item.barcode);
        setBarcodeInfo({
            barcode: item.barcode,
            design_no: item.design_no,
            size: item.size,
            color: item.color,
            mrp: item.mrp,
            available_qty: item.available_qty,
            stock_challan_item_id: item.stock_challan_item_id,
        });
        setEntryQty(item.qty);
        setEntryGstPer(item.gst_per);
        setEntryGstTy(item.gstty);
        setEditIdx(idx);
        barcodeRef.current?.focus();
    };

    const handleRemove = (idx) => {
        setItems(prev => prev.filter((_, i) => i !== idx));
        if (editIdx === idx) { setEditIdx(null); setBarcodeInput(''); setBarcodeInfo(null); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (items.length === 0) { setBarcodeError('Please add at least one item.'); return; }
        setProcessing(true);
        try {
            await axios.post(route('sales.store'), {
                ...header,
                discount_percent: discountPercent,
                add_tax_percent: addTaxPercent,
                items: items.map(it => ({
                    barcode: it.barcode,
                    design_no: it.design_no,
                    size: it.size,
                    color: it.color,
                    mrp: it.mrp,
                    qty: it.qty,
                    gst_per: it.gst_per,
                    taxable: it.taxable,
                    gstty: it.gstty,
                    igstamt: it.igstamt,
                    cgstamt: it.cgstamt,
                    sgstamt: it.sgstamt,
                    stock_challan_item_id: it.stock_challan_item_id,
                })),
            });
            setSuccessMsg('Sale saved successfully!');
            // Reset
            setItems([]);
            setBarcodeInput('');
            setBarcodeInfo(null);
            barcodeRef.current?.focus();
        } catch (err) {
            setBarcodeError(err.response?.data?.message || 'Error saving sale.');
        } finally {
            setProcessing(false);
        }
    };

    const handleClear = () => {
        setItems([]);
        setBarcodeInput('');
        setBarcodeInfo(null);
        setBarcodeError('');
        setEntryQty(1);
        setEditIdx(null);
        setHeader(h => ({ ...h, customer_name: 'Cash', mobile_no: '', tin: '', order_no: '', challan_no: '', lr_no: '', city: '', state: '', agent_name: '', transporter_name: '', sale_type: 'cash', card_slip_no: '', packing: '', freight: '', remark: '' }));
        barcodeRef.current?.focus();
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Sale Entry Form</h2>
                    <div className="flex gap-3">
                        <Link href={route('sales.index')} className="px-4 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-all">
                            📋 Sale List
                        </Link>
                        <Link href={route('sales.stock-in-report')} className="px-4 py-1.5 text-sm bg-indigo-700 hover:bg-indigo-600 text-white rounded-lg transition-all">
                            📦 Stock-In Report
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Sale Entry" />

            <div className="py-4 px-4 max-w-full">
                {successMsg && (
                    <div className="mb-3 px-4 py-2 bg-green-900/60 border border-green-600/40 text-green-300 rounded-lg text-sm flex justify-between">
                        <span>✅ {successMsg}</span>
                        <button onClick={() => setSuccessMsg('')} className="text-green-400 hover:text-green-200">✕</button>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* ── HEADER SECTION ── */}
                    <div className="bg-gray-800/60 rounded-xl border border-gray-700/50 p-4 mb-4 backdrop-blur-sm">
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                            {/* Invoice Date */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Invoice Date *</label>
                                <input type="date" value={header.invoice_date}
                                    onChange={e => setHeader(h => ({ ...h, invoice_date: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" required />
                            </div>

                            {/* Customer Name */}
                            <div className="col-span-2">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Customer Name</label>
                                <input type="text" value={header.customer_name}
                                    onChange={e => setHeader(h => ({ ...h, customer_name: e.target.value }))}
                                    placeholder="Cash"
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Mobile */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Mobile No</label>
                                <input type="text" value={header.mobile_no}
                                    onChange={e => setHeader(h => ({ ...h, mobile_no: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* TIN */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">TIN</label>
                                <input type="text" value={header.tin}
                                    onChange={e => setHeader(h => ({ ...h, tin: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Order No */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Order No</label>
                                <input type="text" value={header.order_no}
                                    onChange={e => setHeader(h => ({ ...h, order_no: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* City */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">City</label>
                                <input type="text" value={header.city}
                                    onChange={e => setHeader(h => ({ ...h, city: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* State */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">State</label>
                                <input type="text" value={header.state}
                                    onChange={e => setHeader(h => ({ ...h, state: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Agent */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Agent Name</label>
                                <input type="text" value={header.agent_name}
                                    onChange={e => setHeader(h => ({ ...h, agent_name: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Challan No */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Challan No</label>
                                <input type="text" value={header.challan_no}
                                    onChange={e => setHeader(h => ({ ...h, challan_no: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Transporter */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Transporter Name</label>
                                <input type="text" value={header.transporter_name}
                                    onChange={e => setHeader(h => ({ ...h, transporter_name: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* L/R No */}
                            <div>
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">L/R No</label>
                                <input type="text" value={header.lr_no}
                                    onChange={e => setHeader(h => ({ ...h, lr_no: e.target.value }))}
                                    className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-700/50 rounded text-sm text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                        </div>
                    </div>

                    {/* ── BARCODE ENTRY ROW ── */}
                    <div className="bg-gray-800/60 rounded-xl border border-indigo-700/40 p-3 mb-4 backdrop-blur-sm">
                        <div className="flex flex-wrap items-end gap-3">
                            {/* Barcode */}
                            <div className="flex-shrink-0 w-44">
                                <label className="block text-[11px] text-indigo-400 mb-1 font-bold uppercase tracking-wider">Barcode (Scan)</label>
                                <input
                                    ref={barcodeRef}
                                    id="sale-barcode-input"
                                    type="text"
                                    value={barcodeInput}
                                    onChange={e => { setBarcodeInput(e.target.value); if (!e.target.value) { setBarcodeInfo(null); setBarcodeError(''); } }}
                                    onKeyDown={handleBarcodeKeyDown}
                                    placeholder="Scan barcode..."
                                    className="w-full px-2 py-1.5 bg-gray-900/70 border border-indigo-600/60 rounded text-sm font-mono font-bold text-indigo-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-600"
                                />
                            </div>

                            {/* Design No - auto filled */}
                            <div className="w-32">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Design No</label>
                                <input type="text" readOnly value={barcodeInfo?.design_no ?? ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-gray-400 font-mono" />
                            </div>

                            {/* Size - auto filled */}
                            <div className="w-20">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Size</label>
                                <input type="text" readOnly value={barcodeInfo?.size ?? ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-gray-400 font-bold text-center" />
                            </div>

                            {/* Color - auto filled */}
                            <div className="w-28">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Color</label>
                                <input type="text" readOnly value={barcodeInfo?.color ?? ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-gray-400" />
                            </div>

                            {/* MRP - auto filled */}
                            <div className="w-24">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">MRP ₹</label>
                                <input type="text" readOnly value={barcodeInfo ? `₹${barcodeInfo.mrp}` : ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-amber-400 font-bold text-right font-mono" />
                            </div>

                            {/* Available */}
                            <div className="w-24">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Avail Qty</label>
                                <input type="text" readOnly value={barcodeInfo ? barcodeInfo.available_qty : ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-green-400 font-bold text-center font-mono" />
                            </div>

                            {/* Qty */}
                            <div className="w-20">
                                <label className="block text-[11px] text-indigo-400 mb-1 font-bold">Qty *</label>
                                <input
                                    id="sale-qty-input"
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={entryQty}
                                    onChange={e => setEntryQty(e.target.value)}
                                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddToList(); } }}
                                    className="w-full px-2 py-1.5 bg-gray-900/70 border border-indigo-600/60 rounded text-sm text-white font-bold text-center focus:ring-1 focus:ring-indigo-500"
                                />
                            </div>

                            {/* GST Type */}
                            <div className="w-24">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">GST Type</label>
                                <select 
                                    value={entryGstTy}
                                    onChange={e => setEntryGstTy(e.target.value)}
                                    className="w-full px-1 py-1.5 bg-gray-900/70 border border-gray-700/60 rounded text-xs text-white focus:ring-1 focus:ring-indigo-500"
                                >
                                    <option value="CGST/SGST">CGST/SGST</option>
                                    <option value="IGST">IGST</option>
                                </select>
                            </div>

                            {/* GST % */}
                            <div className="w-16">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">GST %</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={entryGstPer}
                                    onChange={e => setEntryGstPer(e.target.value)}
                                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddToList(); } }}
                                    className="w-full px-1 py-1.5 bg-gray-900/70 border border-gray-700/60 rounded text-sm text-white text-center focus:ring-1 focus:ring-indigo-500"
                                />
                            </div>

                            {/* Amount - auto computed */}
                            <div className="w-28">
                                <label className="block text-[11px] text-gray-400 mb-1 font-medium">Amount ₹</label>
                                <input type="text" readOnly value={barcodeInfo ? `₹${(barcodeInfo.mrp * entryQty).toFixed(2)}` : ''}
                                    className="w-full px-2 py-1.5 bg-gray-900/30 border border-gray-700/30 rounded text-sm text-amber-300 font-bold text-right font-mono" />
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    id="sale-add-list-btn"
                                    onClick={handleAddToList}
                                    className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-all shadow"
                                >
                                    {editIdx !== null ? '✔ Update' : '+ List'}
                                </button>
                                {editIdx !== null && (
                                    <button type="button" onClick={() => { setEditIdx(null); setBarcodeInput(''); setBarcodeInfo(null); setEntryQty(1); }}
                                        className="px-3 py-1.5 bg-gray-600 hover:bg-gray-500 text-white rounded-lg text-sm transition-all">
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>

                        {barcodeError && (
                            <p className="text-red-400 text-xs mt-2">⚠ {barcodeError}</p>
                        )}
                    </div>

                    {/* ── ITEMS TABLE + SUMMARY ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                        {/* Left: Items List */}
                        <div className="lg:col-span-2 bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden">
                            <div className="px-4 py-2 bg-gray-900/40 border-b border-gray-700/50">
                                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sale Items</h3>
                            </div>
                            <div className="overflow-x-auto max-h-[320px] overflow-y-auto">
                                <table className="w-full text-xs">
                                    <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                        <tr className="border-b border-gray-700/50">
                                            <th className="px-2 py-2 text-left">#</th>
                                            <th className="px-2 py-2 text-left font-mono">Barcode</th>
                                            <th className="px-2 py-2 text-left">Design</th>
                                            <th className="px-2 py-2 text-center">Size</th>
                                            <th className="px-2 py-2 text-left">Color</th>
                                            <th className="px-2 py-2 text-right">MRP</th>
                                            <th className="px-2 py-2 text-center">Qty</th>
                                            <th className="px-2 py-2 text-right">Amount</th>
                                            <th className="px-2 py-2 text-right">GST %</th>
                                            <th className="px-2 py-2 text-right">GST Amt</th>
                                            <th className="px-2 py-2 text-center w-16">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                        {items.length === 0 ? (
                                            <tr>
                                                <td colSpan={11} className="py-8 text-center text-gray-600">
                                                    No items added yet. Scan a barcode above.
                                                </td>
                                            </tr>
                                        ) : (
                                            items.map((item, idx) => (
                                                <tr key={idx} className={`hover:bg-white/[0.02] ${editIdx === idx ? 'bg-indigo-900/20 border-l-2 border-indigo-500' : ''}`}>
                                                    <td className="px-2 py-1.5 text-gray-500">{idx + 1}</td>
                                                    <td className="px-2 py-1.5 font-mono font-bold text-indigo-400">{item.barcode}</td>
                                                    <td className="px-2 py-1.5">{item.design_no || '—'}</td>
                                                    <td className="px-2 py-1.5 text-center font-bold text-white">{item.size}</td>
                                                    <td className="px-2 py-1.5">{item.color}</td>
                                                    <td className="px-2 py-1.5 text-right font-mono text-amber-400">₹{item.mrp}</td>
                                                    <td className="px-2 py-1.5 text-center font-bold">{item.qty}</td>
                                                    <td className="px-2 py-1.5 text-right font-mono font-bold text-green-400">₹{(item.amount).toFixed(2)}</td>
                                                    <td className="px-2 py-1.5 text-right font-mono text-gray-400">{item.gst_per}%</td>
                                                    <td className="px-2 py-1.5 text-right font-mono text-gray-400">₹{((item.igstamt || 0) + (item.cgstamt || 0) + (item.sgstamt || 0)).toFixed(2)}</td>
                                                    <td className="px-2 py-1.5 text-center">
                                                        <button type="button" onClick={() => handleEdit(idx)}
                                                            className="text-indigo-400 hover:text-indigo-300 mr-2 text-xs font-bold">✏</button>
                                                        <button type="button" onClick={() => handleRemove(idx)}
                                                            className="text-red-400 hover:text-red-300 text-xs font-bold">✕</button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right: Summary */}
                        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 flex flex-col gap-3">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Summary</h3>

                            {/* Sale Type */}
                            <div className="flex gap-4">
                                {['cash', 'credit', 'challan'].map(type => (
                                    <label key={type} className="flex items-center gap-1.5 cursor-pointer">
                                        <input type="radio" name="sale_type" value={type}
                                            checked={header.sale_type === type}
                                            onChange={e => setHeader(h => ({ ...h, sale_type: e.target.value }))}
                                            className="accent-indigo-500" />
                                        <span className="text-sm text-gray-300 capitalize">{type === 'challan' ? 'Delivery Challan' : type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Card Slip */}
                            <div className="flex items-center gap-2">
                                <label className="text-xs text-gray-400 w-24 shrink-0">Card Slip No</label>
                                <input type="text" value={header.card_slip_no}
                                    onChange={e => setHeader(h => ({ ...h, card_slip_no: e.target.value }))}
                                    className="flex-1 px-2 py-1 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Remark */}
                            <div className="flex items-center gap-2">
                                <label className="text-xs text-gray-400 w-24 shrink-0">Remark</label>
                                <input type="text" value={header.remark}
                                    onChange={e => setHeader(h => ({ ...h, remark: e.target.value }))}
                                    className="flex-1 px-2 py-1 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 focus:ring-1 focus:ring-indigo-500" />
                            </div>

                            {/* Packing & Freight */}
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="block text-[11px] text-gray-400 mb-1">Packing</label>
                                    <input type="number" step="0.01" value={header.packing}
                                        onChange={e => setHeader(h => ({ ...h, packing: e.target.value }))}
                                        className="w-full px-2 py-1 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 text-right font-mono focus:ring-1 focus:ring-indigo-500" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-[11px] text-gray-400 mb-1">Freight</label>
                                    <input type="number" step="0.01" value={header.freight}
                                        onChange={e => setHeader(h => ({ ...h, freight: e.target.value }))}
                                        className="w-full px-2 py-1 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 text-right font-mono focus:ring-1 focus:ring-indigo-500" />
                                </div>
                            </div>

                            <div className="border-t border-gray-700/50 pt-2 space-y-1.5">
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Total Qty</span>
                                    <span className="font-bold text-white font-mono">{totalQty}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Total Amount</span>
                                    <span className="font-bold text-amber-400 font-mono">₹{totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-gray-400">Disc.%</span>
                                    <div className="flex items-center gap-1">
                                        <input type="number" step="0.01" value={discountPercent}
                                            onChange={e => setDiscountPercent(e.target.value)}
                                            className="w-14 px-1 py-0.5 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 text-right font-mono focus:ring-1 focus:ring-indigo-500" />
                                        <span className="text-red-400 font-mono">-₹{discountAmt.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-gray-400">Tax %</span>
                                    <div className="flex items-center gap-1">
                                        <input type="number" step="0.01" value={addTaxPercent}
                                            onChange={e => setAddTaxPercent(e.target.value)}
                                            className="w-14 px-1 py-0.5 bg-gray-900/50 border border-gray-700/50 rounded text-xs text-gray-200 text-right font-mono focus:ring-1 focus:ring-indigo-500" />
                                        <span className="text-green-400 font-mono">+₹{taxAmt.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Packing + Freight</span>
                                    <span className="text-gray-300 font-mono">₹{(packing + freight).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between border-t border-gray-700/50 pt-1.5 mt-1.5">
                                    <span className="text-sm font-bold text-white">Net Amount</span>
                                    <span className="text-lg font-bold text-indigo-300 font-mono">₹{netAmount.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 pt-1">
                                <button type="submit" disabled={processing || items.length === 0}
                                    id="sale-save-btn"
                                    className="flex-1 py-2 bg-green-700 hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg text-sm font-bold transition-all">
                                    {processing ? '⏳ Saving...' : '💾 Save'}
                                </button>
                                <button type="button" onClick={handleClear}
                                    className="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg text-sm font-bold transition-all">
                                    🗑 Clear
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
