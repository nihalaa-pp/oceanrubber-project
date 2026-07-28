import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MtcForm from './components/MtcForm';
import MtcPreview from './components/MtcPreview';
import MasterCompoundModal from './components/MasterCompoundModal';
import ListingPage from './components/ListingPage';
import { fetchCompounds, fetchNextCertNo, saveCertificate } from './services/api';

const DEFAULT_COMPOUNDS = [
  {
    id: "comp-orf-ai052",
    name: "AI052 FB: 5792 (High Performance Rubber)",
    polymer: "Synthetic / Nitrile Elastomer (BS EN 10204 3.1)",
    shelfLife: "As per QF-QC-070; Rev.2",
    properties: [
      { id: "p1", description: "1.0 Hardness.", testMethod: "ISO 7619", unit: "Shore A", specification: "70±5", observedValue: "71" },
      { id: "p2", description: "2.0 Tensile Strength, min.", testMethod: "ISO 37", unit: "MPa", specification: "10", observedValue: "11.42" },
      { id: "p3", description: "3.0 Elongation at Break, min.", testMethod: "ISO 37", unit: "%", specification: "250", observedValue: "458.7" },
      { id: "p4", description: "4.0 Compression set, Max. (22 hrs @ 70°C)", testMethod: "ISO 815", unit: "%", specification: "35", observedValue: "22.92" },
      { id: "p5", description: "5.0 Accelerated ageing resistance (70hrs @ 70°C)", testMethod: "ISO 188", unit: "—", specification: "—", observedValue: "—" },
      { id: "p5_1", description: "  5.1 Change in Hardness, Max.", testMethod: "ISO 7619", unit: "Shore A", specification: "+10", observedValue: "+3" },
      { id: "p5_2", description: "  5.2 Change in Tensile Strength, Max.", testMethod: "ISO 37", unit: "%", specification: "-25", observedValue: "-1.48" },
      { id: "p5_3", description: "  5.3 Change in Elongation @ break, Max.", testMethod: "ISO 37", unit: "%", specification: "-25", observedValue: "-11.53" },
      { id: "p6", description: "6.0 Tear Strength, Min.", testMethod: "ISO 34-1 Die C", unit: "kN/m", specification: "26", observedValue: "36.8" }
    ]
  }
];

