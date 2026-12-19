import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Edit({ challan, typeLabel, accounts, fabrics, suppliers, colors = [], sizes = [], pendingChallans = [] }) {
    const SIZES = sizes.map(s => s.name);

    const pivotStitchingItemsToForm = (flatItems, parentSupplier, parentFabric) => {
        if (!flatItems) return [];
        const groups = {};
        flatItems.forEach(item => {
            const barcode = item.barcode || '';
            const sizeKey = String(item.size).trim();
            const key = barcode + '_' + sizeKey;
            if (!groups[key]) {
                groups[key] = {
                    barcode: barcode,
                    color: item.color || '',
                    wastage: parseFloat(item.wastage || 0),
                    unit: item.unit || 'HISOFT',
                    rate: parseFloat(item.rate || 0), // Cloth Rate
                    job_rate: Math.max(0, parseFloat(item.rate_per_piece || 0) - (parseFloat(item.avg_meter || 0) * parseFloat(item.rate || 0))), // job_rate = rate_per_piece - (avg_meter × cloth_rate)
                    fabric: parentFabric || item.fabric || '',
                    supplier_name: parentSupplier || '',
                    size: sizeKey, size_qty: parseFloat(item.quantity) || 0,
                    total_qty: 0,
                    quantity: 0, // meters
                    avg_meter: parseFloat(item.avg_meter || 0),
                    discount2: item.discount2,
                    lot_number: item.lot_number,
                    sizes: {} // Initialize sizes here
                };
            }
            if (sizeKey in groups[key].sizes) {
                const currentVal = parseFloat(groups[key].sizes[sizeKey]) || 0;
                groups[key].sizes[sizeKey] = currentVal + (parseFloat(item.quantity) || 0);
            } else {
                groups[key].sizes[sizeKey] = parseFloat(item.quantity) || 0;
            }
            groups[key].total_qty += parseFloat(item.quantity) || 0;
        });

        Object.values(groups).forEach(g => {
            g.quantity = g.avg_meter * g.total_qty;
        });

        return Object.values(groups);
    };
    const getPersonnelLabel = (t) => {
        if (['cutting', 'rec_cutting'].includes(t)) return 'Master Name';
        if (['stitching', 'rec_stitching'].includes(t)) return 'Stitching Person';
        if (['pressing', 'rec_pressing'].includes(t)) return 'Press man';
        if (['packing', 'rec_packing'].includes(t)) return 'Packing Person';
        return 'Issued To';
    };

    const getPredecessorPersonnelLabel = (t) => {
        if (['rec_cutting', 'stitching'].includes(t)) return 'Master Name';
        if (['rec_stitching', 'pressing'].includes(t)) return 'Stitching Person';
        if (['rec_pressing', 'packing'].includes(t)) return 'Press man';
        if (['rec_packing', 'ready'].includes(t)) return 'Packing Person';
        return 'Issued To';
    };

    const { data, setData, put, processing, errors, setError } = useForm({
        id: challan.id,
        type: challan.type,
        challan_number: challan.challan_number || '',
        challan_date: challan.challan_date ? new Date(challan.challan_date).toISOString().split('T')[0] : '',
        purchase_number: challan.purchase_number || '',
        lot_number: challan.lot_number || '',
        design_number: challan.design_number || '',
        fabric: challan.fabric || '',
        mrp: challan.mrp || '',
        rate: (['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)) ? (challan.mrp || '') : (challan.rate || ''),
        supplier_name: challan.supplier_name || '',
        issued_to: challan.issued_to || '',
        customer_id: challan.customer_id || '',
        length: challan.length || ((['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)) ? 'Regular' : ''), // Fit
        items: challan.items && challan.items.length > 0
            ? ((['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type))
                ? pivotStitchingItemsToForm(challan.items, challan.supplier_name, challan.fabric)
                : challan.items.map(item => ({
                    id: item.id,
                    product_name: item.product_name || '',
                    color: item.color || '',
                    size: item.size || '',
                    quantity: item.quantity || '',
                    rate: item.rate || '',
                    barcode: item.barcode || '',
                    code: item.discount2 || '',
                    challan: item.lot_number || '',
                    fit: challan.length || '',
                    brand: item.unit || challan.supplier_name || '',
                    jrate: challan.rate || 0,
                })))
            : (['cutting', 'stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing', 'ready'].includes(challan.type) ? [] : [{ product_name: '', color: '', size: '', quantity: '', rate: '', barcode: '' }]),
    });

    // Lookup states
    const [readyFinishedItems, setReadyFinishedItems] = useState([]);
    const [clothStockItems, setClothStockItems] = useState([]);
    const [availableStockItems, setAvailableStockItems] = useState([]);
    const [barcodeInput, setBarcodeInput] = useState('');

    // Ready stock lookup states
    const [readyStitchNumbers, setReadyStitchNumbers] = useState([]);
    const [readyStitchGrid, setReadyStitchGrid] = useState([]);

    // Fetch ready finished items on design number change
    useEffect(() => {
        if (!data.design_number) {
            setReadyFinishedItems([]);
            return;
        }
        const timer = setTimeout(() => {
            axios.get(route('manufacturing.stock-challans.lookup.ready-finished'), {
                params: { design_number: data.design_number }
            })
                .then(res => {
                    setReadyFinishedItems(res.data || []);
                })
                .catch(err => console.error(err));
        }, 300);
        return () => clearTimeout(timer);
    }, [data.design_number]);

    // Fetch design barcodes and populate Left Table on design number change for ready type (in Edit.jsx)
    useEffect(() => {
        if (challan.type !== 'ready' || !data.design_number) {
            return;
        }
        // Only load and overwrite if design number has changed from initial saved value
        if (data.design_number !== challan.design_number) {
            const timer = setTimeout(() => {
                axios.get(route('manufacturing.stock-challans.lookup.design-barcodes'), {
                    params: { design_number: data.design_number }
                })
                    .then(res => {
                        const barcodes = res.data || [];
                        if (barcodes.length > 0) {
                            const first = barcodes[0];
                            setData(prev => ({
                                ...prev,
                                fabric: first.fabric || prev.fabric || '',
                                length: first.fit || prev.length || '', // Fit
                                supplier_name: first.brand || prev.supplier_name || '', // Brand
                                rate: first.jrate || prev.rate || 0, // Job Rate
                                mrp: first.mrp || prev.mrp || 0, // MRP
                                items: barcodes.map(item => ({
                                    color: item.color || '',
                                    quantity: 1,
                                    rate: item.rate || 0, // cloth rate
                                    fabric: item.fabric || '',
                                    code: item.stitch_no || '', // Stitch No
                                    challan: item.challan_no || '',
                                    fit: item.fit || '',
                                    brand: item.brand || '',
                                    jrate: item.jrate || 0,
                                    barcode: item.barcode || ''
                                }))
                            }));
                        }
                    })
                    .catch(err => console.error(err));
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [data.design_number, challan.design_number, challan.type]);

    // Fetch Stitching Numbers when lot_number changes (for ready type)
    useEffect(() => {
        if (challan.type !== 'ready' || !data.lot_number) {
            setReadyStitchNumbers([]);
            return;
        }
        axios.get(route('manufacturing.stock-challans.lookup.rec-packing-numbers'), {
            params: { challan_number: data.lot_number }
        })
            .then(res => {
                setReadyStitchNumbers(res.data || []);
            })
            .catch(err => console.error(err));
    }, [data.lot_number, challan.type]);

    // Fetch Stitching items and conditionally expand when lot_number or challan_number changes
    useEffect(() => {
        if (challan.type !== 'ready' || !data.lot_number || !data.challan_number) {
            setReadyStitchGrid([]);
            return;
        }

        axios.get(route('manufacturing.stock-challans.lookup.stitching-items'), {
            params: {
                challan_number: data.lot_number,
                stitch_number: data.challan_number
            }
        })
            .then(res => {
                const grid = res.data.grid || [];
                setReadyStitchGrid(grid);

                // Only expand/overwrite data.items and headers if values have changed from initial saved values
                if (data.lot_number !== challan.lot_number || data.challan_number !== challan.challan_number) {
                    const header = res.data.header || {};
                    setData(prev => ({
                        ...prev,
                        fabric: header.fabric || '',
                        length: header.fit || '',
                        supplier_name: header.brand || '',
                        rate: header.jrate || 0,
                    }));

                    let currentBarcode = res.data.next_barcode || 155188;
                    const expandedItems = [];

                    grid.forEach(roll => {
                        SIZES.forEach(sz => {
                            const qty = parseFloat(roll['sz' + sz]) || 0;
                            if (qty > 0) {
                                const barcodeStr = String(currentBarcode);
                                currentBarcode++;

                                for (let i = 0; i < qty; i++) {
                                    expandedItems.push({
                                        color: roll.color || '',
                                        quantity: 1,
                                        rate: roll.mrp || 0,
                                        fabric: roll.fabric || header.fabric || '',
                                        code: roll.prod_n || '',
                                        challan: roll.challan_no || '',
                                        fit: header.fit || '',
                                        brand: roll.brand || header.brand || '',
                                        jrate: header.jrate || 0,
                                        barcode: barcodeStr
                                    });
                                }
                            }
                        });
                    });
                    setData(prev => ({ ...prev, items: expandedItems }));
                }
            })
            .catch(err => console.error(err));
    }, [data.lot_number, data.challan_number, challan.type]);

    // Fetch cloth stock items on lot number change (only for cloth type)
    useEffect(() => {
        if (challan.type !== 'cloth' || !data.lot_number) {
            setClothStockItems([]);
            return;
        }
        const timer = setTimeout(() => {
            axios.get(route('manufacturing.stock-challans.lookup.cloth-stock'), {
                params: { challan_number: data.lot_number }
            })
                .then(res => {
                    setClothStockItems(res.data || []);
                })
                .catch(err => console.error(err));
        }, 300);
        return () => clearTimeout(timer);
    }, [data.lot_number, challan.type]);

    // Fetch cloth stock items for cutting on lot_number change
    useEffect(() => {
        if (challan.type !== 'cutting' || !data.lot_number) {
            setAvailableStockItems([]);
            return;
        }
        const timer = setTimeout(() => {
            axios.get(route('manufacturing.stock-challans.lookup.cloth-stock-for-cutting'), {
                params: {
                    challan_number: data.lot_number,
                    exclude_challan_id: challan.id
                }
            })
                .then(res => {
                    // Filter out items already selected in data.items
                    const selectedBarcodes = new Set(data.items.map(i => i.barcode));
                    const available = (res.data || []).filter(item => !selectedBarcodes.has(item.barcode));
                    setAvailableStockItems(available);
                })
                .catch(err => console.error(err));
        }, 300);
        return () => clearTimeout(timer);
    }, [data.lot_number, challan.type, data.items.length]);

    // Stitching lookup and converter states
    const [cuttingNumbers, setCuttingNumbers] = useState([]);
    const [converter, setConverter] = useState({
        barcode: '',
        color: '',
        quantity: '', // meters
        rate: '', // Cloth Rate
        job_rate: '', // Per-item job rate
        wastage: '',
        unit: 'HISOFT', // Brand default
        size: '', size_qty: '',
        fabric: '',
        supplier_name: '',
        discount2: '',
        lot_number: '',
    });
    const [isStitchEditing, setIsStitchEditing] = useState(false);
    const [stitchEditIdx, setStitchEditIdx] = useState(-1);

    // Fetch cutting / rec-cutting / rec-stitching numbers on Challan No change
    useEffect(() => {
        if (!['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) || !data.lot_number) {
            setCuttingNumbers([]);
            return;
        }
        let endpoint = '';
        if (challan.type === 'stitching') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-cutting-numbers');
        } else if (challan.type === 'rec_cutting') {
            endpoint = route('manufacturing.stock-challans.lookup.cutting-numbers');
        } else if (challan.type === 'rec_stitching') {
            endpoint = route('manufacturing.stock-challans.lookup.stitching-numbers');
        } else if (challan.type === 'pressing') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-stitching-numbers');
        } else if (challan.type === 'rec_pressing') {
            endpoint = route('manufacturing.stock-challans.lookup.pressing-numbers');
        } else if (challan.type === 'packing') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-pressing-numbers');
        } else if (challan.type === 'rec_packing') {
            endpoint = route('manufacturing.stock-challans.lookup.packing-numbers');
        }

        axios.get(endpoint, {
            params: { 
                challan_number: data.lot_number,
                exclude_challan_id: challan.id 
            }
        })
            .then(res => {
                setCuttingNumbers(res.data || []);
            })
            .catch(err => console.error(err));
    }, [data.lot_number, challan.type]);

    // Fetch stock items for predecessor stage on lot_number & purchase_number change
    useEffect(() => {
        if (!['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) || !data.lot_number || !data.purchase_number) {
            setAvailableStockItems([]);
            return;
        }
        let endpoint = '';
        let paramName = '';
        if (challan.type === 'stitching') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-cutting-stock-for-stitching');
            paramName = 'rec_cutting_number';
        } else if (challan.type === 'rec_cutting') {
            endpoint = route('manufacturing.stock-challans.lookup.cutting-stock-for-rec-cutting');
            paramName = 'cutting_number';
        } else if (challan.type === 'rec_stitching') {
            endpoint = route('manufacturing.stock-challans.lookup.stitching-stock-for-rec-stitching');
            paramName = 'stitching_number';
        } else if (challan.type === 'pressing') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-stitching-stock-for-pressing');
            paramName = 'rec_stitching_number';
        } else if (challan.type === 'rec_pressing') {
            endpoint = route('manufacturing.stock-challans.lookup.pressing-stock-for-rec-pressing');
            paramName = 'pressing_number';
        } else if (challan.type === 'packing') {
            endpoint = route('manufacturing.stock-challans.lookup.rec-pressing-stock-for-packing');
            paramName = 'rec_pressing_number';
        } else if (challan.type === 'rec_packing') {
            endpoint = route('manufacturing.stock-challans.lookup.packing-stock-for-rec-packing');
            paramName = 'packing_number';
        }

        const timer = setTimeout(() => {
            axios.get(endpoint, {
                params: {
                    challan_number: data.lot_number,
                    [paramName]: data.purchase_number,
                    exclude_challan_id: challan.id
                }
            })
                .then(res => {
                    // Filter out items already selected in left table (for sizes, check barcode + size)
                    const selectedBarcodes = new Set(data.items.map(i => i.barcode + (i.size ? '_' + i.size : '')));
                    const available = (res.data || []).filter(item => !selectedBarcodes.has(item.barcode + (item.size ? '_' + item.size : '')));
                    setAvailableStockItems(available);
                    if (res.data && res.data.length > 0) {
                        const first = res.data[0];
                        setData(prev => ({
                            ...prev,
                            fabric: first.fabric || '',
                            supplier_name: first.supplier_name || ''
                        }));
                    }
                })
                .catch(err => console.error(err));
        }, 300);
        return () => clearTimeout(timer);
    }, [data.lot_number, data.purchase_number, challan.type, data.items.length]);

    // Stitching Converter Search
    const handleStitchBarcodeSearch = (barcodeVal) => {
        const code = barcodeVal.trim();
        if (!code) return;

        const found = availableStockItems.find(i => i.barcode === code);
        if (found) {
            setConverter(prev => ({
                ...prev,
                barcode: found.barcode,
                color: found.color,
                quantity: found.quantity,
                rate: found.rate, // Cloth Rate
                fabric: found.fabric,
                supplier_name: found.supplier_name,
                discount2: found.cutting_no,
                lot_number: found.challan_no,
                size: '', size_qty: '',
                wastage: found.wastage !== undefined ? String(found.wastage) : '',
            }));
            // Focus wastage field
            setTimeout(() => {
                const el = document.getElementById('stitch-wastage-input');
                if (el) el.focus();
            }, 50);
        } else {
            const alreadySelected = data.items.some(i => i.barcode === code);
            if (alreadySelected) {
                alert(`Barcode ${code} is already in the selected list (left table).`);
            } else {
                const predecessorStageLabels = {
                    rec_cutting: 'cutting',
                    stitching: 'received cutting',
                    rec_stitching: 'stitching',
                    pressing: 'received stitching',
                    rec_pressing: 'pressing',
                    packing: 'received pressing',
                    rec_packing: 'packing',
                };
                const predLabel = predecessorStageLabels[challan.type] || 'predecessor';
                alert(`Barcode ${code} not found in available ${predLabel} stock.`);
            }
        }
    };

    // Stitching Converter Add / Save
    const handleStitchAddToList = () => {
        if (!converter.barcode) {
            alert('Please select or search a valid barcode.');
            return;
        }

        const sizeQty = parseFloat(converter.size_qty) || 0;
        if (!converter.size) {
            alert('Please select a size.');
            return;
        }
        if (sizeQty <= 0) {
            alert('Please enter a valid quantity.');
            return;
        }

        const newItem = {
            barcode: converter.barcode,
            color: converter.color,
            quantity: parseFloat(converter.quantity) || 0, // meters
            rate: parseFloat(converter.rate) || 0, // Cloth Rate
            job_rate: parseFloat(converter.job_rate) || 0, // Per-item job rate
            wastage: parseFloat(converter.wastage) || 0,
            unit: converter.unit || 'HISOFT', // Brand
            sizes: { [converter.size]: sizeQty }, // Keep 'sizes' for backend compatibility
            total_qty: sizeQty,
            size: converter.size,
            size_qty: sizeQty,
            fabric: converter.fabric,
            supplier_name: converter.supplier_name,
            discount2: converter.discount2,
            lot_number: converter.lot_number,
        };

        if (isStitchEditing && stitchEditIdx !== -1) {
            // Replace item in list
            const newItems = [...data.items];
            newItems[stitchEditIdx] = newItem;
            setData('items', newItems);
            setIsStitchEditing(false);
            setStitchEditIdx(-1);
        } else {
            // Add new item to list
            setData('items', [...data.items, newItem]);
        }

        // For receiving multiple sizes from a single roll, we do NOT remove it from availableStockItems.
        // setAvailableStockItems(prev => prev.filter(i => i.barcode !== converter.barcode));

        // Reset only size and size_qty so user can add more sizes for the same barcode
        setConverter(prev => ({
            ...prev,
            size: '',
            size_qty: '',
        }));

        // Focus size dropdown again to easily add multiple sizes
        setTimeout(() => {
            const el = document.getElementById('stitch-size-select');
            if (el) el.focus();
        }, 50);
    };

    // Stitching Remove Roll
    const handleStitchRemove = (item, idx) => {
        setData('items', data.items.filter((_, i) => i !== idx));
        setAvailableStockItems(prev => [...prev, {
            barcode: item.barcode,
            color: item.color,
            quantity: item.quantity,
            rate: item.rate, // Cloth Rate
            fabric: item.fabric,
            supplier_name: item.supplier_name,
            cutting_no: item.discount2,
            challan_no: item.lot_number,
        }]);
    };

    // Stitching Edit Roll (loads back to converter)
    const handleStitchEdit = (item, idx) => {
        setConverter({
            barcode: item.barcode,
            color: item.color,
            quantity: item.quantity,
            rate: item.rate,
            job_rate: item.job_rate || '',
            wastage: item.wastage,
            unit: item.unit || 'HISOFT',
            size: item.size || Object.keys(item.sizes || {})[0] || '',
            size_qty: item.size_qty || Object.values(item.sizes || {})[0] || '',
            fabric: item.fabric,
            supplier_name: item.supplier_name,
            discount2: item.discount2,
            lot_number: item.lot_number,
        });
        setIsStitchEditing(true);
        setStitchEditIdx(idx);

        // Remove from left table items temporarily
        // setData('items', data.items.filter((_, i) => i !== idx));

        // Add back to available stock items so it's queryable
        setAvailableStockItems(prev => [...prev, {
            barcode: item.barcode,
            color: item.color,
            quantity: item.quantity,
            rate: item.rate,
            fabric: item.fabric,
            supplier_name: item.supplier_name,
            cutting_no: item.discount2,
            challan_no: item.lot_number,
        }]);
    };

    const handleLotNumberChange = (val) => {
        setData(prev => ({
            ...prev,
            lot_number: val,
            items: [] // clear selected items when lot number changes
        }));
    };

    const handleBarcodeSubmit = (e) => {
        e.preventDefault();
        const code = barcodeInput.trim();
        if (!code) return;

        const foundIdx = availableStockItems.findIndex(i => i.barcode === code);
        if (foundIdx !== -1) {
            const item = availableStockItems[foundIdx];

            // Move item from available to selected
            setAvailableStockItems(prev => prev.filter((_, idx) => idx !== foundIdx));
            setData('items', [...data.items, {
                product_name: item.product_name || '',
                color: item.color,
                size: item.size || '',
                quantity: item.quantity,
                rate: item.rate,
                barcode: item.barcode,
                fabric: item.fabric,
                supplier_name: item.supplier_name,
                stock_no: item.stock_no,
                challan_no: item.challan_no
            }]);
            setBarcodeInput('');
        } else {
            const alreadySelected = data.items.some(i => i.barcode === code);
            if (alreadySelected) {
                alert(`Barcode ${code} is already selected for cutting.`);
            } else {
                alert(`Barcode ${code} not found in available stock for this challan.`);
            }
        }
    };

    const handleSelectRow = (item, idx) => {
        setAvailableStockItems(prev => prev.filter((_, i) => i !== idx));
        setData('items', [...data.items, {
            product_name: item.product_name || '',
            color: item.color,
            size: item.size || '',
            quantity: item.quantity,
            rate: item.rate,
            barcode: item.barcode,
            fabric: item.fabric,
            supplier_name: item.supplier_name,
            stock_no: item.stock_no,
            challan_no: item.challan_no
        }]);
    };

    const handleRemoveRow = (item, idx) => {
        setData('items', data.items.filter((_, i) => i !== idx));
        setAvailableStockItems(prev => [...prev, {
            id: item.id,
            barcode: item.barcode,
            color: item.color,
            quantity: item.quantity,
            rate: item.rate,
            fabric: item.fabric || '',
            supplier_name: item.supplier_name || '',
            stock_no: item.stock_no || '',
            challan_no: item.challan_no || '',
            product_name: item.product_name || '',
            size: item.size || '',
        }]);
    };

    // Calculate totals for cutting
    const selectedTotalMtr = challan.type === 'cutting' ? data.items.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0) : 0;
    const selectedTotalAmt = challan.type === 'cutting' ? data.items.reduce((sum, item) => sum + ((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)), 0) : 0;

    const availableTotalMtr = challan.type === 'cutting' ? availableStockItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0) : 0;
    const availableTotalAmt = challan.type === 'cutting' ? availableStockItems.reduce((sum, item) => sum + ((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)), 0) : 0;

    // Calculate totals for stitching/pressing/packing stages
    const leftTotalMtr = ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? data.items.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0) : 0;
    const leftTotalQty = ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? data.items.reduce((sum, item) => sum + (parseFloat(item.total_qty) || 0), 0) : 0;
    const avgMtrPerPc = leftTotalQty > 0 ? (leftTotalMtr / leftTotalQty) : 0;
    // totalJobAmount is now per-item: sum of (item.total_qty × item.job_rate)
    const totalJobAmount = data.items.reduce((sum, item) => sum + ((parseFloat(item.total_qty) || 0) * (parseFloat(item.job_rate) || 0)), 0);

    const overallClothRate = leftTotalQty > 0 ? (data.items.reduce((sum, item) => sum + (parseFloat(item.total_qty) || 0) * (parseFloat(item.rate) || 0), 0) / leftTotalQty) : 0;
    const overallCostPiece = leftTotalQty > 0 ? (data.items.reduce((sum, item) => {
        const pcs = parseFloat(item.total_qty) || 0;
        const mtr = parseFloat(item.quantity) || 0;
        const avgM = pcs > 0 ? mtr / pcs : 0;
        const clothR = parseFloat(item.rate) || 0;
        const jobR = parseFloat(item.job_rate) || 0;
        return sum + pcs * (avgM * clothR + jobR);
    }, 0) / leftTotalQty) : 0;

    const rightTotalMtr = ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? availableStockItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0) : 0;
    const rightTotalAmt = ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? availableStockItems.reduce((sum, item) => sum + ((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)), 0) : 0;

    const getAccountTypeKeyword = (stageType) => {
        if (['cutting', 'rec_cutting'].includes(stageType)) return 'cut';
        if (['stitching', 'rec_stitching'].includes(stageType)) return 'stich';
        if (['pressing', 'rec_pressing'].includes(stageType)) return 'press';
        if (['packing', 'rec_packing'].includes(stageType)) return 'pack';
        return null;
    };

    const matchesAccountType = (acc, stageType) => {
        const typeName = acc.account_type?.name?.toLowerCase() || '';
        if (['cutting', 'rec_cutting'].includes(stageType)) {
            return typeName.includes('cutting') || typeName.includes('cut') || typeName.includes('master');
        }
        if (['stitching', 'rec_stitching'].includes(stageType)) {
            return typeName.includes('stitching') || typeName.includes('stitch') || typeName.includes('stich') || typeName.includes('tailor') || typeName.includes('karigar');
        }
        if (['pressing', 'rec_pressing'].includes(stageType)) {
            return typeName.includes('pressing') || typeName.includes('press');
        }
        if (['packing', 'rec_packing'].includes(stageType)) {
            return typeName.includes('packing') || typeName.includes('pack');
        }
        return false;
    };

    // Derived fields from first available stock item (Fabric, Supplier, Rate) for display
    const firstStockItem = availableStockItems[0] || data.items[0] || null;
    const refFabric = firstStockItem ? firstStockItem.fabric : '';
    const refSupplier = firstStockItem ? firstStockItem.supplier_name : '';
    const refRate = firstStockItem ? firstStockItem.rate : '';
    const refStockNo = firstStockItem ? firstStockItem.stock_no : '';

    const totalQty = challan.type === 'ready' ? (data.items ? data.items.length : 0) : data.items.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0);
    const totalAmt = challan.type === 'ready' ? (totalQty * (parseFloat(data.rate) || 0)) : data.items.reduce((sum, item) => {
        const qty = parseFloat(item.quantity) || 0;
        const rate = challan.type === 'cloth' ? (parseFloat(data.rate) || 0) : (parseFloat(item.rate) || 0);
        return sum + qty * rate;
    }, 0);

    const totalFinishedQty = readyFinishedItems.reduce((sum, row) => sum + (parseFloat(row.total_qty) || 0), 0);

    const addItem = () => {
        setData('items', [...data.items, { product_name: '', color: '', size: '', quantity: challan.type === 'cloth' ? 1 : '', rate: '', barcode: '' }]);
    };

    const removeItem = (index) => {
        if (data.items.length <= 1) return;
        setData('items', data.items.filter((_, i) => i !== index));
    };

    const updateItem = (index, field, value) => {
        const newItems = [...data.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setData('items', newItems);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let finalItems = (data.items || []).map(item => ({
            ...item,
            barcode: item.barcode ? String(item.barcode) : null
        }));
        let payload = {
            ...data,
            items: finalItems
        };

        if (challan.type === 'cutting') {
            payload.fabric = refFabric;
            payload.supplier_name = refSupplier;
            payload.rate = data.rate; // Save cutting master's rate!
            payload.quantity = selectedTotalMtr;
            payload.amount = selectedTotalAmt;
            payload.challan_number = refStockNo ? String(refStockNo) : '';
            payload.lot_number = data.lot_number;
        } else if (challan.type === 'rec_cutting') {
            if (data.items.length === 0) {
                const typeNames = {
                    rec_cutting: 'received cutting',
                    rec_pressing: 'received pressing',
                    rec_packing: 'received packing'
                };
                alert(`Please add at least one roll to the ${typeNames[challan.type] || challan.type} work list (left table).`);
                return;
            }
            payload.rate = data.rate;
            payload.length = data.length;
        } else if (['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)) {
            // Build items directly from Right Table
            finalItems = availableStockItems
                .filter(row => {
                    const qty = row.issue_qty !== undefined ? parseFloat(row.issue_qty) : parseFloat(row.pcs);
                    return qty > 0;
                })
                .map(row => {
                    const qty = row.issue_qty !== undefined ? parseFloat(row.issue_qty) : parseFloat(row.pcs);
                    const avgMtr = parseFloat(row.quantity) / parseFloat(row.pcs);
                    return {
                        barcode: row.barcode,
                        color: row.color,
                        quantity: avgMtr * qty, // meters
                        rate: row.rate,
                        job_rate: parseFloat(data.rate) || 0,
                        wastage: parseFloat(row.wastage) || 0,
                        unit: 'HISOFT',
                        sizes: { [row.size]: qty },
                        total_qty: qty,
                        size: row.size,
                        size_qty: qty,
                        fabric: row.fabric,
                        supplier_name: row.supplier_name,
                        discount2: row.cutting_no,
                        lot_number: row.challan_no,
                        id: row.id || null, // preserve ID if editing existing row?
                    };
                });

            if (finalItems.length === 0) {
                alert(`Please enter Issue Pcs > 0 for at least one item.`);
                return;
            }
            payload.items = finalItems;
            payload.rate = data.rate;
            payload.length = data.length;
        } else if (challan.type === 'ready') {
            if (!data.items || data.items.length === 0) {
                alert('Please enter a Challan No and select a Stitch No to populate garments.');
                return;
            }
            payload.items = finalItems;
            payload.rate = data.rate;
        } else if (challan.type === 'cloth') {
            finalItems = finalItems.map(item => ({
                ...item,
                rate: data.rate
            }));
            payload.items = finalItems;
            payload.rate = data.rate;
        } else {
            payload.rate = data.mrp;
        }

        router.put(route('manufacturing.stock-challans.update', challan.id), payload, {
            onError: (errs) => {
                setError(errs);
            }
        });
    };

    return (
        <AuthenticatedLayout
            title={`Edit ${typeLabel}`}
            header={
                <div className="flex items-center gap-3">
                    <Link
                        href={route('manufacturing.stock-challans.show', challan.id)}
                        className="p-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <div>
                        <h2 className="text-xl font-bold text-white">Edit {typeLabel}</h2>
                        <p className="text-sm text-gray-500">Entry #{challan.purchase_number || challan.id}</p>
                    </div>
                </div>
            }
        >
            <Head title={`Edit ${typeLabel}`} />

            <form onSubmit={handleSubmit} className={['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? 'space-y-3' : 'space-y-6'}>
                {/* Header fields */}
                <div className={`bg-gray-800/50 rounded-xl border border-gray-700/50 backdrop-blur-sm ${(challan.type === 'cutting' || challan.type === 'cloth') ? 'p-4' :
                        ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? 'p-3' : 'p-6'
                    }`}>
                    <h3 className={`text-xs font-semibold text-gray-400 uppercase tracking-wider ${(challan.type === 'cutting' || challan.type === 'cloth') ? 'mb-2' :
                            ['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? 'mb-2' : 'mb-4'
                        }`}>
                        {['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? `${typeLabel} Details` : challan.type === 'cutting' ? 'Issue to Cutting Details' : 'Challan Details'}
                    </h3>
                    {['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? (
                        <div className="grid grid-cols-2 md:grid-cols-9 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">
                                    {(() => {
                                        const labels = {
                                            stitching: 'Stitch No (Auto) *',
                                            rec_cutting: 'Recv Cut No (Auto) *',
                                            rec_stitching: 'Recv Stitch No (Auto) *',
                                            pressing: 'Press No (Auto) *',
                                            rec_pressing: 'Recv Press No (Auto) *',
                                            packing: 'Pack No (Auto) *',
                                            rec_packing: 'Recv Pack No (Auto) *'
                                        };
                                        return labels[challan.type] || 'Challan No *';
                                    })()}
                                </label>
                                <input
                                    type="text"
                                    value={data.challan_number}
                                    onChange={(e) => setData('challan_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-mono font-bold"
                                    required
                                />
                                {errors.challan_number && <p className="text-xs text-red-400 mt-1">{errors.challan_number}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">
                                    {challan.type === 'stitching' ? 'Stitch Date *' : challan.type === 'pressing' ? 'Press Date *' : challan.type === 'packing' ? 'Pack Date *' : 'Recv Date *'}
                                </label>
                                <input
                                    type="date"
                                    value={data.challan_date}
                                    onChange={(e) => setData('challan_date', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold"
                                    required
                                />
                                {errors.challan_date && <p className="text-xs text-red-400 mt-1">{errors.challan_date}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">Challan No (4-digit) *</label>
                                <input
                                    type="text"
                                    list="pending-challans-list"
                                    value={data.lot_number}
                                    onChange={(e) => handleLotNumberChange(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-bold text-indigo-300"
                                    placeholder="Enter or select Challan No"
                                    required
                                />
                                {errors.lot_number && <p className="text-xs text-red-400 mt-1">{errors.lot_number}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">
                                    {(() => {
                                        const labels = {
                                            rec_cutting: 'Cutting No *',
                                            stitching: 'Recv Cut No *',
                                            rec_stitching: 'Stitch No *',
                                            pressing: 'Recv Stitch No *',
                                            rec_pressing: 'Press No *',
                                            packing: 'Recv Press No *',
                                            rec_packing: 'Pack No *'
                                        };
                                        return labels[challan.type] || 'Predecessor No *';
                                    })()}
                                </label>
                                <select
                                    value={data.purchase_number}
                                    onChange={(e) => setData('purchase_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-bold text-indigo-300"
                                    required
                                >
                                    <option value="">
                                        {(() => {
                                            const labels = {
                                                rec_cutting: 'Select Cutting No...',
                                                stitching: 'Select Recv Cut No...',
                                                rec_stitching: 'Select Stitch No...',
                                                pressing: 'Select Recv Stitch No...',
                                                rec_pressing: 'Select Press No...',
                                                packing: 'Select Recv Press No...',
                                                rec_packing: 'Select Pack No...'
                                            };
                                            return labels[challan.type] || 'Select Predecessor No...';
                                        })()}
                                    </option>
                                    {cuttingNumbers.map((num) => (
                                        <option key={num} value={num}>
                                            {num}
                                        </option>
                                    ))}
                                </select>
                                {errors.purchase_number && <p className="text-xs text-red-400 mt-1">{errors.purchase_number}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">
                                    {(() => {
                                        const labels = {
                                            stitching: 'Job Rate *',
                                            rec_cutting: 'Cut Rate *',
                                            rec_stitching: 'Stitch Rate *',
                                            pressing: 'Press Rate *',
                                            rec_pressing: 'Pressed Rate *',
                                            packing: 'Pack Rate *',
                                            rec_packing: 'Packed Rate *'
                                        };
                                        return labels[challan.type] || 'Rate *';
                                    })()}
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.rate}
                                    onChange={(e) => setData('rate', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-mono font-bold text-emerald-400"
                                    placeholder="0.00"
                                    required
                                />
                                {errors.rate && <p className="text-xs text-red-400 mt-1">{errors.rate}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">
                                    {getPersonnelLabel(challan.type)} *
                                </label>
                                {getAccountTypeKeyword(challan.type) ? (
                                    <select
                                        value={data.issued_to}
                                        onChange={(e) => {
                                            const name = e.target.value;
                                            const acc = accounts.find(a => a.name === name);
                                            setData(prev => ({
                                                ...prev,
                                                issued_to: name,
                                                rate: acc ? (acc.rate || '') : ''
                                            }));
                                        }}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold text-indigo-300"
                                        required
                                    >
                                        <option value="">Select...</option>
                                        {(accounts || [])
                                            .filter(acc => matchesAccountType(acc, challan.type))
                                            .map((acc) => (
                                                <option key={acc.id} value={acc.name}>
                                                    {acc.name} ({acc.account_number})
                                                </option>
                                            ))
                                        }
                                    </select>
                                ) : (
                                    <input
                                        type="text"
                                        value={data.issued_to}
                                        onChange={(e) => setData('issued_to', e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold"
                                        placeholder={`Enter ${getPersonnelLabel(challan.type)}`}
                                    />
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Fabric</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.fabric || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">Fit *</label>
                                <select
                                    value={data.length}
                                    onChange={(e) => setData('length', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold"
                                    required
                                >
                                    <option value="">Select Fit...</option>
                                    <option value="Regular">Regular</option>
                                    <option value="Ancal">Ancal</option>
                                    <option value="Cargo">Cargo</option>
                                    <option value="Polo">Polo</option>
                                </select>
                                {errors.length && <p className="text-xs text-red-400 mt-1">{errors.length}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Supplier</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.supplier_name || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                        </div>
                    ) : challan.type === 'cutting' ? (
                        <div className="grid grid-cols-2 md:grid-cols-9 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Cutting No *</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.purchase_number}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-500 font-mono text-center focus:outline-none font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Cutting Date *</label>
                                <input
                                    type="date"
                                    value={data.challan_date}
                                    onChange={(e) => setData('challan_date', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold"
                                    required
                                />
                                {errors.challan_date && <p className="text-xs text-red-400 mt-1">{errors.challan_date}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Challan No *</label>
                                <input
                                    type="text"
                                    value={data.lot_number}
                                    onChange={(e) => handleLotNumberChange(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold text-indigo-400"
                                    placeholder="Enter Challan No"
                                    required
                                />
                                {errors.lot_number && <p className="text-xs text-red-400 mt-1">{errors.lot_number}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Stock No</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={refStockNo || data.challan_number || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">Account Master *</label>
                                <select
                                    value={data.issued_to}
                                    onChange={(e) => {
                                        const name = e.target.value;
                                        const acc = accounts.find(a => a.name === name);
                                        setData(prev => ({
                                            ...prev,
                                            issued_to: name,
                                            rate: acc ? (acc.rate || '') : ''
                                        }));
                                    }}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold text-indigo-300"
                                    required
                                >
                                    <option value="">Select Master...</option>
                                    {(accounts || [])
                                        .filter(acc => acc.account_type?.name?.toLowerCase().includes('cutting'))
                                        .map((acc) => (
                                            <option key={acc.id} value={acc.name}>
                                                {acc.name} ({acc.account_number})
                                            </option>
                                        ))
                                    }
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Fabric</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={refFabric || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Supplier</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={refSupplier || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Rate</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={refRate ? `₹${parseFloat(refRate).toFixed(2)}` : '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-emerald-450">Cutting Rate *</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.rate}
                                    onChange={(e) => setData('rate', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-mono font-bold text-emerald-400"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                        </div>
                    ) : challan.type === 'ready' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">SReadyNo (Auto) *</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.purchase_number}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none font-mono font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold">Date *</label>
                                <input
                                    type="date"
                                    value={data.challan_date}
                                    onChange={(e) => setData('challan_date', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-semibold"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">Challan No *</label>
                                <input
                                    type="text"
                                    list="pending-challans-list"
                                    value={data.lot_number}
                                    onChange={(e) => handleLotNumberChange(e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-bold text-indigo-300"
                                    placeholder="Enter Challan No"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">Serial No / Recv Press No *</label>
                                <select
                                    value={data.challan_number}
                                    onChange={(e) => setData('challan_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-bold text-indigo-300"
                                    required
                                >
                                    <option value="">Select Recv Packed No...</option>
                                    {readyStitchNumbers.map((num) => (
                                        <option key={num} value={num}>
                                            {num}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-indigo-400">Design No *</label>
                                <input
                                    type="text"
                                    value={data.design_number}
                                    onChange={(e) => setData('design_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-bold text-indigo-300"
                                    placeholder="Enter Design No"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1 font-bold text-emerald-400">MRP *</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.mrp}
                                    onChange={(e) => setData('mrp', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all font-mono font-bold text-emerald-400"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">J. RATE</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.rate ? `₹${parseFloat(data.rate).toFixed(2)}` : '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none font-mono"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Fabric</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.fabric || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Fit</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.length || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">BRAND</label>
                                <input
                                    type="text"
                                    readOnly
                                    value={data.supplier_name || '—'}
                                    className="w-full px-3 py-2 bg-gray-900/30 border border-gray-700/30 rounded-lg text-sm text-gray-400 focus:outline-none font-bold"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className={`grid grid-cols-2 gap-3 ${challan.type === 'cloth' ? 'md:grid-cols-8' : 'md:grid-cols-4'}`}>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Date *</label>
                                <input
                                    type="date"
                                    value={data.challan_date}
                                    onChange={(e) => setData('challan_date', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                />
                                {errors.challan_date && <p className="text-xs text-red-400 mt-1">{errors.challan_date}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Stock-In No</label>
                                <input
                                    type="text"
                                    value={data.challan_number}
                                    onChange={(e) => setData('challan_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    placeholder="Auto / Manual"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Challan No</label>
                                <input
                                    type="text"
                                    list="pending-challans-list"
                                    value={data.lot_number}
                                    onChange={(e) => setData('lot_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    placeholder="Enter or select Challan No"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Design No</label>
                                <input
                                    type="text"
                                    value={data.design_number}
                                    onChange={(e) => setData('design_number', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Fabric</label>
                                <input
                                    type="text"
                                    list="fabrics-list"
                                    value={data.fabric}
                                    onChange={(e) => setData('fabric', e.target.value)}
                                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    placeholder="Type or select fabric..."
                                />
                                <datalist id="fabrics-list">
                                    {(fabrics || []).map((fab, idx) => (
                                        <option key={idx} value={fab} />
                                    ))}
                                </datalist>
                            </div>
                            {challan.type === 'cloth' || challan.type === 'ready' ? (
                                <>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">MRP</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.mrp}
                                            onChange={(e) => setData('mrp', e.target.value)}
                                            className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                        />
                                        {errors.mrp && <p className="text-xs text-red-400 mt-1">{errors.mrp}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">
                                            {challan.type === 'ready' ? 'Job Rate *' : 'Rate *'}
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.rate}
                                            onChange={(e) => setData('rate', e.target.value)}
                                            className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                            required
                                        />
                                        {errors.rate && <p className="text-xs text-red-400 mt-1">{errors.rate}</p>}
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">MRP / Rate</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={data.mrp}
                                        onChange={(e) => setData('mrp', e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    />
                                </div>
                            )}
                            {challan.type === 'cloth' ? (
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Supplier</label>
                                    <input
                                        type="text"
                                        list="suppliers-list"
                                        value={data.supplier_name}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            const matchedAccount = accounts.find(a => a.name === val);
                                            setData(prev => ({
                                                ...prev,
                                                supplier_name: val,
                                                customer_id: matchedAccount ? matchedAccount.id : ''
                                            }));
                                        }}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                        placeholder="Type or select supplier..."
                                    />
                                    <datalist id="suppliers-list">
                                        {(suppliers || []).map((sup, idx) => (
                                            <option key={idx} value={sup} />
                                        ))}
                                    </datalist>
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Supplier</label>
                                    <select
                                        value={data.customer_id}
                                        onChange={(e) => {
                                            setData('customer_id', e.target.value);
                                            const account = accounts.find(a => a.id == e.target.value);
                                            if (account) setData('supplier_name', account.name);
                                        }}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    >
                                        <option value="">Select account...</option>
                                        {accounts.map((acc) => (
                                            <option key={acc.id} value={acc.id}>
                                                {acc.name} ({acc.account_number})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            {challan.type !== 'cloth' && challan.type !== 'ready' && (
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Issued To</label>
                                    <input
                                        type="text"
                                        value={data.issued_to}
                                        onChange={(e) => setData('issued_to', e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Line Items section (Matrix for ready, dual-table for cutting, List for cloth/others) */}
                {['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? (
                    <div className="space-y-6">
                        {/* Barcode Converter subform */}
                        {challan.type === 'rec_cutting' && (
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm space-y-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                    {(() => {
                                        const titles = {
                                            stitching: 'Barcode Converter (Move from Received Cutting to Stitching)',
                                            rec_cutting: 'Barcode Converter (Move from Cutting Stock to Received Cutting)',
                                            rec_stitching: 'Barcode Converter (Move from Stitching Stock to Received Stitching)',
                                            pressing: 'Barcode Converter (Move from Received Stitching to Issue for Press)',
                                            rec_pressing: 'Barcode Converter (Move from Issue for Press to Receive from Pressed)',
                                            packing: 'Barcode Converter (Move from Receive from Pressed to Issue for Packing)',
                                            rec_packing: 'Barcode Converter (Move from Issue for Packing to Receive from Packed)'
                                        };
                                        return titles[challan.type] || 'Barcode Converter';
                                    })()}
                                </h3>

                                {/* Single-line: all inputs + Brand + Rate + Total + action buttons */}
                                <div className="flex flex-nowrap gap-1.5 items-end w-full">
                                    <div className="flex-[2] min-w-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Barcode</label>
                                        <input
                                            type="text"
                                            id="stitch-barcode-input"
                                            value={converter.barcode}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                setConverter(prev => ({ ...prev, barcode: val }));
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    handleStitchBarcodeSearch(converter.barcode);
                                                }
                                            }}
                                            placeholder="Scan"
                                            className="w-full px-1.5 py-0.5 bg-gray-950 border border-gray-700/60 rounded text-xs text-white font-mono font-bold focus:ring-1 focus:ring-indigo-500"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Color</label>
                                        <input type="text" readOnly value={converter.color}
                                            className="w-full px-1 py-0.5 bg-gray-900/30 border border-gray-700/30 rounded text-xs text-gray-400 text-center font-bold" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Mtrs</label>
                                        <input type="text" readOnly value={converter.quantity}
                                            className="w-full px-1 py-0.5 bg-gray-900/30 border border-gray-700/30 rounded text-xs text-gray-400 text-right font-mono" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <label className="block text-[9px] font-bold text-indigo-400 uppercase mb-0.5">Wstg</label>
                                        <input type="number" id="stitch-wastage-input" step="0.01" value={converter.wastage}
                                            onChange={(e) => setConverter(prev => ({ ...prev, wastage: e.target.value }))}
                                            className="w-full px-1 py-0.5 bg-gray-950 border border-gray-700 rounded text-xs text-white font-mono text-right focus:ring-1 focus:ring-indigo-500 font-bold"
                                            placeholder="0.00" />
                                    </div>

                                    {/* Size Dropdown & Qty */}
                                    <div className="flex-1 min-w-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Size</label>
                                        <select id="stitch-size-select" value={converter.size} onChange={e => setConverter(prev => ({ ...prev, size: e.target.value }))}
                                            className="w-full px-1 py-0.5 bg-gray-950 border border-gray-700 rounded text-xs text-white font-mono focus:ring-1 focus:ring-indigo-500">
                                            <option value="">Select</option>
                                            {SIZES.map(sz => (
                                                <option key={sz} value={sz}>{sz}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Qty</label>
                                        <input type="number" value={converter.size_qty} onChange={e => setConverter(prev => ({ ...prev, size_qty: e.target.value }))}
                                            className="w-full px-1 py-0.5 bg-gray-950 border border-gray-700 rounded text-xs text-white text-right font-mono focus:ring-1 focus:ring-indigo-500 font-bold" placeholder="0" />
                                    </div>

                                    {/* Separator */}
                                    <div className="w-px h-8 bg-gray-700/50 self-end mb-0.5 flex-shrink-0" />

                                    {/* Brand */}
                                    <div className="flex-shrink-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Brand</label>
                                        <div className="flex gap-1 items-center">
                                            <label className="inline-flex items-center gap-0.5 text-[10px] text-gray-300 cursor-pointer">
                                                <input type="radio" name="brand" value="HISOFT"
                                                    checked={converter.unit === 'HISOFT'}
                                                    onChange={(e) => setConverter(prev => ({ ...prev, unit: e.target.value }))}
                                                    className="text-indigo-600 bg-gray-900 border-gray-700 w-3 h-3" />
                                                <span className="font-bold">M8</span>
                                            </label>
                                            <label className="inline-flex items-center gap-0.5 text-[10px] text-gray-300 cursor-pointer">
                                                <input type="radio" name="brand" value="MOTIV-8"
                                                    checked={converter.unit === 'MOTIV-8'}
                                                    onChange={(e) => setConverter(prev => ({ ...prev, unit: e.target.value }))}
                                                    className="text-indigo-600 bg-gray-900 border-gray-700 w-3 h-3" />
                                                <span className="font-bold">MV8</span>
                                            </label>
                                        </div>
                                    </div>

                                    {/* Cloth Rate (readonly) */}
                                    <div className="flex-shrink-0 w-14">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Cloth₹</label>
                                        <input type="number" value={converter.rate}
                                            onChange={(e) => setConverter(prev => ({ ...prev, rate: e.target.value }))}
                                            className="w-full px-1 py-0.5 bg-gray-900/30 border border-gray-700/30 rounded text-xs text-gray-400 font-mono text-right" />
                                    </div>

                                    {/* Per-item Job Rate */}
                                    <div className="flex-shrink-0 w-16">
                                        <label className="block text-[9px] font-bold text-emerald-400 uppercase mb-0.5">
                                            {(() => {
                                                const labels = { stitching: 'Job₹', rec_cutting: 'Cut₹', rec_stitching: 'Stch₹', pressing: 'Press₹', rec_pressing: 'Prs₹', packing: 'Pack₹', rec_packing: 'Pkd₹' };
                                                return labels[challan.type] || 'Rate₹';
                                            })()}
                                        </label>
                                        <input type="number" step="0.01" value={converter.job_rate}
                                            onChange={(e) => setConverter(prev => ({ ...prev, job_rate: e.target.value }))}
                                            className="w-full px-1 py-0.5 bg-gray-950 border border-emerald-700/60 rounded text-xs text-emerald-300 font-mono text-right focus:ring-1 focus:ring-emerald-500 font-bold"
                                            placeholder="0.00" />
                                    </div>

                                    {/* Total Pcs */}
                                    <div className="flex-shrink-0">
                                        <label className="block text-[9px] font-bold text-gray-500 uppercase mb-0.5">Pcs</label>
                                        <span className="inline-block font-mono text-xs font-bold text-white bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                                            {parseFloat(converter.size_qty) || 0}
                                        </span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-1 flex-shrink-0 self-end">
                                        {isStitchEditing && (
                                            <button type="button"
                                                onClick={() => {
                                                    setIsStitchEditing(false);
                                                    setStitchEditIdx(-1);
                                                    setConverter({
                                                        barcode: '', color: '', quantity: '', rate: '', job_rate: converter.job_rate, wastage: '', unit: 'HISOFT',
                                                        size: '', size_qty: '',
                                                        fabric: '', supplier_name: '', discount2: '', lot_number: ''
                                                    });
                                                }}
                                                className="px-2 py-0.5 bg-gray-700 hover:bg-gray-600 text-white rounded text-[10px] font-bold transition-all">
                                                ✕
                                            </button>
                                        )}
                                        <button type="button" onClick={handleStitchAddToList}
                                            className="px-3 py-0.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-[10px] font-bold transition-all shadow-sm">
                                            {isStitchEditing ? 'Update' : '+ List'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Dual Tables side-by-side */}
                        <div className={['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? "grid grid-cols-1 gap-6" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
                            {/* Left Table: Stitching / Rec-cutting entries */}
                            {challan.type === 'rec_cutting' && (
                                <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                            {(() => {
                                                const titles = {
                                                    stitching: 'Stitching Work List (Left Table)',
                                                    rec_cutting: 'Received Cutting Work List (Left Table)',
                                                    rec_stitching: 'Received Stitching Work List (Left Table)',
                                                    pressing: 'Pressing Work List (Left Table)',
                                                    rec_pressing: 'Received Pressed Work List (Left Table)',
                                                    packing: 'Packing Work List (Left Table)',
                                                    rec_packing: 'Received Packed Work List (Left Table)'
                                                };
                                                return titles[challan.type] || 'Work List (Left Table)';
                                            })()}
                                        </h3>
                                        <div className="overflow-x-auto max-h-[400px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                            <table className="w-full text-left text-[11px]">
                                                <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                    <tr className="border-b border-gray-700/50">
                                                        <th className="px-2 py-2 font-medium">Barcode</th>
                                                        <th className="px-1 py-2 font-medium text-center">Col</th>
                                                        <th className="px-2 py-2 text-center font-medium w-12">Size</th>
                                                        <th className="px-2 py-2 font-medium text-right">Pcs</th>
                                                        <th className="px-2 py-2 font-medium text-right">Wstg</th>
                                                        <th className="px-2 py-2 font-medium text-right text-emerald-400">Rate/Pc</th>
                                                        <th className="px-2 py-2 font-medium text-right">Amt</th>
                                                        <th className="px-2 py-2 font-medium text-right">Cost/Pc</th>
                                                        <th className="px-2 py-2 text-center w-16">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                    {data.items.length > 0 ? (
                                                        data.items.map((row, idx) => {
                                                            const rollMtrs = parseFloat(row.quantity) || 0;
                                                            const rollPcs = parseFloat(row.total_qty) || 0;
                                                            const avgM = rollPcs > 0 ? (rollMtrs / rollPcs) : 0;
                                                            const jobR = parseFloat(row.job_rate) || 0;
                                                            const costPc = (avgM * (parseFloat(row.rate) || 0)) + jobR;
                                                            const rowAmt = rollPcs * jobR;
                                                            return (
                                                                <tr key={idx} className="hover:bg-white/[0.01]">
                                                                    <td className="px-2 py-1.5 font-mono font-bold text-indigo-400">{row.barcode}</td>
                                                                    <td className="px-1 py-1.5 text-center font-bold text-indigo-300">{row.color}</td>
                                                                    <td className="px-2 py-1.5 text-center font-mono font-bold text-white">{row.size}</td>
                                                                    <td className="px-2 py-1.5 font-mono font-bold text-right text-emerald-400">{rollPcs}</td>
                                                                    <td className="px-2 py-1.5 font-mono text-right text-amber-400">{row.wastage || 0}</td>
                                                                    <td className="px-2 py-1.5 font-mono text-right font-bold text-emerald-300">₹{jobR.toFixed(2)}</td>
                                                                    <td className="px-2 py-1.5 font-mono text-right text-sky-400">₹{rowAmt.toFixed(2)}</td>
                                                                    <td className="px-2 py-1.5 font-mono text-right text-white font-bold">₹{costPc.toFixed(2)}</td>
                                                                    <td className="px-2 py-1.5 text-center flex items-center justify-center gap-1">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleStitchEdit(row, idx)}
                                                                            className="p-1 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded transition-all"
                                                                            title="Edit"
                                                                        >
                                                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                                            </svg>
                                                                        </button>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleStitchRemove(row, idx)}
                                                                            className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-all"
                                                                            title="Remove"
                                                                        >
                                                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                                            </svg>
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={SIZES.length + 6} className="py-8 text-center text-gray-500">
                                                                No rolls processed yet. Scan/use the converter above.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-700/50 flex flex-wrap justify-end gap-x-6 gap-y-2 bg-gray-900/10 text-xs">
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase">Total Mtr</p>
                                            <p className="text-base font-bold text-white font-mono">{leftTotalMtr.toFixed(2)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase">Total Qty (Pcs)</p>
                                            <p className="text-base font-bold text-white font-mono">{leftTotalQty}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase">Avg Mtr/Pcs</p>
                                            <p className="text-base font-bold text-yellow-400 font-mono">{avgMtrPerPc.toFixed(2)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase">
                                                {(() => {
                                                    const labels = {
                                                        stitching: 'Job Amount',
                                                        rec_cutting: 'Cutting Amount',
                                                        rec_stitching: 'Stitching Amount',
                                                        pressing: 'Pressing Amount',
                                                        rec_pressing: 'Pressed Amount',
                                                        packing: 'Packing Amount',
                                                        rec_packing: 'Packed Amount'
                                                    };
                                                    return labels[challan.type] || 'Amount';
                                                })()}
                                            </p>
                                            <p className="text-base font-bold text-emerald-400 font-mono">₹{totalJobAmount.toFixed(2)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 uppercase">Cost/Piece</p>
                                            <p className="text-base font-bold text-indigo-400 font-mono">₹{overallCostPiece.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Right Table: Available stock */}
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                        {(() => {
                                            const titles = {
                                                stitching: 'Available Received Cutting Rolls (Right Table)',
                                                rec_cutting: 'Available Cutting Rolls (Right Table)',
                                                rec_stitching: 'Available Stitching Rolls (Right Table)',
                                                pressing: 'Available Received Stitching Rolls (Right Table)',
                                                rec_pressing: 'Available Pressed Rolls (Right Table)',
                                                packing: 'Available Received Pressed Rolls (Right Table)',
                                                rec_packing: 'Available Packed Rolls (Right Table)'
                                            };
                                            return titles[challan.type] || 'Available Rolls (Right Table)';
                                        })()}
                                    </h3>
                                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                        <table className="w-full text-left text-xs">
                                            <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                <tr className="border-b border-gray-700/50">
                                                    <th className="px-2 py-2 font-medium">Barcode</th>
                                                    <th className="px-2 py-2 font-medium">Color</th>
                                                    {['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) && <th className="px-2 py-2 text-center font-medium text-white">Size</th>}
                                                    <th className="px-2 py-2 font-medium text-right text-sky-400">{['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) ? 'Avl Pcs' : 'Mtr / Qty'}</th>
                                                    {['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) && <th className="px-2 py-2 text-right font-medium text-emerald-400">{challan.type.startsWith('rec_') ? 'Recv Pcs' : 'Issue Pcs'}</th>}
                                                    <th className="px-2 py-2 text-right">Cloth Rate</th>
                                                    <th className="px-2 py-2 font-medium">Fabric</th>
                                                    <th className="px-2 py-2 font-medium">
                                                        {(() => {
                                                            const labels = {
                                                                stitching: 'Recv Cut No',
                                                                rec_cutting: 'Cut No',
                                                                rec_stitching: 'Stitch No',
                                                                pressing: 'Recv Stitch No',
                                                                rec_pressing: 'Press No',
                                                                packing: 'Recv Press No',
                                                                rec_packing: 'Pack No'
                                                            };
                                                            return labels[challan.type] || 'Predecessor No';
                                                        })()}
                                                    </th>
                                                    <th className="px-2 py-2 font-medium">Supplier</th>
                                                    <th className="px-2 py-2 font-medium">{getPredecessorPersonnelLabel(challan.type)}</th>
                                                    {challan.type === 'rec_cutting' && <th className="px-2 py-2 text-center w-16">Action</th>}
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {availableStockItems.length > 0 ? (
                                                    availableStockItems.map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono font-bold text-gray-300">{row.barcode}</td>
                                                            <td className="px-2 py-1.5 text-indigo-400 font-bold">{row.color}</td>
                                                            {['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) && <td className="px-2 py-1.5 text-center font-mono font-bold text-white">{row.size}</td>}
                                                            <td className="px-2 py-1.5 font-mono font-semibold text-right text-sky-400">{row.pcs !== undefined ? row.pcs : row.quantity}</td>
                                                            {['stitching', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type) && (
                                                                <td className="px-2 py-1.5 text-right">
                                                                    <input
                                                                        type="number"
                                                                        className="w-16 px-1 py-0.5 bg-gray-900 border border-emerald-500/50 rounded text-xs text-right font-mono text-emerald-400 focus:ring-1 focus:ring-emerald-500"
                                                                        value={row.issue_qty ?? (row.pcs !== undefined ? row.pcs : row.quantity)}
                                                                        onChange={(e) => {
                                                                            const val = e.target.value;
                                                                            setAvailableStockItems(prev => prev.map((r, i) => i === idx ? { ...r, issue_qty: val } : r));
                                                                        }}
                                                                        min="0"
                                                                        max={row.pcs !== undefined ? row.pcs : row.quantity}
                                                                    />
                                                                </td>
                                                            )}
                                                            <td className="px-2 py-1.5 font-mono text-right">₹{row.rate}</td>
                                                            <td className="px-2 py-1.5">{row.fabric || '—'}</td>
                                                            <td className="px-2 py-1.5 font-mono">{row.cutting_no}</td>
                                                            <td className="px-2 py-1.5 truncate max-w-[100px]">{row.supplier_name || '—'}</td>
                                                            <td className="px-2 py-1.5">{row.issued_to || '—'}</td>
                                                            {challan.type === 'rec_cutting' && (
                                                                <td className="px-2 py-1.5 text-center">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setConverter(prev => ({
                                                                                ...prev,
                                                                                barcode: row.barcode,
                                                                                color: row.color,
                                                                                quantity: row.quantity, // this is meters!
                                                                                size: row.size || '',
                                                                                size_qty: row.issue_qty !== undefined ? row.issue_qty : (row.pcs !== undefined ? row.pcs : ''),
                                                                                rate: row.rate,
                                                                                fabric: row.fabric,
                                                                                supplier_name: row.supplier_name,
                                                                                discount2: row.cutting_no,
                                                                                lot_number: row.challan_no,
                                                                                sizes: row.sizes ? { ...row.sizes } : Object.fromEntries(SIZES.map(sz => [sz, ''])),
                                                                                wastage: row.wastage !== undefined ? String(row.wastage) : '',
                                                                            }));
                                                                            setTimeout(() => {
                                                                                const el = document.getElementById('stitch-wastage-input');
                                                                                if (el) el.focus();
                                                                            }, 50);
                                                                        }}
                                                                        className="px-2 py-0.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 hover:text-indigo-300 rounded border border-indigo-500/20 text-[10px] font-semibold transition-all"
                                                                    >
                                                                        Select
                                                                    </button>
                                                                </td>
                                                            )}
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={8} className="py-8 text-center text-gray-500">
                                                            {data.lot_number && data.purchase_number
                                                                ? `No available rolls in this lot.`
                                                                : (() => {
                                                                    const labels = {
                                                                        stitching: 'Recv Cut No',
                                                                        rec_cutting: 'Cutting No',
                                                                        rec_stitching: 'Stitch No',
                                                                        pressing: 'Recv Stitch No',
                                                                        rec_pressing: 'Press No',
                                                                        packing: 'Recv Press No',
                                                                        rec_packing: 'Pack No'
                                                                    };
                                                                    return `Enter Challan No & ${labels[challan.type] || 'Predecessor No'} above to load stock.`;
                                                                })()}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-end gap-6 bg-gray-900/10">
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Mtrs (Right)</p>
                                        <p className="text-lg font-bold text-white font-mono">{rightTotalMtr.toFixed(2)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Amount (Right)</p>
                                        <p className="text-lg font-bold text-emerald-400 font-mono">₹{rightTotalAmt.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : challan.type === 'cutting' ? (
                    <div className="space-y-6">
                        {/* Barcode Scan Input */}
                        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 backdrop-blur-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div className="flex items-center gap-3 w-full max-w-md">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Scan Barcode:</label>
                                <input
                                    type="text"
                                    value={barcodeInput}
                                    onChange={(e) => setBarcodeInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleBarcodeSubmit(e);
                                        }
                                    }}
                                    placeholder="Enter barcode & press Enter..."
                                    className="w-full px-3 py-1.5 bg-gray-900/80 border border-gray-700/50 rounded-lg text-sm text-white focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 font-mono transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={handleBarcodeSubmit}
                                    className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all"
                                >
                                    Enter
                                </button>
                            </div>
                            <div className="text-xs text-gray-500">
                                Enter a barcode to issue that cloth roll to cutting, or click "Select" on the right list.
                            </div>
                        </div>

                        {/* Dual Tables side-by-side */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Left Table: To Cut */}
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                        Selected for Cutting (To Cut)
                                    </h3>
                                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                        <table className="w-full text-left text-xs">
                                            <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                <tr className="border-b border-gray-700/50">
                                                    <th className="px-2 py-2 font-medium">Barcode</th>
                                                    <th className="px-2 py-2 font-medium">Color</th>
                                                    <th className="px-2 py-2 font-medium text-right">Mtr / Qty</th>
                                                    <th className="px-2 py-2 text-right">Rate</th>
                                                    <th className="px-2 py-2 font-medium">Fabric</th>
                                                    <th className="px-2 py-2 font-medium">Stock No</th>
                                                    <th className="px-2 py-2 font-medium">Supplier</th>
                                                    <th className="px-2 py-2 text-center w-12">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {data.items.length > 0 ? (
                                                    data.items.map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono font-bold text-indigo-400">{row.barcode}</td>
                                                            <td className="px-2 py-1.5">{row.color}</td>
                                                            <td className="px-2 py-1.5 font-mono font-semibold text-right">{row.quantity}</td>
                                                            <td className="px-2 py-1.5 font-mono text-right">₹{row.rate}</td>
                                                            <td className="px-2 py-1.5">{row.fabric || '—'}</td>
                                                            <td className="px-2 py-1.5 font-mono">{row.stock_no || '—'}</td>
                                                            <td className="px-2 py-1.5 truncate max-w-[100px]">{row.supplier_name || '—'}</td>
                                                            <td className="px-2 py-1.5 text-center">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleRemoveRow(row, idx)}
                                                                    className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-all"
                                                                    title="Remove from selected"
                                                                >
                                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={8} className="py-8 text-center text-gray-500">
                                                            No cloth rolls selected yet. Scan or select from the list.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-end gap-6 bg-gray-900/10">
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Mtr</p>
                                        <p className="text-lg font-bold text-white font-mono">{selectedTotalMtr.toFixed(2)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                                        <p className="text-lg font-bold text-emerald-400 font-mono">₹{selectedTotalAmt.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Table: Available Stock */}
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                        Available Cloth Stock (Uncut)
                                    </h3>
                                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                        <table className="w-full text-left text-xs">
                                            <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                <tr className="border-b border-gray-700/50">
                                                    <th className="px-2 py-2 font-medium">Barcode</th>
                                                    <th className="px-2 py-2 font-medium">Color</th>
                                                    <th className="px-2 py-2 font-medium text-right">Mtr / Qty</th>
                                                    <th className="px-2 py-2 text-right">Rate</th>
                                                    <th className="px-2 py-2 font-medium">Fabric</th>
                                                    <th className="px-2 py-2 font-medium">Stock No</th>
                                                    <th className="px-2 py-2 font-medium">Supplier</th>
                                                    <th className="px-2 py-2 text-center w-16">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {availableStockItems.length > 0 ? (
                                                    availableStockItems.map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono font-semibold text-gray-300">{row.barcode}</td>
                                                            <td className="px-2 py-1.5">{row.color}</td>
                                                            <td className="px-2 py-1.5 font-mono font-semibold text-right">{row.quantity}</td>
                                                            <td className="px-2 py-1.5 font-mono text-right">₹{row.rate}</td>
                                                            <td className="px-2 py-1.5">{row.fabric || '—'}</td>
                                                            <td className="px-2 py-1.5 font-mono">{row.stock_no || '—'}</td>
                                                            <td className="px-2 py-1.5 truncate max-w-[100px]">{row.supplier_name || '—'}</td>
                                                            <td className="px-2 py-1.5 text-center">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleSelectRow(row, idx)}
                                                                    className="px-2 py-0.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 hover:text-indigo-300 rounded border border-indigo-500/20 text-[10px] font-semibold transition-all"
                                                                >
                                                                    Select
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={8} className="py-8 text-center text-gray-500">
                                                            {data.challan_number ? 'No available uncut rolls found for this challan.' : 'Enter a Challan No above to load available cloth stock.'}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-end gap-6 bg-gray-900/10">
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Pend. Mtr</p>
                                        <p className="text-lg font-bold text-white font-mono">{availableTotalMtr.toFixed(2)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                                        <p className="text-lg font-bold text-emerald-400 font-mono">₹{availableTotalAmt.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : challan.type === 'ready' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Left Display Table (Large Left Table) - 7 cols */}
                        <div className="lg:col-span-7 bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                    Expanded Garment Pieces (Qty = 1)
                                </h3>
                                <div className="overflow-x-auto max-h-[500px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                    <table className="w-full text-left text-[11px]">
                                        <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                            <tr className="border-b border-gray-700/50">
                                                <th className="px-2 py-2 font-medium">Color</th>
                                                <th className="px-2 py-2 font-medium text-center">Qty</th>
                                                <th className="px-2 py-2 font-medium text-right">Rate</th>
                                                <th className="px-2 py-2 font-medium">Fabric</th>
                                                <th className="px-2 py-2 font-medium">Code</th>
                                                <th className="px-2 py-2 font-medium">Challan</th>
                                                <th className="px-2 py-2 font-medium">FIT</th>
                                                <th className="px-2 py-2 font-medium">Brand</th>
                                                <th className="px-2 py-2 font-medium text-right">JRate</th>
                                                <th className="px-2 py-2 font-medium font-mono text-indigo-400">Barcode</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                            {data.items && data.items.length > 0 ? (
                                                data.items.map((row, idx) => (
                                                    <tr key={idx} className="hover:bg-white/[0.01]">
                                                        <td className="px-2 py-1.5 font-bold text-indigo-300">{row.color}</td>
                                                        <td className="px-2 py-1.5 text-center font-mono">{row.quantity}</td>
                                                        <td className="px-2 py-1.5 text-right font-mono">₹{row.rate}</td>
                                                        <td className="px-2 py-1.5">{row.fabric || '—'}</td>
                                                        <td className="px-2 py-1.5 font-mono">{row.code || '—'}</td>
                                                        <td className="px-2 py-1.5 font-mono">{row.challan || '—'}</td>
                                                        <td className="px-2 py-1.5">{row.fit || '—'}</td>
                                                        <td className="px-2 py-1.5">{row.brand || '—'}</td>
                                                        <td className="px-2 py-1.5 text-right font-mono">₹{row.jrate}</td>
                                                        <td className="px-2 py-1.5 font-mono font-bold text-indigo-400">{row.barcode}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={10} className="py-8 text-center text-gray-500">
                                                        No items loaded. Please select Challan No and Stitch No on the right.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-700/50 flex flex-wrap justify-end gap-x-6 gap-y-2 bg-gray-900/10 text-xs">
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-500 uppercase">Total Qty</p>
                                    <p className="text-base font-bold text-white font-mono">{data.items ? data.items.length : 0}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-500 uppercase">Total Amount</p>
                                    <p className="text-base font-bold text-emerald-400 font-mono">₹{((data.items ? data.items.length : 0) * (parseFloat(data.rate) || 0)).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Right side - 5 cols containing Top Right Table and Bottom Right Table */}
                        <div className="lg:col-span-5 flex flex-col gap-6">
                            {/* Top Right Table: Packed Rolls Grid */}
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                        Packed Rolls Grid
                                    </h3>
                                    <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                        <table className="w-full text-left text-[10px]">
                                            <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                <tr className="border-b border-gray-700/50">
                                                    <th className="px-2 py-2 font-medium">Challan</th>
                                                    <th className="px-2 py-2 font-medium text-right">MRP</th>
                                                    <th className="px-2 py-2 font-medium">Prod_n</th>
                                                    <th className="px-1 py-2 text-center font-medium">Col</th>
                                                    <th className="px-2 py-2 text-center font-medium w-12">Size</th>
                                                    <th className="px-2 py-2 text-right font-medium">Qty</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {readyStitchGrid.length > 0 ? (
                                                    readyStitchGrid.flatMap(row => SIZES.map(sz => ({ ...row, total_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0, current_size: sz, current_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0 })).filter(r => r.current_qty > 0)).map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono">{row.challan_no}</td>
                                                            <td className="px-2 py-1.5 text-right font-mono">₹{row.mrp}</td>
                                                            <td className="px-2 py-1.5 font-mono">{row.prod_n}</td>
                                                            <td className="px-1 py-1.5 text-center font-bold text-indigo-400">{row.color}</td>
                                                            <td className="px-2 py-1.5 text-center font-mono font-bold text-white">{row.current_size}</td>
                                                            <td className="px-2 py-1.5 text-right font-mono font-bold text-emerald-400">{row.total_qty}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={SIZES.length + 5} className="py-8 text-center text-gray-500">
                                                            {data.lot_number ? 'No packed rolls found' : 'Enter Challan No above to load'}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Right Table: Ready Finished Grid */}
                            <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                                        Ready Finished (Same Design)
                                    </h3>
                                    <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-gray-700/50 rounded-lg">
                                        <table className="w-full text-left text-[10px]">
                                            <thead className="bg-gray-900/50 text-gray-400 sticky top-0">
                                                <tr className="border-b border-gray-700/50">
                                                    <th className="px-2 py-2 font-medium">StkNo</th>
                                                    <th className="px-2 py-2 font-medium">Stock-In No</th>
                                                    <th className="px-2 py-2 font-medium">Challan No</th>
                                                    <th className="px-2 py-2 font-medium">MRP</th>
                                                    <th className="px-1 py-2 text-center font-medium">Col</th>
                                                    <th className="px-2 py-2 text-center font-medium w-12">Size</th>
                                                    <th className="px-2 py-2 text-right font-medium">Qty</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {readyFinishedItems.length > 0 ? (
                                                    readyFinishedItems.flatMap(row => SIZES.map(sz => ({ ...row, total_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0, current_size: sz, current_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0 })).filter(r => r.current_qty > 0)).map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono">{row.stk_no}</td>
                                                            <td className="px-2 py-1.5">{row.stock_in_no || '—'}</td>
                                                            <td className="px-2 py-1.5">{row.challan_no || '—'}</td>
                                                            <td className="px-2 py-1.5 font-mono">₹{row.mrp}</td>
                                                            <td className="px-1 py-1.5 text-center font-semibold text-indigo-400">{row.color}</td>
                                                            <td className="px-2 py-1.5 text-center font-mono font-bold text-white">{row.current_size}</td>
                                                            <td className="px-2 py-1.5 text-right font-mono font-bold text-emerald-400">{row.total_qty}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={SIZES.length + 6} className="py-8 text-center text-gray-500">
                                                            {data.design_number ? 'No finished entries found' : 'Enter Design No above to load'}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-between items-center text-xs">
                                    <span className="font-semibold text-gray-400 uppercase tracking-wider">Total Qty Finished:</span>
                                    <span className="font-mono text-emerald-400 font-bold text-sm bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/20">{totalFinishedQty}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Standard Line Items Grid for Cloth & Others */}
                        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 p-6 backdrop-blur-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Line Items</h3>
                                <button
                                    type="button"
                                    onClick={addItem}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-lg transition-all"
                                >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    Add Row
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-700/50">
                                            <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase w-8">#</th>
                                            <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                                            <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase w-24">Color</th>
                                            {challan.type !== 'cloth' && (
                                                <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase w-24">Size</th>
                                            )}
                                            <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase w-28">Qty / Mtr</th>
                                            {challan.type !== 'cloth' && (
                                                <th className="px-2 py-2 text-left text-xs font-semibold text-gray-500 uppercase w-28">Rate</th>
                                            )}
                                            <th className="px-2 py-2 text-right text-xs font-semibold text-gray-500 uppercase w-28">Amount</th>
                                            <th className="px-2 py-2 w-10"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800/30">
                                        {data.items.map((item, index) => {
                                            const rate = challan.type === 'cloth' ? (parseFloat(data.rate) || 0) : (parseFloat(item.rate) || 0);
                                            const amt = (parseFloat(item.quantity) || 0) * rate;
                                            return (
                                                <tr key={index} className="group">
                                                    <td className="px-2 py-1.5 text-xs text-gray-600">{index + 1}</td>
                                                    <td className="px-2 py-1.5">
                                                        <input
                                                            type="text"
                                                            value={item.product_name}
                                                            onChange={(e) => updateItem(index, 'product_name', e.target.value)}
                                                            className="w-full px-2 py-1.5 bg-transparent border border-gray-700/30 rounded text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40"
                                                            placeholder="Product name"
                                                        />
                                                    </td>
                                                    <td className="px-2 py-1.5">
                                                        <input
                                                            type="text"
                                                            list={`colors-list-${index}`}
                                                            value={item.color || ''}
                                                            onChange={(e) => updateItem(index, 'color', e.target.value)}
                                                            className="w-full px-2 py-1.5 bg-transparent border border-gray-700/30 rounded text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40 font-semibold text-indigo-400"
                                                            placeholder="Color"
                                                        />
                                                        <datalist id={`colors-list-${index}`}>
                                                            {(colors || []).map((c) => (
                                                                <option key={c.id} value={c.name} />
                                                            ))}
                                                        </datalist>
                                                    </td>
                                                    {challan.type !== 'cloth' && (
                                                        <td className="px-2 py-1.5">
                                                            <input
                                                                type="text"
                                                                value={item.size}
                                                                onChange={(e) => updateItem(index, 'size', e.target.value)}
                                                                className="w-full px-2 py-1.5 bg-transparent border border-gray-700/30 rounded text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40 font-mono"
                                                                placeholder="Size"
                                                            />
                                                        </td>
                                                    )}
                                                    <td className="px-2 py-1.5">
                                                        <input
                                                            type="text"
                                                            value={item.quantity}
                                                            onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                                                            className="w-full px-2 py-1.5 bg-transparent border border-gray-700/30 rounded text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40 font-mono font-bold"
                                                            placeholder="0.00"
                                                        />
                                                    </td>
                                                    {challan.type !== 'cloth' && (
                                                        <td className="px-2 py-1.5">
                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                value={item.rate}
                                                                onChange={(e) => updateItem(index, 'rate', e.target.value)}
                                                                className="w-full px-2 py-1.5 bg-transparent border border-gray-700/30 rounded text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40 font-mono"
                                                                placeholder="0.00"
                                                            />
                                                        </td>
                                                    )}
                                                    <td className="px-2 py-1.5 text-right">
                                                        <span className="text-sm font-mono text-emerald-400 font-bold">
                                                            ₹{amt.toFixed(2)}
                                                        </span>
                                                    </td>
                                                    <td className="px-2 py-1.5">
                                                        {data.items.length > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() => removeItem(index)}
                                                                className="p-1 text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                                                            >
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                                </svg>
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Totals */}
                            <div className="mt-4 pt-4 border-t border-gray-700/50 flex justify-end gap-8">
                                <div className="text-right">
                                    <p className="text-xs text-gray-500 uppercase">Total Qty</p>
                                    <p className="text-lg font-bold text-white font-mono">{totalQty.toFixed(2)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                                    <p className="text-lg font-bold text-emerald-400 font-mono">₹{totalAmt.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Cloth Lookup Tables Section (Side-By-Side Reference Tables) */}
                        {challan.type === 'cloth' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-gray-800/20 rounded-xl border border-gray-700/30 p-6 backdrop-blur-sm">
                                {/* Ready Finished reference */}
                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <h4 className="text-sm font-semibold text-gray-300">Ready Finished for Design: {data.design_number || '—'}</h4>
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
                                                    <th className="px-2 py-2 text-center font-medium w-12">Size</th>
                                                    <th className="px-2 py-2 text-right font-medium">Qty</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-800/30 text-gray-300">
                                                {data.design_number && readyFinishedItems.length > 0 ? (
                                                    readyFinishedItems.flatMap(row => SIZES.map(sz => ({ ...row, total_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0, current_size: sz, current_qty: row['sz' + sz] || (row.sizes && row.sizes[sz]) || 0 })).filter(r => r.current_qty > 0)).map((row, idx) => (
                                                        <tr key={idx} className="hover:bg-white/[0.01]">
                                                            <td className="px-2 py-1.5 font-mono">{row.stk_no}</td>
                                                            <td className="px-2 py-1.5">{row.stock_in_no || '—'}</td>
                                                            <td className="px-2 py-1.5">{row.challan_no || '—'}</td>
                                                            <td className="px-2 py-1.5 font-mono">₹{row.mrp}</td>
                                                            <td className="px-1.5 py-1.5 text-center font-semibold text-indigo-400">{row.color}</td>
                                                            <td className="px-2 py-1.5 text-center font-mono font-bold text-white">{row.current_size}</td>
                                                            <td className="px-2 py-1.5 text-right font-mono font-bold text-emerald-400">{row.total_qty}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={SIZES.length + 6} className="px-3 py-4 text-center text-gray-500">
                                                            {data.design_number ? 'No finished entries found' : 'Enter Design No above to load'}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Cloth In Stock reference */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-300 mb-3">Cloth In Stock for Challan: {data.lot_number || '—'}</h4>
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
                                                {data.lot_number && clothStockItems.length > 0 ? (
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
                                                            {data.lot_number ? 'No matching cloth entries found' : 'Enter Challan No above to load'}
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
                <datalist id="pending-challans-list">
                    {(pendingChallans || []).map((c, idx) => (
                        <option key={idx} value={c} />
                    ))}
                </datalist>

                {Object.keys(errors).length > 0 && (
                    <div className="bg-red-500/15 border border-red-500/35 rounded-lg p-4 text-red-200 text-sm space-y-1">
                        <p className="font-bold text-red-400">Please correct the following errors:</p>
                        <ul className="list-disc pl-5 space-y-0.5">
                            {Object.entries(errors).map(([key, value]) => (
                                <li key={key}>{key}: {value}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 justify-end">
                    <Link
                        href={route('manufacturing.stock-challans.show', challan.id)}
                        className={['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)
                            ? "px-4 py-1.5 text-xs font-medium text-gray-400 hover:text-gray-200 bg-gray-800 hover:bg-gray-700 rounded border border-gray-700/50 transition-all"
                            : "px-5 py-2.5 text-sm font-medium text-gray-400 hover:text-gray-200 bg-gray-800 hover:bg-gray-700 rounded-lg border border-gray-700/50 transition-all"}
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className={['stitching', 'rec_cutting', 'rec_stitching', 'pressing', 'rec_pressing', 'packing', 'rec_packing'].includes(challan.type)
                            ? "px-5 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 font-bold"
                            : "px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-lg shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 font-bold"}
                    >
                        {processing ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
