import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const TEAM = [
  { name: 'Priya Krishnamurthy', role: 'Founder & Principal Designer', bio: '15 years crafting interiors across Tamil Nadu and beyond. Trained in Milan, rooted in Madurai.' },
  { name: 'Arun Selvam', role: 'Senior Interior Designer', bio: 'Specialises in luxury residential and hospitality projects. Known for his mastery of materials and lighting.' },
  { name: 'Divya Nair', role: 'Project Manager', bio: 'Ensures every project is delivered on time and on budget — without compromising on a single detail.' },
];

const VALUES = [
  { icon: '◈', title: 'Intentional Design', desc: 'Every choice — from the hinge to the hue — is deliberate and considered.' },
  { icon: '◈', title: 'Client First', desc: 'Your life goes in the spaces we design. We listen before we draw.' },
  { icon: '◈', title: 'Craftsmanship', desc: 'We work with the finest craftspeople in Tamil Nadu and source materials that age beautifully.' },
  { icon: '◈', title: 'Transparency', desc: 'No hidden costs, no surprises. Every decision and invoice is fully visible to you.' },
];

export default function About() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="about-hero-text">
            <span className="eyebrow">Our Story</span>
            <h1 className="display-lg">
              Design is<br />
              <em className="bronze-text">the art of</em><br />
              listening
            </h1>
            <p>My Website Design was founded on a single belief: that a truly great interior can only emerge from a deep understanding of the person who will live — or work — inside it.</p>
            <p>Based in Madurai, we serve clients across Tamil Nadu and South India. Every project is led by our principal designer, ensuring quality and personal attention at every stage.</p>
          </div>
          <div className="about-hero-visual">
            <div className="about-img-block">
              <div className="about-img-placeholder">
                <div className="about-img-inner">
                  <span className="display-xl" style={{ opacity: 0.1, color: 'var(--bronze)' }}>M</span>
                </div>
              </div>
              <div className="about-img-tag">
                <strong>8+</strong>
                <span>Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What Drives Us</span>
            <h2 className="display-md">Our Values</h2>
          </div>
          <div className="grid-4">
            {VALUES.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The People</span>
            <h2 className="display-md">Meet the Studio</h2>
            <p>A small, dedicated team of designers, project managers, and craftspeople united by an obsession with quality.</p>
          </div>
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <div key={i} className="team-card card">
                <div className="team-avatar">
                  <span>{member.name.charAt(0)}</span>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="eyebrow">{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section about-cta">
        <div className="container cta-inner">
          <div className="cta-content">
            <span className="eyebrow">Work With Us</span>
            <h2 className="display-md">Let's Build Something Remarkable</h2>
            <p>Whether you have a clear vision or a blank canvas, we'd love to hear about your project.</p>
          </div>
          <Link to="/contact" className="btn-primary cta-btn">
            <span>Start a Conversation</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
