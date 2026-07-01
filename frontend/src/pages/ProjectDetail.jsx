import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsAPI } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const { data: project, loading, error } = useFetch(() => projectsAPI.getById(id), [id]);

  if (loading) return (
    <main className="project-detail-page">
      <div className="container" style={{ paddingTop: '9rem' }}>
        <div className="skeleton-box" style={{ height: 500, marginBottom: '3rem' }} />
        <div className="skeleton-line" style={{ height: 40, width: '60%', marginBottom: '1rem' }} />
        <div className="skeleton-line short" />
      </div>
    </main>
  );

  if (error || !project) return (
    <main className="project-detail-page">
      <div className="container" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: '1rem' }}>Project Not Found</h2>
        <Link to="/portfolio" className="btn-ghost"><span>Back to Portfolio</span><span className="arrow">→</span></Link>
      </div>
    </main>
  );

  const stats = [
    project.location && { label: 'Location', value: project.location },
    project.style_display && { label: 'Style', value: project.style_display },
    project.room_type_display && { label: 'Space', value: project.room_type_display },
    project.area_sqft && { label: 'Area', value: `${project.area_sqft.toLocaleString()} sq ft` },
    project.duration_weeks && { label: 'Duration', value: `${project.duration_weeks} weeks` },
    project.year_completed && { label: 'Year', value: project.year_completed },
  ].filter(Boolean);

  return (
    <main className="project-detail-page">
      {/* Hero */}
      <div className="project-hero">
        {project.cover_image_url ? (
          <img src={project.cover_image_url} alt={project.title} />
        ) : (
          <div className="project-hero-placeholder">
            <span className="display-xl" style={{ opacity: 0.06, color: 'var(--bronze)' }}>{project.style_display}</span>
          </div>
        )}
        <div className="project-hero-overlay">
          <div className="container project-hero-content">
            <span className="eyebrow">{project.room_type_display} · {project.location}</span>
            <h1 className="display-lg">{project.title}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container project-detail-body">
        <Link to="/portfolio" className="btn-ghost back-btn">
          <span>← Back to Portfolio</span>
        </Link>

        <div className="project-layout">
          <div className="project-description">
            <span className="eyebrow">About this Project</span>
            <div className="divider" />
            <p>{project.description}</p>
          </div>
          <div className="project-stats">
            {stats.map((stat, i) => (
              <div key={i} className="project-stat">
                <span className="eyebrow">{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <div className="project-gallery">
            <span className="eyebrow">Gallery</span>
            <div className="divider" />
            <div className="gallery-grid">
              {project.images.map((img, i) => (
                <div key={img.id} className={`gallery-item ${i === 0 ? 'large' : ''}`}>
                  <img src={img.image_url || img.image} alt={img.caption || project.title} loading="lazy" />
                  {img.caption && <p className="gallery-caption">{img.caption}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="project-detail-cta">
          <h2 className="display-md">Love What You See?</h2>
          <p>Let's create something this remarkable for your space.</p>
          <Link to="/contact" className="btn-primary"><span>Start a Conversation</span></Link>
        </div>
      </div>
    </main>
  );
}
