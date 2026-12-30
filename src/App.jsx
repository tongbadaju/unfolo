import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import UploadPage from './pages/UploadPage';
import Tutorial from './pages/Tutorial';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-ink)]">
        <Navbar />
        <main className="flex-1 w-full pt-16">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/tutorial" element={<Tutorial />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
