import React, { useState } from 'react';
import './index.css';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AddProductModal from './components/AddProductModal';

// Pages
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AIGenerator from './pages/AIGenerator';
import Customers from './pages/Customers';
import Settings from './pages/Settings';

const ASSETS = {
  product: '/product.png',
};

function App() {
  const [tab, setTab] = useState('dashboard');
  const [products, setProducts] = useState([
    { id: 1, name: 'White Cotton T-Shirt', price: 45, category: 'Men', stock: 124, status: 'Active', image: ASSETS.product },
    { id: 2, name: 'Blue Denim Jeans', price: 120, category: 'Men', stock: 82, status: 'Active', image: 'https://img01.ztat.net/article/spp-media-p1/4f6ceb98a8504b7dbb0e79d530474e52/dfec34e02bd8468185cb4d083f109727.jpg?imwidth=300&filter=packshot' },
    { id: 3, name: 'black Classic Shirt', price: 35, category: 'Men', stock: 15, status: 'Active', image: 'https://www.beyours.in/cdn/shop/files/black-for-bundle_2.jpg?v=1767949874' },
  ]);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="layout">
      {/* Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="sidebar-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <Sidebar 
        tab={tab} 
        setTab={(t) => { setTab(t); setIsMobileMenuOpen(false); }} 
        isOpen={isMobileMenuOpen} 
        closeMenu={() => setIsMobileMenuOpen(false)} 
      />

      {/* Main Content */}
      <main className="main">
        <Header tab={tab} openMenu={() => setIsMobileMenuOpen(true)} />

        {/* Dynamic Page Rendering */}
        {tab === 'dashboard' && <Dashboard products={products} setTab={setTab} onAddProduct={() => setIsAddModalOpen(true)} />}
        {tab === 'products' && <Products products={products} setSelectedProduct={setSelectedProduct} setTab={setTab} onAddProduct={() => setIsAddModalOpen(true)} />}
        {tab === 'ai' && <AIGenerator 
                            selectedProduct={selectedProduct} 
                            setProducts={setProducts} 
                            products={products} 
                            setSelectedProduct={setSelectedProduct}
                            setTab={setTab} 
                          />}
        {tab === 'customers' && <Customers />}
        {tab === 'settings' && <Settings />}

        {/* Modals */}
        {isAddModalOpen && (
          <AddProductModal 
            onClose={() => setIsAddModalOpen(false)} 
            onAdd={handleAddProduct} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
