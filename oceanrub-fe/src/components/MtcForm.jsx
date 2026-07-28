import React from 'react';
import { FileEdit, Layers, Plus, Trash2, CheckCircle } from 'lucide-react';

const MtcForm = ({
  formData,
  compounds,
  onChange,
  onCompoundSelect,
  onPropertyChange,
  onAddProperty,
  onRemoveProperty,
  onSaveCertificate,
  saving,
}) => {
  return (
    <div className="glass-panel form-container" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        <FileEdit size={22} style={{ color: 'var(--accent-cyan)' }} />
        <h2 style={{ fontSize: '18px', fontWeight: 600 }}>Certificate Entry Form</h2>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label>Test Certificate No.</label>
            <input
              type="text"
              className="form-control"
              value={formData.certNo || 'TC-D-074-26'}
              onChange={(e) => onChange('certNo', e.target.value)}
              placeholder="e.g. TC-D-074-26"
            />
          </div>

          <div className="form-group">
            <label>Certificate Date</label>
            <input
              type="text"
              className="form-control"
              value={formData.certDate || '11.05.2026'}
              onChange={(e) => onChange('certDate', e.target.value)}
              placeholder="DD.MM.YYYY"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label>Ref. Nr. <span className="required">*</span></label>
            <input
              type="text"
              className="form-control"
              value={formData.refNo}
              onChange={(e) => onChange('refNo', e.target.value)}
              placeholder="e.g. 2304-26"
              required
            />
          </div>
          <div className="form-group">
            <label>PO Ref. & Date</label>
            <input
              type="text"
              className="form-control"
              value={formData.poRefDate || ''}
              onChange={(e) => onChange('poRefDate', e.target.value)}
              placeholder="e.g. 441266000726 dated 27.04.2026"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Customer Name & Address <span className="required">*</span></label>
          <textarea
            className="form-textarea"
            rows="2"
            value={formData.customerName}
            onChange={(e) => onChange('customerName', e.target.value)}
            placeholder="e.g. M/s ALI & SONS OIL-FIELD SUPPLIES & SERVICES COMPANY, ABU DHABI, UAE"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label>Item / Product Name <span className="required">*</span></label>
            <input
              type="text"
              className="form-control"
              value={formData.itemName}
              onChange={(e) => onChange('itemName', e.target.value)}
              placeholder="e.g. Stripper Rubber"
              required
            />
          </div>
          <div className="form-group">
            <label>Size & Qty.</label>
            <input
              type="text"
              className="form-control"
              value={formData.sizeQty || ''}
              onChange={(e) => onChange('sizeQty', e.target.value)}
              placeholder="e.g. OD350mm×265mmHtx ID 80 - 04 Pcs"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label>Identification Number</label>
            <input
              type="text"
              className="form-control"
              value={formData.identNumber || ''}
              onChange={(e) => onChange('identNumber', e.target.value)}
              placeholder="e.g. 104815 : 1 to 4"
            />
          </div>
          <div className="form-group">
            <label>Specification</label>
            <input
              type="text"
              className="form-control"
              value={formData.specification || ''}
              onChange={(e) => onChange('specification', e.target.value)}
              placeholder="e.g. ASTM D 2000 M5AA 710 A13 B33 G21"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          <div className="form-group">
            <label>Temperature Capability</label>
            <input
              type="text"
              className="form-control"
              value={formData.tempCapability || ''}
              onChange={(e) => onChange('tempCapability', e.target.value)}
              placeholder="-30°C to +80°C"
            />
          </div>
          <div className="form-group">
            <label>ORF's SO Ref. Nr.</label>
            <input
              type="text"
              className="form-control"
              value={formData.soRefNo || ''}
              onChange={(e) => onChange('soRefNo', e.target.value)}
              placeholder="104815"
            />
          </div>
          <div className="form-group">
            <label>DO Nr. & Date</label>
            <input
              type="text"
              className="form-control"
              value={formData.doRefDate || ''}
              onChange={(e) => onChange('doRefDate', e.target.value)}
              placeholder="80135287 dt: 07.05.2026"
            />
          </div>
        </div>

        <div className="form-group">
          <label>
            Rubber Compound Traceability / Quality <span className="required">*</span>
          </label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Layers size={18} style={{ color: 'var(--accent-cyan)' }} />
            <select
              className="form-select"
              value={formData.selectedCompoundId}
              onChange={(e) => onCompoundSelect(e.target.value)}
            >
              <option value="">-- Select Rubber Compound Grade --</option>
              {compounds && compounds.length > 0 ? (
                compounds.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))
              ) : (
                <option value="comp-orf-ai052">AI052 FB: 5792 (High Performance Rubber)</option>
              )}
            </select>
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Physical Properties & Observed Values</h3>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '4px 10px', fontSize: '12px' }}
              onClick={onAddProperty}
            >
              <Plus size={14} /> Add Property
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {formData.properties && formData.properties.map((prop, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(15, 23, 42, 0.4)',
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  display: 'grid',
                  gridTemplateColumns: '1.4fr 1fr 0.7fr 1fr 1fr auto',
                  gap: '6px',
                  alignItems: 'center',
                }}
              >
                <input
                  type="text"
                  className="form-control"
                  style={{ fontSize: '12px', padding: '6px' }}
                  value={prop.description}
                  onChange={(e) => onPropertyChange(idx, 'description', e.target.value)}
                  placeholder="Description"
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ fontSize: '12px', padding: '6px' }}
                  value={prop.testMethod}
                  onChange={(e) => onPropertyChange(idx, 'testMethod', e.target.value)}
                  placeholder="Test Method"
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ fontSize: '12px', padding: '6px' }}
                  value={prop.unit}
                  onChange={(e) => onPropertyChange(idx, 'unit', e.target.value)}
                  placeholder="Unit"
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ fontSize: '12px', padding: '6px' }}
                  value={prop.specification}
                  onChange={(e) => onPropertyChange(idx, 'specification', e.target.value)}
                  placeholder="Spec"
                />
                <input
                  type="text"
                  className="form-control"
                  style={{
                    fontSize: '12px',
                    padding: '6px',
                    borderColor: 'var(--accent-cyan)',
                    background: 'rgba(6, 182, 212, 0.15)',
                    color: '#ffffff',
                    fontWeight: 'bold',
                  }}
                  value={prop.observedValue}
                  onChange={(e) => onPropertyChange(idx, 'observedValue', e.target.value)}
                  placeholder="Observed"
                />
                <button
                  type="button"
                  onClick={() => onRemoveProperty(idx)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '24px' }}>
          <button
            type="button"
            className="btn btn-success"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onSaveCertificate}
            disabled={saving}
          >
            <CheckCircle size={18} /> {saving ? 'Saving Record...' : 'Save Certificate Record'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MtcForm;
