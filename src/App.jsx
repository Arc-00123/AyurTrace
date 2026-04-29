import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Leaf, Search, Map, PlusCircle } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import CollectorPortal from './pages/CollectorPortal';
import ConsumerTracker from './pages/ConsumerTracker';
import './index.css';

import 'leaflet/dist/leaflet.css';

function Nav() {
  const location = useLocation();
  
  return (
    <header>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Leaf color="var(--accent-light)" />
          <span>AyurTrace</span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <Map size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Dashboard
          </Link>
          <Link to="/collect" className={`nav-link ${location.pathname === '/collect' ? 'active' : ''}`}>
            <PlusCircle size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Collector Portal
          </Link>
          <Link to="/track" className={`nav-link ${location.pathname === '/track' ? 'active' : ''}`}>
            <Search size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Consumer Track
          </Link>
        </nav>
      </div>
    </header>
  );
}

function App() {
  return (
    <Router>
      <Nav />
      <main className="fade-in">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/collect" element={<CollectorPortal />} />
          <Route path="/track" element={<ConsumerTracker />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
