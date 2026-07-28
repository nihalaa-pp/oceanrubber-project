# Ocean Rubber Factory LLC - Material Test Certificate (MTC) System

An end-to-end full-stack web application designed for generating, previewing, and managing official Material Test Certificates (MTC) conforming to the **BS EN 10204 3.1** standard.

## 🚀 Project Architecture

This repository contains both the **Frontend** and **Backend** applications:

```
ORFProject/
├── oceanrub-fe/    # React + Vite Frontend App (Port 5173)
└── oceanrub-be/    # Node.js + Express Backend API (Port 3000)
```

### 1. Frontend (`oceanrub-fe`)
- **Framework**: React 18 + Vite
- **Styling**: Modern Custom CSS & Glassmorphism design system
- **Features**:
  - Live side-by-side printable A4 certificate preview.
  - Auto-fetch next certificate number & current date.
  - Automatic compound property specifications loading from Master Data.
  - One-click **PDF Export** (`html2pdf.js`) formatted for single-page A4 printing.
  - Full-page **Saved Certificates Database** (`/listing`) with search & filter.

### 2. Backend (`oceanrub-be`)
- **Runtime**: Node.js
- **Database**: SQLite & JSON persistence
- **Endpoints**:
  - `GET /api/compounds` - Fetch master compound grades & test specifications
  - `POST /api/compounds` - Save new compound grade
  - `GET /api/certificates` - Fetch all saved MTC records
  - `POST /api/certificates` - Create & store new MTC certificate record
  - `GET /api/certificates/next-no` - Auto-generate next certificate number

---

## 🛠️ How to Run Locally

### Prerequisites
- **Node.js**: v18+
- **Yarn** or **npm**

### Step 1: Start Backend Server
```bash
cd oceanrub-be
yarn install
yarn start
```
*Backend API will run on `http://127.0.0.1:3000`*

### Step 2: Start Frontend Development App
```bash
cd oceanrub-fe
yarn install
yarn dev
```
*Frontend App will run on `http://localhost:5173`*

---

## 📄 License
Internal application developed for **Ocean Rubber Factory LLC**.
