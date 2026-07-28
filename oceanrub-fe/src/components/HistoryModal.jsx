import React, { useState, useEffect } from 'react';
import { X, Search, ExternalLink, History } from 'lucide-react';
import { fetchCertificatesHistory } from '../services/api';

const HistoryModal = ({ isOpen, onClose, onLoadCertificate }) => {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await fetchCertificatesHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const filtered = history.filter(
    (c) =>
      c.certNo?.toLowerCase().includes(search.toLowerCase()) ||
      c.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      c.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      c.refNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <History size={22} style={{ color: 'var(--accent-cyan)' }} />
            <h2 style={{ fontSize: '18px', fontWeight: 600 }}>Saved Certificates Log</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div className="form-group" style={{ marginBottom: '20px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '40px' }}
              placeholder="Search by Cert No, Customer, Ref No, or Product Item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>Loading certificates...</p>
        ) : filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px' }}>
            No saved certificates found.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Cert No.</th>
                  <th style={{ padding: '10px' }}>Date</th>
                  <th style={{ padding: '10px' }}>Customer</th>
                  <th style={{ padding: '10px' }}>Product Item</th>
                  <th style={{ padding: '10px' }}>Compound</th>
                  <th style={{ padding: '10px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '10px', fontWeight: '600', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                      {item.certNo}
                    </td>
                    <td style={{ padding: '10px', color: 'var(--text-muted)' }}>{item.certDate}</td>
                    <td style={{ padding: '10px' }}>{item.customerName}</td>
                    <td style={{ padding: '10px', fontWeight: '500' }}>{item.itemName}</td>
                    <td style={{ padding: '10px', color: '#93c5fd' }}>{item.compoundName}</td>
                    <td style={{ padding: '10px', textAlign: 'right' }}>
                      <button
                        className="btn btn-secondary"
                        style={{ padding: '4px 10px', fontSize: '12px' }}
                        onClick={() => {
                          onLoadCertificate(item);
                          onClose();
                        }}
                      >
                        <ExternalLink size={14} /> Open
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

export default HistoryModal;
