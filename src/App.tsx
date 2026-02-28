import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Team from './pages/Team';
import About from './pages/About';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Membership from './pages/Membership';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/membership" element={<Membership />} />
        {/* Fallback to Home for other routes */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}
