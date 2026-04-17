import React from 'react';
import { Search, Menu } from 'lucide-react';

export default function Header({ tab, openMenu }) {
  const getTitle = () => {
    switch (tab) {
      case 'dashboard': return { title: 'Dashboard', desc: 'Overview of your store performance.' };
      case 'products': return { title: 'All Products', desc: 'Manage your inventory and pricing.' };
      case 'ai': return { title: 'AI Photo Generator', desc: 'Create AI photos for your store.' };
      case 'customers': return { title: 'Customers', desc: 'Manage your customer relationships.' };
      case 'settings': return { title: 'Settings', desc: 'Configure your store settings.' };
      default: return { title: 'Admin', desc: 'Welcome back.' };
    }
  };

  const { title, desc } = getTitle();

  return (
    <header className="header">
      <div className="flex items-center gap-2">
        <button className="menu-btn" onClick={openMenu}>
           <Menu size={24} />
        </button>
        <div>
          <h1 className="page-title">{title}</h1>
          <p style={{ color: '#71717a', fontSize: '0.95rem', fontWeight: 500 }}>{desc}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
          <div className="btn" style={{ borderRadius: '50px', padding: '10px' }}><Search size={18} /></div>
          <div className="btn" style={{ fontWeight: 700 }}>Ragul S</div>
      </div>
    </header>
  );
}
