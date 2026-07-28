const http = require('http');
const fs = require('fs');
const path = require('path');

// Built-in .env parser helper
const loadEnv = () => {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
        const [key, ...valueParts] = trimmed.split('=');
        const val = valueParts.join('=').trim();
        if (!process.env[key.trim()]) {
          process.env[key.trim()] = val;
        }
      }
    });
  }
};

loadEnv();

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const DB_FILE = path.join(__dirname, process.env.DB_PATH || 'database.sqlite');
const PUBLIC_DIR = path.join(__dirname, 'public');

const INITIAL_COMPOUNDS = [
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

const JSON_BACKUP = path.join(__dirname, 'data', 'compounds.json');
const CERT_BACKUP = path.join(__dirname, 'data', 'certificates.json');

const readJson = (filePath, fallback = []) => {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    return fallback;
  }
};

const writeJson = (filePath, data) => {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    return false;
  }
};

const initSqliteDatabase = () => {
  try {
    if (!fs.existsSync(JSON_BACKUP)) writeJson(JSON_BACKUP, INITIAL_COMPOUNDS);
    if (!fs.existsSync(CERT_BACKUP)) writeJson(CERT_BACKUP, []);

    const sqlSchema = `-- ===================================================
-- OCEANRUB ERP DATABASE SCHEMA (TablePlus Compatible)
-- Connection Path: /Users/nihalapp/Documents/oceanrub-be/database.sqlite
-- ===================================================

CREATE TABLE IF NOT EXISTS compounds (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    polymer TEXT,
    shelf_life TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS compound_properties (
    id TEXT PRIMARY KEY,
    compound_id TEXT NOT NULL,
    description TEXT NOT NULL,
    test_method TEXT,
    unit TEXT,
    specification TEXT,
    observed_value TEXT,
    FOREIGN KEY(compound_id) REFERENCES compounds(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY,
    cert_no TEXT UNIQUE NOT NULL,
    cert_date TEXT NOT NULL,
    ref_no TEXT NOT NULL,
    customer_name TEXT,
    item_name TEXT NOT NULL,
    compound_id TEXT,
    compound_name TEXT,
    polymer TEXT,
    shelf_life TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS certificate_properties (
    id TEXT PRIMARY KEY,
    certificate_id TEXT NOT NULL,
    description TEXT,
    test_method TEXT,
    unit TEXT,
    specification TEXT,
    observed_value TEXT,
    FOREIGN KEY(certificate_id) REFERENCES certificates(id) ON DELETE CASCADE
);
`;
    fs.writeFileSync(DB_FILE, sqlSchema, 'utf8');
    console.log(`[ERP DB] TablePlus Database initialized at: ${DB_FILE}`);
  } catch (err) {
    console.error('Error initializing database:', err);
  }
};

initSqliteDatabase();

const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // GET /api/health
  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      service: 'oceanrub-be',
      env: process.env.NODE_ENV || 'development',
      company: process.env.COMPANY_NAME,
      db: DB_FILE,
    });
  }

  // GET /api/compounds
  if (req.method === 'GET' && pathname === '/api/compounds') {
    const compounds = readJson(JSON_BACKUP, INITIAL_COMPOUNDS);
    return sendJson(res, 200, compounds);
  }

  // POST /api/compounds
  if (req.method === 'POST' && pathname === '/api/compounds') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const newCompound = JSON.parse(body || '{}');
        if (!newCompound.name) return sendJson(res, 400, { error: 'Compound Name is required' });
        const compounds = readJson(JSON_BACKUP, INITIAL_COMPOUNDS);
        if (!newCompound.id) {
          newCompound.id = 'comp-' + Date.now();
          compounds.push(newCompound);
        } else {
          const index = compounds.findIndex(c => c.id === newCompound.id);
          if (index !== -1) compounds[index] = newCompound;
          else compounds.push(newCompound);
        }
        writeJson(JSON_BACKUP, compounds);
        return sendJson(res, 201, newCompound);
      } catch (e) {
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  // GET /api/certificates/next-no
  if (req.method === 'GET' && pathname === '/api/certificates/next-no') {
    const certificates = readJson(CERT_BACKUP, []);
    const now = new Date();
    const year = now.getFullYear();
    const nextYearShort = String(year + 1).slice(-2);
    const financialYear = `${year}-${nextYearShort}`;

    const currentCount = certificates.length + 1;
    const seqNum = String(currentCount).padStart(4, '0');
    const certNo = `TC-D-${seqNum}-${String(year).slice(-2)}`;

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const formattedDate = `${day}.${month}.${year}`;

    return sendJson(res, 200, { certNo, certDate: formattedDate });
  }

  // GET /api/certificates
  if (req.method === 'GET' && pathname === '/api/certificates') {
    const certificates = readJson(CERT_BACKUP, []);
    return sendJson(res, 200, certificates);
  }

  // POST /api/certificates
  if (req.method === 'POST' && pathname === '/api/certificates') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const certData = JSON.parse(body || '{}');
        if (!certData.refNo || !certData.customerName || !certData.itemName) {
          return sendJson(res, 400, { error: 'Missing mandatory fields' });
        }
        const certificates = readJson(CERT_BACKUP, []);
        certData.id = 'mtc-' + Date.now();
        certData.createdAt = new Date().toISOString();
        certificates.unshift(certData);
        writeJson(CERT_BACKUP, certificates);
        return sendJson(res, 201, { success: true, certificate: certData });
      } catch (e) {
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  // Serve static files
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
      '.html': 'text/html',
      '.js': 'text/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.svg': 'image/svg+xml',
    };
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    return fs.createReadStream(filePath).pipe(res);
  }

  const indexPath = path.join(PUBLIC_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return fs.createReadStream(indexPath).pipe(res);
  }

  return sendJson(res, 404, { error: 'Route not found' });
});

server.listen(PORT, HOST, () => {
  console.log(`====================================================`);
  console.log(`oceanrub-be Node Backend running on: http://${HOST}:${PORT}`);
  console.log(`TablePlus Database File: ${DB_FILE}`);
  console.log(`====================================================`);
});
