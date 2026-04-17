import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

export default function Dashboard({ products, setTab, onAddProduct }) {
  return (
    <div className="animate-in">
      <div className="grid-flex">
        {[
          { label: 'Total Revenue', value: '$12,400.00' },
          { label: 'Products Sync', value: '452' },
          { label: 'AI Manifests', value: '124' },
          { label: 'Store Conversion', value: '4.8%' }
        ].map((stat, i) => (
          <div key={i} className="stat-box">
            <p className="stat-label">{stat.label}</p>
            <p className="count">{stat.value}</p>
            <p style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700 }}>+12% from last month</p>
          </div>
        ))}
      </div>

      <div className="section-header">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Top Performing Products</h3>
        <button className="btn" style={{ fontSize: '0.8rem' }} onClick={() => setTab('products')}>View Analytics <ArrowUpRight size={14} /></button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2rem' }}>
        {products.map(p => (
          <div key={p.id} style={{ transition: 'transform 0.3s' }}>
            <div style={{ background: '#f5f5f5', borderRadius: '16px', overflow: 'hidden', marginBottom: '1rem', border: '1px solid #eee' }}>
              <img src={p.image} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} alt={p.name} />
            </div>
            <p style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '6px' }}>{p.name}</p>
            <p style={{ fontSize: '0.8rem', color: '#71717a', fontWeight: 600 }}>${p.price}.00 • {p.category}</p>
          </div>
        ))}
        <div 
          onClick={onAddProduct}
          style={{ border: '2px dashed #e4e4e7', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', height: '100%', minHeight: '260px' }}>
          <Plus size={24} color="#a1a1aa" />
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#a1a1aa', marginTop: '12px' }}>Add Product</p>
        </div>
      </div>
    </div>
  );
}
