# AyurTrace - Blockchain Botanical Traceability System 🌿⛓️

**AyurTrace** is a decentralized, blockchain-based traceability platform designed to ensure the purity, authenticity, and fair compensation in the Ayurvedic botanical supply chain. Built for transparency, it empowers tribal wild-collectors while providing consumers with verifiable proof of origin.

## 🚀 The Problem

The Ayurvedic and herbal medicine industry faces significant challenges:
- **Adulteration & Impurity:** Lack of visibility into the origin of herbs leads to low-quality or fake botanicals entering the supply chain.
- **Exploitation of Collectors:** Tribal wild-collectors often do not receive fair financial compensation for their efforts.
- **Opaque Supply Chains:** Consumers cannot verify the journey of their medicines from forest to pharmacy.

## 💡 Our Solution

AyurTrace solves these issues by bringing the entire supply chain onto a distributed ledger:
1. **Immutable Geo-Tagging:** Every batch of herbs is registered on the blockchain at the point of collection with precise geo-location data.
2. **End-to-End Traceability:** Track the journey of botanicals across different actors—from Collectors to Processing Hubs to Pharmaceutical Manufacturers.
3. **Fair Compensation:** Transparent tracking ensures that original collectors are recognized and fairly compensated.
4. **Consumer Trust:** End-users can view the complete, tamper-proof history of their Ayurvedic products.

## ✨ Features

- **Tribal Collector Portal:** Easy-to-use interface for wild-collectors to log newly harvested batches with geo-location metadata.
- **Live Origins Map:** An interactive dashboard providing a real-time, geographical view of active and verified botanical batches across India.
- **Consumer Tracker:** Verify the authenticity and history of a product by searching its Batch ID.
- **Mock Blockchain Ledger:** A locally simulated distributed ledger demonstrating block mining, cryptographic hashing (SHA-256), and immutable transaction history.

## 🛠️ Technology Stack

- **Frontend:** React, Vite
- **Routing:** React Router DOM
- **Maps:** React Leaflet, OpenStreetMap
- **Icons:** Lucide React
- **Cryptography:** Crypto-JS (for simulated blockchain hashing)
- **Styling:** Vanilla CSS with custom glassmorphism design system

## ⚙️ Running Locally

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. **Open your browser** and navigate to `http://localhost:5173`.

## 📖 How to Use

1. **Dashboard:** View the active batches, verified blocks, and completed products. Explore the live origins map to see where herbs are being collected.
2. **Collector Portal:** Simulate the collection of a new batch. Select a species, enter quantity, and auto-fill geo-location data to mine a new block.
3. **Consumer Track:** Search for existing batches (e.g., `BATCH-AW-2026-001` or `BATCH-BR-2026-002`) to see their full immutable history on the ledger.

## 🏆 Hackathon Project

This project was built to demonstrate the powerful intersection of decentralized ledger technology and traditional medicine supply chains. It serves as a proof-of-concept for creating a fairer, purer, and more transparent botanical ecosystem.
