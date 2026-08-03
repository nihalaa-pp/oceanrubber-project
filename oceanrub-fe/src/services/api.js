const defaultBase = typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
  ? 'https://oceanrubber-project.onrender.com/api'
  : 'http://127.0.0.1:3000/api';

const API_BASE = import.meta.env.VITE_API_BASE_URL || defaultBase;

export const fetchCompounds = async () => {
  try {
    const res = await fetch(`${API_BASE}/compounds`);
    if (!res.ok) throw new Error('Failed to fetch compound master data');
    return await res.json();
  } catch (err) {
    console.error('API Error fetchCompounds:', err);
    throw err;
  }
};

export const fetchNextCertNo = async () => {
  try {
    const res = await fetch(`${API_BASE}/certificates/next-no`);
    if (!res.ok) throw new Error('Failed to fetch next certificate number');
    return await res.json();
  } catch (err) {
    console.error('API Error fetchNextCertNo:', err);
    throw err;
  }
};

export const saveCertificate = async (certData) => {
  try {
    const res = await fetch(`${API_BASE}/certificates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(certData),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to save certificate record');
    return data;
  } catch (err) {
    console.error('API Error saveCertificate:', err);
    throw err;
  }
};

export const fetchCertificatesHistory = async () => {
  try {
    const res = await fetch(`${API_BASE}/certificates`);
    if (!res.ok) throw new Error('Failed to fetch certificate history');
    return await res.json();
  } catch (err) {
    console.error('API Error fetchCertificatesHistory:', err);
    throw err;
  }
};

export const saveCompoundMaster = async (compoundData) => {
  try {
    const res = await fetch(`${API_BASE}/compounds`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(compoundData),
    });
    if (!res.ok) throw new Error('Failed to save compound master data');
    return await res.json();
  } catch (err) {
    console.error('API Error saveCompoundMaster:', err);
    throw err;
  }
};
