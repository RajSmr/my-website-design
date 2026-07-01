import React from 'react';
import { Link } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import './Services.css';

export default function Services() {
  const { data: services, loading } = useFetch(() => servicesAPI.getAll());

  const categories = [
    { key: 'residential', label: 'Residential', icon: '🏠' },
    { key: 'commercial', label: 'Commercial', icon: '🏢' },
    { key: 'hospitality', label: 'Hospitality', icon: '🏨' },
    { key: 'renovation', label: 'Renovation', icon: '🔨' },
  ];

  const grouped = categories.map(cat => ({
    ...cat,
    services: (services || []).filter(s => s.category === cat.key),
  })).filter(cat => cat.services.length > 0);

  const uncategorized = (services || []).filter(s =>
    !categories.find(c => c.key === s.category)
  );

  return (
    <main className="services-page">
      <div className="page-hero container">
        <span className="eyebrow">What We Offer</span>
        <h1 className="display-lg">Design Services</h1>
        <p>End-to-end interior design services — from initial concept through to final styling. We handle every detail so you don't have to.</p>
      </div>

      <div className="container services-content">
        {loading ? (
          <div className="grid-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="service-full-card card skeleton">
                <div className="skeleton-box" style={{ height: 120 }} />
                <div className="skeleton-line" />
                <div className="skeleton-line short" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {grouped.map(cat => (
              <div key={cat.key} className="service-category">
                <div className="category-header">
                  <span className="cat-icon">{cat.icon}</span>
                  <h2>{cat.label}</h2>
                  <div className="divider" />
                </div>
                <div className="grid-3">
                  {cat.services.map(s => (
                    <div key={s.id} className="service-full-card card">
                      <div className="sfc-icon">{s.icon || '✦'}</div>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                      {s.price_starting_from && (
                        <div className="sfc-price">
                          <span className="eyebrow">Starting from</span>
                          <strong>₹{Number(s.price_starting_from).toLocaleString('en-IN')}</strong>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {uncategorized.length > 0 && (
              <div className="grid-3">
                {uncategorized.map(s => (
                  <div key={s.id} className="service-full-card card">
                    <div className="sfc-icon">{s.icon || '✦'}</div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="services-cta">
          <h2 className="display-md">Not Sure Where to Start?</h2>
          <p>Share your space, your vision, and your budget. We'll put together a tailored proposal for free.</p>
          <Link to="/contact" className="btn-primary"><span>Get a Free Consultation</span></Link>
        </div>
      </div>
    </main>
  );
}
