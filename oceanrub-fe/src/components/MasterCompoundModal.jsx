import React, { useState } from 'react';
import { X, Plus, Save, Database, Trash2 } from 'lucide-react';
import { saveCompoundMaster } from '../services/api';

const MasterCompoundModal = ({ isOpen, onClose, onRefresh }) => {
  const [name, setName] = useState('');
  const [polymer, setPolymer] = useState('');
  const [shelfLife, setShelfLife] = useState('');
  const [properties, setProperties] = useState([
    { description: 'Hardness', testMethod: 'ISO 7619', unit: 'Shore A', specification: '70±5', observedValue: '71' },
    { description: 'Tensile Strength', testMethod: 'ISO 37', unit: 'MPa', specification: '10', observedValue: '11.42' },
    { description: 'Elongation at Break', testMethod: 'ISO 37', unit: '%', specification: '250', observedValue: '458.7' },
  ]);
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleAddPropRow = () => {
    setProperties([
      ...properties,
      { description: '', testMethod: '', unit: '', specification: '', observedValue: '' },
    ]);
  };

  const handlePropChange = (index, field, value) => {
    const updated = [...properties];
    updated[index][field] = value;
    setProperties(updated);
  };

  const handleRemoveProp = (index) => {
    setProperties(properties.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please enter Compound Name');

    setSaving(true);
    try {
      await saveCompoundMaster({
        name,
        polymer,
        shelfLife: shelfLife || 'As per QF-QC-070; Rev.2',
        properties,
      });
      alert('Compound Master record saved successfully!');
      onRefresh();
      onClose();
      setName('');
      setPolymer('');
      setShelfLife('');
    } catch (err) {
      alert('Error saving compound master');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Database size={22} style={{ color: 'var(--accent-cyan)' }} />
            <h2 style={{ fontSize: '18px', fontWeight: 600 }}>Add New Compound to Master Data</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Compound Quality / Grade Name *</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. AI052 FB: 5792 (High Performance Rubber)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Base Polymer</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Synthetic / Nitrile Elastomer"
                value={polymer}
                onChange={(e) => setPolymer(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Shelf Life Reference</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. As per QF-QC-070; Rev.2"
                value={shelfLife}
                onChange={(e) => setShelfLife(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: '20px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Standard Predefined Properties</h4>
            <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={handleAddPropRow}>
              <Plus size={14} /> Add Property
            </button>
          </div>

          {properties.map((p, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 0.7fr 1fr 1fr auto', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '12px', padding: '6px 8px' }}
                placeholder="Description"
                value={p.description}
                onChange={(e) => handlePropChange(idx, 'description', e.target.value)}
              />
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '12px', padding: '6px 8px' }}
                placeholder="Test Method"
                value={p.testMethod}
                onChange={(e) => handlePropChange(idx, 'testMethod', e.target.value)}
              />
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '12px', padding: '6px 8px' }}
                placeholder="Unit"
                value={p.unit}
                onChange={(e) => handlePropChange(idx, 'unit', e.target.value)}
              />
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '12px', padding: '6px 8px' }}
                placeholder="Specification"
                value={p.specification}
                onChange={(e) => handlePropChange(idx, 'specification', e.target.value)}
              />
              <input
                type="text"
                className="form-control"
                style={{ fontSize: '12px', padding: '6px 8px' }}
                placeholder="Observed"
                value={p.observedValue}
                onChange={(e) => handlePropChange(idx, 'observedValue', e.target.value)}
              />
              <button type="button" onClick={() => handleRemoveProp(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}

          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save Compound Master'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MasterCompoundModal;
