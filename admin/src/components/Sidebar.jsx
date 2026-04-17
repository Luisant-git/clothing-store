import React from 'react';
import { ShoppingCart, BarChart3, Sparkles, User, Settings, X } from 'lucide-react';

export default function Sidebar({ tab, setTab, isOpen, closeMenu }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="brand">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 32, height: 32, background: '#000', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingCart size={18} color="#fff" />
          </div>
          CLOTH STORE
        </div>
        <button className="mobile-close-btn" onClick={closeMenu}>
          <X size={20} />
        </button>
      </div>
      
      <nav style={{ flex: 1 }}>
        <div className="stat-label" style={{ padding: '0 16px', marginBottom: '12px', fontSize: '0.7rem' }}>Menu</div>
        <div className={`nav-link ${tab === 'dashboard' ? 'active' : ''}`} onClick={() => setTab('dashboard')}>
          <BarChart3 size={18} /> Dashboard
        </div>
        <div className={`nav-link ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
          <ShoppingCart size={18} /> All Products
        </div>
        <div className={`nav-link ${tab === 'ai' ? 'active' : ''}`} onClick={() => setTab('ai')}>
          <Sparkles size={18} /> AI Photo Gen
        </div>
        
        <div className="stat-label" style={{ padding: '0 16px', margin: '32px 0 12px', fontSize: '0.7rem' }}>Management</div>
        <div className={`nav-link ${tab === 'customers' ? 'active' : ''}`} onClick={() => setTab('customers')}>
          <User size={18} /> Customers
        </div>
        <div className={`nav-link ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
          <Settings size={18} /> Settings
        </div>
      </nav>

      <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 px-3">
            <div style={{ width: 36, height: 36, background: '#eee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={20} color="#666" />
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>Ragul S</p>
              <p style={{ fontSize: '0.75rem', color: '#888' }}>Admin</p>
            </div>
        </div>
      </div>
    </aside>
  );
}
