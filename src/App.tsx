import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Specialties from './pages/Specialties';
import AuditForm from './pages/AuditForm';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans antialiased text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/specialties" element={<Specialties />} />
            <Route path="/specialties/:specialtyId" element={<Specialties />} />
            <Route path="/audit" element={<AuditForm />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
