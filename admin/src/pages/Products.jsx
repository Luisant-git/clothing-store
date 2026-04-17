import React from 'react';
import { Plus, Sparkles, Edit, Trash2 } from 'lucide-react';

export default function Products({ products, setSelectedProduct, setTab, onAddProduct }) {
  return (
    <div className="animate-in">
      <div className="section-header mb-12">
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Main Inventory</h3>
          <p style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>You have {products.length} products in your store.</p>
        </div>
        <button className="btn btn-black" onClick={onAddProduct}><Plus size={18} /> Add New Product</button>
      </div>
      
      <div className="table-wrap">
        <table className="modern-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Category</th>
              <th>Price</th>
              <th>In Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="product-cell">
                    <img src={p.image} className="product-img" alt={p.name} />
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                  </div>
                </td>
                <td style={{ color: '#71717a', fontWeight: 500 }}>{p.category}</td>
                <td style={{ fontWeight: 800 }}>${p.price}.00</td>
                <td style={{ color: '#71717a', fontWeight: 500 }}>{p.stock} units</td>
                <td>
                  <span className={`status-tag ${p.status === 'Active' ? 'active' : 'pending'}`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn" style={{ padding: '8px' }} onClick={() => { setSelectedProduct(p); setTab('ai'); }}><Sparkles size={14} /></button>
                    <button className="btn" style={{ padding: '8px' }}><Edit size={14} /></button>
                    <button className="btn" style={{ padding: '8px' }}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