function App() {
  const [compounds, setCompounds] = useState(DEFAULT_COMPOUNDS);
  const [isMasterOpen, setIsMasterOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  const [formData, setFormData] = useState({
    certNo: 'TC-D-074-26',
    certDate: '11.05.2026',
    refNo: '2304-26',
    poRefDate: '441266000726 dated 27.04.2026',
    customerName: 'M/s ALI & SONS OIL-FIELD SUPPLIES & SERVICES\nCOMPANY OWNED BY ALI & SONS HOLDING COMPANY\nPO.BOX: 915, ABU DHABI,\nUNITED ARAB EMIRATES.',
    itemName: 'Stripper Rubber',
    sizeQty: 'OD350mm×265mmHtx ID 80 - 04 Pcs',
    identNumber: '104815 : 1 to 4',
    specification: 'ASTM D 2000 M5AA 710 A13 B33 G21',
    tempCapability: '-30°C to +80°C',
    soRefNo: '104815',
    doRefDate: '80135287 dt: 07.05.2026',
    selectedCompoundId: 'comp-orf-ai052',
    compoundName: 'AI052 FB: 5792',
    polymer: 'Synthetic / Nitrile Elastomer (BS EN 10204 3.1)',
    shelfLife: 'As per QF-QC-070; Rev.2',
    properties: DEFAULT_COMPOUNDS[0].properties
  });

  useEffect(() => {
    loadInitialData();

    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  const loadInitialData = async () => {
    try {
      const [compoundsData, nextNoData] = await Promise.all([
        fetchCompounds().catch(() => null),
        fetchNextCertNo().catch(() => null),
      ]);
      if (compoundsData && compoundsData.length > 0) {
        setCompounds(compoundsData);
      }
      if (nextNoData && nextNoData.certNo) {
        setFormData((prev) => ({
          ...prev,
          certNo: nextNoData.certNo,
          certDate: nextNoData.certDate,
        }));
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCompoundSelect = (compoundId) => {
    const selected = compounds.find((c) => c.id === compoundId);
    if (selected) {
      setFormData((prev) => ({
        ...prev,
        selectedCompoundId: compoundId,
        compoundName: selected.name,
        polymer: selected.polymer || '',
        shelfLife: selected.shelfLife || '',
        properties: selected.properties ? JSON.parse(JSON.stringify(selected.properties)) : [],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        selectedCompoundId: '',
        compoundName: '',
        polymer: '',
        shelfLife: '',
        properties: [],
      }));
    }
  };

  const handlePropertyChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedProps = [...prev.properties];
      updatedProps[index][field] = value;
      return { ...prev, properties: updatedProps };
    });
  };

  const handleAddProperty = () => {
    setFormData((prev) => ({
      ...prev,
      properties: [
        ...prev.properties,
        { description: '', testMethod: '', unit: '', specification: '', observedValue: '' },
      ],
    }));
  };

  const handleRemoveProperty = (index) => {
    setFormData((prev) => ({
      ...prev,
      properties: prev.properties.filter((_, i) => i !== index),
    }));
  };

  const handleSaveCertificate = async () => {
    if (!formData.refNo?.trim()) return alert('Please enter Ref. Nr.');
    if (!formData.customerName?.trim()) return alert('Please enter Customer Name');
    if (!formData.itemName?.trim()) return alert('Please enter Item / Product Name');
    if (!formData.selectedCompoundId) return alert('Please select a Rubber Compound Grade');

    setSaving(true);
    try {
      await saveCertificate(formData);
      alert(`Certificate ${formData.certNo} successfully saved! Redirecting to Listing...`);
      navigateTo('/listing');
      await handleResetForm();
    } catch (err) {
      console.error('Save certificate error:', err);
      alert(`Failed to save certificate: ${err.message || 'Server error'}`);
    } finally {
      setSaving(false);
    }
  };

  const handleResetForm = async () => {
    try {
      const nextNoData = await fetchNextCertNo().catch(() => null);
      setFormData({
        certNo: nextNoData?.certNo || 'TC-D-075-26',
        certDate: nextNoData?.certDate || '11.05.2026',
        refNo: '',
        poRefDate: '',
        customerName: '',
        itemName: '',
        sizeQty: '',
        identNumber: '',
        specification: '',
        tempCapability: '',
        soRefNo: '',
        doRefDate: '',
        selectedCompoundId: '',
        compoundName: '',
        polymer: '',
        shelfLife: '',
        properties: [],
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleLoadCertificateFromHistory = (item) => {
    setFormData({
      certNo: item.certNo,
      certDate: item.certDate,
      refNo: item.refNo || '',
      poRefDate: item.poRefDate || '',
      customerName: item.customerName || '',
      itemName: item.itemName || '',
      sizeQty: item.sizeQty || '',
      identNumber: item.identNumber || '',
      specification: item.specification || '',
      tempCapability: item.tempCapability || '',
      soRefNo: item.soRefNo || '',
      doRefDate: item.doRefDate || '',
      selectedCompoundId: item.selectedCompoundId || '',
      compoundName: item.compoundName || '',
      polymer: item.polymer || '',
      shelfLife: item.shelfLife || '',
      properties: item.properties || [],
    });
    navigateTo('/');
  };

  return (
    <div className="app-container">
      <Header
        currentPath={currentPath}
        onNavigate={navigateTo}
        onOpenMaster={() => setIsMasterOpen(true)}
        onResetForm={handleResetForm}
      />

      {currentPath === '/listing' ? (
        <ListingPage
          onNavigateToCreate={() => navigateTo('/')}
          onLoadCertificate={handleLoadCertificateFromHistory}
        />
      ) : (
        <main className="main-content">
          <MtcForm
            formData={formData}
            compounds={compounds}
            onChange={handleFormChange}
            onCompoundSelect={handleCompoundSelect}
            onPropertyChange={handlePropertyChange}
            onAddProperty={handleAddProperty}
            onRemoveProperty={handleRemoveProperty}
            onSaveCertificate={handleSaveCertificate}
            saving={saving}
          />

          <MtcPreview formData={formData} />
        </main>
      )}

      <MasterCompoundModal
        isOpen={isMasterOpen}
        onClose={() => setIsMasterOpen(false)}
        onRefresh={loadInitialData}
      />
    </div>
  );
}

export default App;
