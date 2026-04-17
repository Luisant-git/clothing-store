import React, { useState } from 'react';
import { X, Upload, Save } from 'lucide-react';

export default function AddProductModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Men',
    stock: '',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=400'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.stock) return;
    
    onAdd({
      id: Date.now(),
      name: formData.name,
      price: parseInt(formData.price, 10),
      category: formData.category,
      stock: parseInt(formData.stock, 10),
      status: 'Pending AI', // default
      image: formData.image
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Add New Product</h3>
            <p style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500, marginTop: '4px' }}>Fill in the details to add to inventory.</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label className="input-label" style={{ marginBottom: '8px' }}>Product Name</label>
            <input 
              type="text" 
              placeholder="e.g. Vintage Leather Jacket" 
              className="ai-textarea" 
              style={{ height: '50px', padding: '12px' }}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              autoFocus
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label className="input-label" style={{ marginBottom: '8px' }}>Price ($)</label>
              <input 
                type="number" 
                placeholder="0.00" 
                className="ai-textarea" 
                style={{ height: '50px', padding: '12px' }}
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="input-label" style={{ marginBottom: '8px' }}>Stock Count</label>
              <input 
                type="number" 
                placeholder="100" 
                className="ai-textarea" 
                style={{ height: '50px', padding: '12px' }}
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                required
              />
            </div>
          </div>

          <div>
            <label className="input-label" style={{ marginBottom: '8px' }}>Category</label>
            <select 
              className="ai-textarea" 
              style={{ height: '50px', padding: '12px', cursor: 'pointer', WebkitAppearance: 'none' }}
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Accessories">Accessories</option>
              <option value="Footwear">Footwear</option>
            </select>
          </div>

          <div style={{ border: '2px dashed #e4e4e7', borderRadius: '16px', padding: '2rem', textAlign: 'center', cursor: 'pointer' }}>
             <Upload size={24} color="#a1a1aa" style={{ margin: '0 auto 12px' }} />
             <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#52525b' }}>Click to upload base product image</p>
             <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '4px' }}>PNG, JPG up to 10MB</p>
          </div>

          <button type="submit" className="generate-btn" style={{ marginTop: '1rem' }}>
             <Save size={18} /> Save Product
          </button>
        </form>
      </div>
    </div>
  );
}
