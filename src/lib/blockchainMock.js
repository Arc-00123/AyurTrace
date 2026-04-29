import CryptoJS from 'crypto-js';

class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return CryptoJS.SHA256(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data)).toString();
  }
}

class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  createGenesisBlock() {
    return new Block(0, new Date().toISOString(), { status: 'Genesis Block' }, '0');
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(newBlock) {
    newBlock.previousHash = this.getLatestBlock().hash;
    newBlock.hash = newBlock.calculateHash();
    this.chain.push(newBlock);
  }

  getHistoryForBatch(batchId) {
    return this.chain.filter(block => block.data.batchId === batchId);
  }

  getAllBatches() {
    const batches = new Map();
    this.chain.forEach(block => {
      if (block.index > 0 && block.data.batchId) {
        batches.set(block.data.batchId, block.data);
      }
    });
    return Array.from(batches.values());
  }
}

export const TraceabilityLedger = new Blockchain();

export const recordTransaction = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const parentBlock = TraceabilityLedger.getLatestBlock();
      const newBlock = new Block(
        parentBlock.index + 1,
        new Date().toISOString(),
        data
      );
      TraceabilityLedger.addBlock(newBlock);
      localStorage.setItem('botanical-ledger', JSON.stringify(TraceabilityLedger.chain));
      resolve(newBlock);
    }, 800);
  });
};

export const loadLedger = () => {
    const stored = localStorage.getItem('botanical-ledger');
    if (stored) {
        const parsedChain = JSON.parse(stored);
        TraceabilityLedger.chain = parsedChain.map(data => {
            const block = new Block(data.index, data.timestamp, data.data, data.previousHash);
            block.hash = data.hash;
            return block;
        });
    } else {
        cryptoSeed();
    }
}

const cryptoSeed = async () => {
    const batchId = 'BATCH-AW-2026-001';
    
    TraceabilityLedger.addBlock(new Block(1, '2026-04-10T08:30:00Z', {
        batchId,
        species: 'Withania somnifera (Ashwagandha)',
        quantity: '500 kg',
        status: 'Collected',
        actor: 'Tribal Collector Co-op',
        location: { lat: 28.5355, lng: 77.3910, name: 'Western Ghats Forest Zone' }
    }));

    TraceabilityLedger.addBlock(new Block(2, '2026-04-12T14:20:00Z', {
        batchId,
        species: 'Withania somnifera',
        quantity: '480 kg (20kg rejected)',
        status: 'Quality Verified',
        actor: 'Central Processing Authority',
        location: { lat: 19.0760, lng: 72.8777, name: 'Mumbai Processing Hub' },
        qualityScore: '98 - Premium Grade A'
    }));

    TraceabilityLedger.addBlock(new Block(3, '2026-04-15T11:00:00Z', {
        batchId,
        species: 'Withania somnifera Extract',
        quantity: '100 Kg Extract',
        status: 'Manufactured into Product',
        actor: 'AyurMed Pharma',
        location: { lat: 12.9716, lng: 77.5946, name: 'Bangalore Manufacturing' },
        product: 'Ashwagandha Root Extract Capsules 500mg'
    }));
    
    const batchId2 = 'BATCH-BR-2026-002';
    TraceabilityLedger.addBlock(new Block(4, '2026-04-20T09:45:00Z', {
        batchId: batchId2,
        species: 'Bacopa monnieri (Brahmi)',
        quantity: '120 kg',
        status: 'Collected',
        actor: 'Eastern Hill Tribes Association',
        location: { lat: 25.5941, lng: 85.1376, name: 'Bihar Wetlands' }
    }));
    
    localStorage.setItem('botanical-ledger', JSON.stringify(TraceabilityLedger.chain));
}

loadLedger();
