import React, { useState } from 'react';
import { recordTransaction } from '../lib/blockchainMock';
import { MapPin, UploadCloud, CheckCircle } from 'lucide-react';

function CollectorPortal() {
  const [formData, setFormData] = useState({
    species: 'Withania somnifera (Ashwagandha)',
    quantity: '',
    actor: '',
    lat: '',
    lng: '',
    locName: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBlock, setSuccessBlock] = useState(null);

  const locMock = [
    { name: 'Western Ghats Forest Zone', lat: 28.5355, lng: 77.3910 },
    { name: 'Bihar Wetlands', lat: 25.5941, lng: 85.1376 },
    { name: 'Himalayan Foothills', lat: 31.1048, lng: 77.1734 }
  ];

  const handleLocFill = (loc) => {
    setFormData({ ...formData, lat: loc.lat, lng: loc.lng, locName: loc.name });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessBlock(null);
    
    const batchId = `BATCH-${formData.species.includes('Ashwa') ? 'AW' : 'OT'}-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

    const newBlock = await recordTransaction({
      batchId,
      species: formData.species,
      quantity: formData.quantity + ' kg',
      status: 'Collected',
      actor: formData.actor,
      location: { lat: parseFloat(formData.lat), lng: parseFloat(formData.lng), name: formData.locName }
    });

    setIsSubmitting(false);
    setSuccessBlock(newBlock);
    setFormData({ ...formData, quantity: '', actor: '' });
  };

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
        <UploadCloud size={32} color="var(--accent-light)" />
        Tribal Collector Portal
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
        Register a newly harvested botanical batch onto the distributed ledger for immutable geo-tagging.
      </p>

      {successBlock && (
        <div className="glass-panel" style={{ background: 'rgba(34, 197, 94, 0.1)', borderColor: 'var(--accent-green)', marginBottom: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-light)' }}>
            <CheckCircle size={24} /> Block successfully mined!
          </h3>
          <p>Batch ID: <strong>{successBlock.data.batchId}</strong></p>
          <div style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
            Txn Hash: {successBlock.hash}
          </div>
        </div>
      )}

      <form className="glass-panel" onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label>Botanical Species</label>
          <select 
            value={formData.species}
            onChange={(e) => setFormData({ ...formData, species: e.target.value })}
            required
          >
            <option>Withania somnifera (Ashwagandha)</option>
            <option>Bacopa monnieri (Brahmi)</option>
            <option>Ocimum tenuiflorum (Tulsi)</option>
            <option>Curcuma longa (Turmeric root)</option>
          </select>
        </div>

        <div className="grid grid-cols-2">
          <div>
            <label>Quantity Collected (in kg)</label>
            <input 
              type="number" 
              placeholder="e.g. 50" 
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required 
            />
          </div>
          <div>
            <label>Collector / Co-op Name</label>
            <input 
              type="text" 
              placeholder="e.g. Kerala Vana Samrakshana Samithi" 
              value={formData.actor}
              onChange={(e) => setFormData({ ...formData, actor: e.target.value })}
              required 
            />
          </div>
        </div>

        <div style={{ marginTop: '1rem', marginBottom: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <MapPin size={16} /> Geo-Location Metadata
          </label>
          <p style={{ fontSize: '0.8rem', margin: 0, marginBottom: '1rem' }}>
            Auto-fill mock coordinates for demo purposes:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            {locMock.map((loc, i) => (
              <button 
                type="button" 
                key={i} 
                className="btn btn-outline"
                style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                onClick={() => handleLocFill(loc)}
              >
                {loc.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3">
            <div>
              <label>Latitude</label>
              <input type="number" step="0.0001" value={formData.lat} onChange={(e) => setFormData({ ...formData, lat: e.target.value })} required />
            </div>
            <div>
              <label>Longitude</label>
              <input type="number" step="0.0001" value={formData.lng} onChange={(e) => setFormData({ ...formData, lng: e.target.value })} required />
            </div>
            <div>
              <label>Location Name</label>
              <input type="text" value={formData.locName} onChange={(e) => setFormData({ ...formData, locName: e.target.value })} required />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '1rem' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Mining Block...' : 'Publish to Blockchain Ledger'}
        </button>
      </form>
    </div>
  );
}

export default CollectorPortal;
