import React from 'react';
import { Search, Mail, Phone, Calendar, MoreHorizontal, UserCheck } from 'lucide-react';

export default function Customers() {
  const customers = [
    { id: 1, name: 'Alice Freeman', email: 'alice.f@example.com', phone: '+1 (555) 123-4567', joined: 'Oct 24, 2023', spent: '$1,240.00', status: 'Active' },
    { id: 2, name: 'Robert Fox', email: 'robert.fox@example.com', phone: '+1 (555) 321-7654', joined: 'Nov 12, 2023', spent: '$450.00', status: 'Active' },
    { id: 3, name: 'Eleanor Pena', email: 'eleanor.p@example.com', phone: '+1 (555) 987-6543', joined: 'Jan 05, 2024', spent: '$890.00', status: 'Inactive' },
    { id: 4, name: 'Guy Hawkins', email: 'guy.h@example.com', phone: '+1 (555) 876-0987', joined: 'Feb 18, 2024', spent: '$320.00', status: 'Active' }
  ];

  return (
    <div className="animate-in">
      <div className="section-header mb-12">
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Customers</h3>
          <p style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>Manage your store's customer base.</p>
        </div>
        <div className="flex items-center gap-3">
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, color: '#a1a1aa' }} />
            <input 
              type="text" 
              placeholder="Search customers..." 
              style={{ padding: '10px 12px 10px 40px', borderRadius: '10px', border: '1px solid var(--border)', fontSize: '0.9rem', outline: 'none', height: '42px' }} 
            />
          </div>
          <button className="btn btn-black" style={{ height: '42px' }}><UserCheck size={18} /> Export List</button>
        </div>
      </div>
      
      <div className="table-wrap">
        <table className="modern-table">
            <thead>
              <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Joined Date</th>
                  <th>Total Spent</th>
                  <th>Status</th>
                  <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id}>
                    <td>
                      <div className="product-cell">
                          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700 }}>{c.name}</div>
                            <div style={{ fontSize: '0.8rem', color: '#71717a' }}>ID: #{c.id}</div>
                          </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem', color: '#52525b' }} className="flex items-center gap-2 mb-1"><Mail size={14}/> {c.email}</div>
                      <div style={{ fontSize: '0.85rem', color: '#52525b' }} className="flex items-center gap-2"><Phone size={14}/> {c.phone}</div>
                    </td>
                    <td style={{ color: '#71717a', fontWeight: 500 }}><span className="flex items-center gap-2"><Calendar size={14}/> {c.joined}</span></td>
                    <td style={{ fontWeight: 800 }}>{c.spent}</td>
                    <td>
                      <span className={`status-tag ${c.status === 'Active' ? 'active' : 'pending'}`}>
                          {c.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn" style={{ padding: '8px' }}><MoreHorizontal size={16} /></button>
                    </td>
                </tr>
              ))}
            </tbody>
        </table>
      </div>
    </div>
  );
}
