import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const InventoryManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Form states
  const [newProduct, setNewProduct] = useState({ name: '', sku: '', price: '', stock_quantity: '', unit: 'pcs' });
  const [stockUpdate, setStockUpdate] = useState({ type: 'in', quantity: '', remarks: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('access_token') || localStorage.getItem('auth_token');
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/inventory`, {
        headers: { 
          'Accept': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      if (!res.ok) {
        setProducts([]);
        return;
      }
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []));
    } catch (err) {
      console.warn('Inventory fetch error, using empty state:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/inventory`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newProduct,
          price: parseFloat(newProduct.price),
          stock_quantity: parseInt(newProduct.stock_quantity || 0)
        })
      });
      if (res.ok) {
        toast.success('Product added successfully!');
        setShowAddModal(false);
        setNewProduct({ name: '', sku: '', price: '', stock_quantity: '', unit: 'pcs' });
        fetchProducts();
      } else {
        toast.error('Failed to add product');
      }
    } catch (err) {
      toast.error('Error adding product');
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/inventory/products/${selectedProduct.id}/stock`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: stockUpdate.type,
          quantity: parseInt(stockUpdate.quantity),
          remarks: stockUpdate.remarks
        })
      });
      if (res.ok) {
        toast.success(`Stock updated successfully!`);
        setShowStockModal(false);
        setStockUpdate({ type: 'in', quantity: '', remarks: '' });
        fetchProducts();
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || 'Failed to update stock');
      }
    } catch (err) {
      toast.error('Error updating stock');
    }
  };

  return (
    <div className="ms-erp-content" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="premium-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', margin: 0 }}>Inventory & Stock</h2>
          <p style={{ color: '#6b7280', fontSize: '0.9rem', margin: '4px 0 0 0' }}>Manage raw materials and finished goods.</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="ms-btn-fluent ms-btn-fluent-primary">
          + Add New Product
        </button>
      </div>

      <div className="premium-card">
        <div className="ms-erp-datagrid-container">
          {loading ? (
            <p>Loading inventory...</p>
          ) : (
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Current Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(!Array.isArray(products) || products.length === 0) ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>No products found. Start by adding one.</td>
                  </tr>
                ) : (
                  (Array.isArray(products) ? products : []).map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 500, color: '#111827' }}>{p.name}</td>
                      <td>{p.sku || 'N/A'}</td>
                      <td>₹{p.price}</td>
                      <td>
                        <span style={{ 
                          padding: '4px 12px', 
                          borderRadius: '16px', 
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          backgroundColor: p.stock_quantity > 10 ? '#d1fae5' : '#fee2e2',
                          color: p.stock_quantity > 10 ? '#059669' : '#dc2626'
                        }}>
                          {p.stock_quantity} {p.unit}
                        </span>
                      </td>
                      <td>
                        <button 
                          onClick={() => { setSelectedProduct(p); setStockUpdate({...stockUpdate, type: 'in'}); setShowStockModal(true); }}
                          style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}
                        >
                          Stock In
                        </button>
                        <button 
                          onClick={() => { setSelectedProduct(p); setStockUpdate({...stockUpdate, type: 'out'}); setShowStockModal(true); }}
                          style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          Stock Out
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#fff', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', borderRadius: '8px', width: '90%', maxWidth: '400px' }}>
            <h3 style={{ marginTop: 0 }}>Add New Product</h3>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" placeholder="Product Name" required className="premium-input" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} style={{ width: '100%' }} />
              <input type="text" placeholder="SKU / Barcode (Optional)" className="premium-input" value={newProduct.sku} onChange={e => setNewProduct({...newProduct, sku: e.target.value})} style={{ width: '100%' }} />
              <input type="number" placeholder="Price (₹)" required className="premium-input" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} style={{ width: '100%' }} />
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="number" placeholder="Initial Stock" className="premium-input" value={newProduct.stock_quantity} onChange={e => setNewProduct({...newProduct, stock_quantity: e.target.value})} style={{ width: '60%' }} />
                <select className="premium-input" value={newProduct.unit} onChange={e => setNewProduct({...newProduct, unit: e.target.value})} style={{ width: '40%' }}>
                  <option value="pcs">Pcs</option>
                  <option value="kg">Kg</option>
                  <option value="meter">Meter</option>
                  <option value="box">Box</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="ms-btn-fluent" style={{ flex: 1, background: '#e5e7eb', color: '#374151', border: 'none' }}>Cancel</button>
                <button type="submit" className="ms-btn-fluent ms-btn-fluent-primary" style={{ flex: 1 }}>Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Stock Modal */}
      {showStockModal && selectedProduct && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#fff', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', borderRadius: '8px', width: '90%', maxWidth: '400px' }}>
            <h3 style={{ marginTop: 0 }}>Update Stock: {selectedProduct.name}</h3>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Current: {selectedProduct.stock_quantity} {selectedProduct.unit}</p>
            <form onSubmit={handleStockUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <label style={{ flex: 1 }}>
                  <input type="radio" name="stockType" checked={stockUpdate.type === 'in'} onChange={() => setStockUpdate({...stockUpdate, type: 'in'})} /> Stock IN (Add)
                </label>
                <label style={{ flex: 1 }}>
                  <input type="radio" name="stockType" checked={stockUpdate.type === 'out'} onChange={() => setStockUpdate({...stockUpdate, type: 'out'})} /> Stock OUT (Remove)
                </label>
              </div>
              <input type="number" min="1" placeholder="Quantity" required className="premium-input" value={stockUpdate.quantity} onChange={e => setStockUpdate({...stockUpdate, quantity: e.target.value})} style={{ width: '100%' }} />
              <input type="text" placeholder="Remarks / Ref Number (Optional)" className="premium-input" value={stockUpdate.remarks} onChange={e => setStockUpdate({...stockUpdate, remarks: e.target.value})} style={{ width: '100%' }} />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setShowStockModal(false)} className="ms-btn-fluent" style={{ flex: 1, background: '#e5e7eb', color: '#374151', border: 'none' }}>Cancel</button>
                <button type="submit" className="ms-btn-fluent ms-btn-fluent-primary" style={{ flex: 1, background: stockUpdate.type === 'in' ? '#3b82f6' : '#ef4444' }}>
                  {stockUpdate.type === 'in' ? 'Add Stock' : 'Deduct Stock'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
