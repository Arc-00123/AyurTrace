import React, { useEffect, useState } from 'react';
import { TraceabilityLedger } from '../lib/blockchainMock';
import MapWidget from '../components/MapWidget';
import { ShieldCheck, Package, MapPin, Layers } from 'lucide-react';

function Dashboard() {
  const [batches, setBatches] = useState([]);
  const [stats, setStats] = useState({ total: 0, manufactured: 0 });

  useEffect(() => {
    const allBatches = TraceabilityLedger.getAllBatches();
    setBatches(allBatches);

    const manufacturedCount = allBatches.filter(b => b.status === 'Manufactured into Product').length;
    setStats({ total: allBatches.length, manufactured: manufacturedCount });
  }, []);

  return (
    <div className="container">
      <div className="flex-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-light)' }}>AyurTrace Ecosystem</h1>
          <p>Real-time view of verified botanical supply chains across India.</p>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(34, 197, 94, 0.2)', padding: '1rem', borderRadius: '50%' }}>
              <Package color="var(--accent-light)" size={28} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Active Batches</p>
              <h2 style={{ margin: 0, fontSize: '2rem' }}>{stats.total}</h2>
            </div>
          </div>
        </div>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
              <ShieldCheck color="#60a5fa" size={28} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Total Verified Blocks</p>
              <h2 style={{ margin: 0, fontSize: '2rem' }}>{TraceabilityLedger.chain.length - 1}</h2>
            </div>
          </div>
        </div>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(234, 179, 8, 0.2)', padding: '1rem', borderRadius: '50%' }}>
              <Layers color="#facc15" size={28} />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Completed Products</p>
              <h2 style={{ margin: 0, fontSize: '2rem' }}>{stats.manufactured}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '2rem' }}>
        <div className="glass-panel" style={{ gridColumn: 'span 2' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <MapPin size={22} color="var(--accent-light)" /> 
            Live Origins Map
          </h2>
          <MapWidget batches={batches} />
        </div>

        <div className="glass-panel">
          <h2 style={{ marginBottom: '1rem' }}>Recent Ledger Activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {TraceabilityLedger.chain.slice().reverse().filter(b => b.index > 0).slice(0, 4).map(block => (
              <div key={block.hash} style={{ borderLeft: '2px solid var(--accent-light)', paddingLeft: '1rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(block.timestamp).toLocaleString()}</div>
                <div style={{ fontWeight: '600' }}>{block.data.batchId || 'System Info'}</div>
                <div style={{ fontSize: '0.9rem' }}>{block.data.status} by {block.data.actor}</div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--border-highlight)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '0.3rem' }}>
                  {block.hash}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
