import React, { useState } from 'react';
import { TraceabilityLedger } from '../lib/blockchainMock';
import MapWidget from '../components/MapWidget';
import { Search, Fingerprint, Activity, Clock } from 'lucide-react';

function ConsumerTracker() {
  const [searchId, setSearchId] = useState('BATCH-AW-2026-001');
  const [history, setHistory] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const blocks = TraceabilityLedger.getHistoryForBatch(searchId);
    setHistory(blocks);
    setSearched(true);
  };

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Consumer Trust & Authenticity</h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '2rem' }}>
          Enter the Batch ID found on your Ayurvedic product's packaging to trace its complete journey from the forest to your hands.
        </p>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', maxWidth: '500px', margin: '0 auto' }}>
          <input 
            type="text" 
            placeholder="e.g. BATCH-AW-2026-001" 
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            style={{ marginBottom: 0 }}
          />
          <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
            <Search size={18} /> Trace Origin
          </button>
        </form>
      </div>

      {searched && history.length === 0 && (
        <div className="glass-panel" style={{ textAlign: 'center', color: '#f87171' }}>
          <p>No records found for this Batch ID. It may not exist on the ledger or the ID is incorrect.</p>
        </div>
      )}

      {history.length > 0 && (
        <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
          
          {/* Timeline View */}
          <div className="glass-panel">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <Clock size={22} color="var(--accent-light)" />
              Immutable Journey
            </h2>
            
            <div className="timeline">
              {history.map((block) => {
                let badgeClass = 'badge-collected';
                if (block.data.status === 'Quality Verified') badgeClass = 'badge-verified';
                if (block.data.status === 'Manufactured into Product') badgeClass = 'badge-manufactured';

                return (
                  <div className="timeline-event fade-in" key={block.hash}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <span className={`badge ${badgeClass}`}>{block.data.status}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(block.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{block.data.actor}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{block.data.location?.name}</p>
                    
                    <div style={{ marginTop: '0.8rem', padding: '0.8rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
                        <div><strong>Species/Product:</strong><br/>{block.data.product || block.data.species}</div>
                        <div><strong>Quantity:</strong><br/>{block.data.quantity}</div>
                        {block.data.qualityScore && <div style={{ gridColumn: '1 / -1' }}><strong>Quality Metrics:</strong><br/><span style={{ color: 'var(--accent-light)' }}>{block.data.qualityScore}</span></div>}
                      </div>

                      <div style={{ marginTop: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                        <Fingerprint size={14} /> 
                        {block.hash.substring(0, 32)}...
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Map View */}
          <div className="glass-panel fade-in">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <Activity size={22} color="var(--accent-light)" />
              Geographic Path
            </h2>
            <MapWidget 
              batches={history.map(b => b.data)} 
              center={[history[0].data.location?.lat || 22.9, history[0].data.location?.lng || 78.6]} 
              zoom={5} 
              height="500px" 
            />
          </div>

        </div>
      )}
    </div>
  );
}

export default ConsumerTracker;
