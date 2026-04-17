import React from 'react';
import { User, Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="animate-in">
      <div className="section-header mb-8">
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Account Settings</h3>
          <p style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>Update your profile details and personal preferences.</p>
        </div>
        <button className="btn btn-black"><Save size={18} /> Save Changes</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '3rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="nav-link active" style={{ background: '#000', color: '#fff', padding: '12px 16px' }}><User size={18} /> Profile Details</div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
           <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Profile Details</h4>
           
           <div className="input-group">
             <label className="input-label">Full Name</label>
             <input type="text" className="ai-textarea" style={{ height: '50px', padding: '12px' }} defaultValue="Ragul S" />
           </div>

           <div className="input-group">
             <label className="input-label">Email Address</label>
             <input type="email" className="ai-textarea" style={{ height: '50px', padding: '12px' }} defaultValue="ragul@clothstore.com" />
           </div>

           <div className="input-group" style={{ marginBottom: 0 }}>
             <label className="input-label">Short Bio</label>
             <textarea className="ai-textarea" style={{ height: '100px', padding: '12px' }} defaultValue="Administrator for Cloth Store. Managing product inventory and AI integrations."></textarea>
           </div>
        </div>
      </div>
    </div>
  );
}
