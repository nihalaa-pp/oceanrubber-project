import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, PlusCircle, History, Trash2, ArrowLeft } from 'lucide-react';
import { fetchCertificatesHistory } from '../services/api';

const ListingPage = ({ onNavigateToCreate, onLoadCertificate }) => {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchCertificatesHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load certificates listing:', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = history.filter(
    (c) =>
      c.certNo?.toLowerCase().includes(search.toLowerCase()) ||
      c.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      c.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      c.refNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px', width: '100%' }}>
      {/* Top Banner */}
      <div className="glass-panel" style={{ padding: '24px 32px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <History size={28} style={{ color: 'var(--accent-cyan)' }} />
            <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#f8fafc' }}>Saved Certificates Database</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Browse, search, and manage all issued Material Test Certificates (MTC).
          </p>
        </div>

        <button className="btn btn-primary" onClick={onNavigateToCreate} style={{ padding: '12px 20px', fontSize: '15px' }}>
          <PlusCircle size={18} /> Create New Certificate
        </button>
      </div>

      {/* Main Table Card */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '16px' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: 1, maxWidth: '500px' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '12px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '42px', fontSize: '14px', height: '42px' }}
              placeholder="Search by Cert No, Customer Name, Ref No, or Product Item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>
            Total Records: <span style={{ color: 'var(--accent-cyan)' }}>{filtered.length}</span>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-muted)' }}>
            <p>Loading certificate records from server...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '16px', marginBottom: '16px' }}>No certificates found matching your search.</p>
            <button className="btn btn-secondary" onClick={onNavigateToCreate}>
              <PlusCircle size={16} /> Create Certificate Now
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  <th style={{ padding: '14px 12px' }}>Cert No.</th>
                  <th style={{ padding: '14px 12px' }}>Cert Date</th>
                  <th style={{ padding: '14px 12px' }}>Ref. Nr.</th>
                  <th style={{ padding: '14px 12px' }}>Customer Name</th>
                  <th style={{ padding: '14px 12px' }}>Product Item</th>
                  <th style={{ padding: '14px 12px' }}>Compound Grade</th>
                  <th style={{ padding: '14px 12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      transition: 'background 0.2s ease',
                    }}
                    className="table-row-hover"
                  >
                    <td style={{ padding: '14px 12px', fontWeight: '700', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                      {item.certNo}
                    </td>
                    <td style={{ padding: '14px 12px', color: 'var(--text-muted)' }}>{item.certDate}</td>
                    <td style={{ padding: '14px 12px', fontWeight: '600', color: '#f1f5f9' }}>{item.refNo || '—'}</td>
                    <td style={{ padding: '14px 12px', maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.customerName}>
                      {item.customerName || '—'}
                    </td>
                    <td style={{ padding: '14px 12px', fontWeight: '600', color: '#ffffff' }}>{item.itemName || '—'}</td>
                    <td style={{ padding: '14px 12px', color: '#93c5fd' }}>{item.compoundName || '—'}</td>
                    <td style={{ padding: '14px 12px', textAlign: 'right' }}>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '6px 14px', fontSize: '13px' }}
                        onClick={() => onLoadCertificate(item)}
                      >
                        <ExternalLink size={14} /> View / Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListingPage;
