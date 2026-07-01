import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsAPI } from '../utils/api';
import './Portfolio.css';

const FILTERS = [
  { label: 'All', value: '' },
  { label: 'Luxury', value: 'luxury' },
  { label: 'Contemporary', value: 'contemporary' },
  { label: 'Minimalist', value: 'minimalist' },
  { label: 'Industrial', value: 'industrial' },
  { label: 'Classic', value: 'classic' },
];

const ROOM_FILTERS = [
  { label: 'All Rooms', value: '' },
  { label: 'Full Home', value: 'full' },
  { label: 'Living Room', value: 'living' },
  { label: 'Bedroom', value: 'bedroom' },
  { label: 'Kitchen', value: 'kitchen' },
  { label: 'Office', value: 'office' },
  { label: 'Commercial', value: 'commercial' },
];

const GRADIENTS = [
  'linear-gradient(135deg, #1a1a1a 0%, #2d2217 100%)',
  'linear-gradient(135deg, #1a1a1a 0%, #1a1f2e 100%)',
  'linear-gradient(135deg, #1f1a2e 0%, #1a1a1a 100%)',
  'linear-gradient(135deg, #1a2a1a 0%, #1a1a1a 100%)',
  'linear-gradient(135deg, #2a1a1a 0%, #1a1a1a 100%)',
];

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStyle, setActiveStyle] = useState('');
  const [activeRoom, setActiveRoom] = useState('');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activeStyle) params.style = activeStyle;
    if (activeRoom) params.room_type = activeRoom;

    projectsAPI.getAll(params)
      .then(r => setProjects(r.data.results || r.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, [activeStyle, activeRoom]);

  return (
    <main className="portfolio-page">
      <div className="page-hero container">
        <span className="eyebrow">Our Work</span>
        <h1 className="display-lg">Portfolio</h1>
        <p>A curated selection of projects across residential, commercial, and hospitality design.</p>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="container filters-inner">
          <div className="filter-group">
            <span className="filter-label">Style</span>
            <div className="filter-pills">
              {FILTERS.map(f => (
                <button
                  key={f.value}
                  className={`filter-pill ${activeStyle === f.value ? 'active' : ''}`}
                  onClick={() => setActiveStyle(f.value)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span className="filter-label">Space</span>
            <div className="filter-pills">
              {ROOM_FILTERS.map(f => (
                <button
                  key={f.value}
                  className={`filter-pill ${activeRoom === f.value ? 'active' : ''}`}
                  onClick={() => setActiveRoom(f.value)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container portfolio-grid-wrap">
        {loading ? (
          <div className="portfolio-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="portfolio-item skeleton">
                <div className="portfolio-img skeleton-box" />
                <div className="portfolio-info">
                  <div className="skeleton-line short" />
                  <div className="skeleton-line" />
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="empty-state">
            <p>No projects found for the selected filters.</p>
            <button className="btn-ghost" onClick={() => { setActiveStyle(''); setActiveRoom(''); }}>
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          <div className="portfolio-grid">
            {projects.map((p, i) => (
              <Link
                key={p.id}
                to={`/portfolio/${p.id}`}
                className={`portfolio-item ${i === 0 || i === 5 ? 'large' : ''}`}
              >
                <div className="portfolio-img img-overlay">
                  {p.cover_image_url ? (
                    <img src={p.cover_image_url} alt={p.title} loading="lazy" />
                  ) : (
                    <div style={{ background: GRADIENTS[i % 5], width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--ash)', fontStyle: 'italic' }}>{p.style_display}</span>
                    </div>
                  )}
                  <div className="portfolio-hover">
                    <div className="portfolio-hover-content">
                      <span className="eyebrow">{p.room_type_display}</span>
                      <h3>{p.title}</h3>
                      <span className="portfolio-location">{p.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
