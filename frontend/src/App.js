import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import About from './pages/About';
import Journal from './pages/Journal';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<ProjectDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', fontFamily: 'var(--font-display)' }}>
              <h1 style={{ fontSize: '5rem', fontWeight: 300, color: 'var(--bronze-light)', lineHeight: 1 }}>404</h1>
              <p style={{ color: 'var(--pearl)', fontSize: '1.2rem', fontStyle: 'italic' }}>This page doesn't exist.</p>
              <a href="/" className="btn-ghost" style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>Go Home</span><span>→</span>
              </a>
            </div>
          } />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
