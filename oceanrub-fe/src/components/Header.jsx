import React from 'react';
import { Award, Database, ListFilter, PlusCircle } from 'lucide-react';

const Header = ({ currentPath, onNavigate, onOpenMaster, onResetForm }) => {
  return (
    <header className="app-header no-print">
      <div
        className="brand"
        onClick={() => onNavigate('/listing')}
        style={{ cursor: 'pointer' }}
        title="Click to go to Certificates Listing"
      >
        <div className="brand-icon">
          <Award size={24} />
        </div>
        <div className="brand-text">
          <h1>Ocean Rubber Factory LLC</h1>
          <p>Material Test Certificate (MTC) Generator (BS EN 10204 3.1)</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <button
          className={`btn ${currentPath === '/' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            if (currentPath === '/') {
              onResetForm();
            } else {
              onNavigate('/');
            }
          }}
        >
          <PlusCircle size={16} /> New MTC Certificate
        </button>

        <button
          className={`btn ${currentPath === '/listing' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onNavigate('/listing')}
        >
          <ListFilter size={16} /> Saved Certificates Listing
        </button>

        <button className="btn btn-secondary" onClick={onOpenMaster}>
          <Database size={16} /> Compound Master
        </button>
      </div>
    </header>
  );
};

export default Header;
