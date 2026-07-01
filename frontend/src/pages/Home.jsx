import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsAPI, servicesAPI, testimonialsAPI, blogAPI, statsAPI } from '../utils/api';
import './Home.css';

// Placeholder image using gradient when no image is available
function ProjectCard({ project, index }) {
  const gradients = [
    'linear-gradient(135deg, #1a1a1a 0%, #2d2217 100%)',
    'linear-gradient(135deg, #1a1a1a 0%, #1a1f2e 100%)',
    'linear-gradient(135deg, #1a1a1a 0%, #1f1a2e 100%)',
  ];
  return (
    <Link to={`/portfolio/${project.id}`} className="project-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="project-img img-overlay">
        {project.cover_image_url ? (
          <img src={project.cover_image_url} alt={project.title} loading="lazy" />
        ) : (
          <div className="img-placeholder" style={{ background: gradients[index % 3] }}>
            <span className="placeholder-label">{project.style_display}</span>
          </div>
        )}
        <div className="project-overlay">
          <span className="view-label">View Project</span>
        </div>
      </div>
      <div className="project-info">
        <div className="project-meta">
          <span>{project.room_type_display}</span>
          <span>·</span>
          <span>{project.location}</span>
        </div>
        <h3>{project.title}</h3>
      </div>
    </Link>
  );
}

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < rating ? 'var(--bronze-light)' : 'none'} stroke="var(--bronze-light)" strokeWidth="1.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    projectsAPI.getFeatured().then(r => setProjects(r.data.results || r.data)).catch(() => {});
    servicesAPI.getAll({ featured: true }).then(r => setServices(r.data.results || r.data)).catch(() => {});
    testimonialsAPI.getFeatured().then(r => setTestimonials(r.data.results || r.data)).catch(() => {});
    blogAPI.getAll().then(r => setPosts((r.data.results || r.data).slice(0, 3))).catch(() => {});
    statsAPI.get().then(r => setStats(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const timer = setInterval(() => {
      setActiveTestimonial(i => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials]);

  return (
    <main className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content container">
          <div className="hero-badge">
            <span className="eyebrow">Interior Design Studio · Est. Madurai</span>
          </div>
          <h1 className="display-xl hero-headline">
            Spaces That<br />
            <em className="bronze-text">Tell Your</em><br />
            Story
          </h1>
          <p className="hero-sub">
            We design interiors that feel inevitable — as if they could belong to no one else.
            Premium residential, commercial, and hospitality design across Tamil Nadu.
          </p>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn-primary">
              <span>Explore Portfolio</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/contact" className="btn-ghost">
              <span>Start a Conversation</span>
              <span className="arrow">→</span>
            </Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── STATS ── */}
      {stats && (
        <section className="stats-bar">
          <div className="container stats-inner">
            <div className="stat-item">
              <strong>{stats.total_projects}+</strong>
              <span>Projects Completed</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>8+</strong>
              <span>Years of Excellence</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>100%</strong>
              <span>Client Satisfaction</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <strong>{stats.total_services}+</strong>
              <span>Design Services</span>
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURED PROJECTS ── */}
      <section className="section featured-projects">
        <div className="container">
          <div className="section-header-inline">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="display-md">Portfolio Highlights</h2>
            </div>
            <Link to="/portfolio" className="btn-ghost">
              <span>View All Projects</span>
              <span className="arrow">→</span>
            </Link>
          </div>
          <div className="projects-grid">
            {projects.length > 0 ? projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            )) : (
              // Skeleton cards when loading
              [...Array(3)].map((_, i) => (
                <div key={i} className="project-card skeleton">
                  <div className="project-img skeleton-box" />
                  <div className="project-info">
                    <div className="skeleton-line short" />
                    <div className="skeleton-line" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Do</span>
            <h2 className="display-md">Design Services</h2>
            <p>From concept to completion, we handle every detail of your interior journey with precision and care.</p>
          </div>
          <div className="services-grid grid-3">
            {services.length > 0 ? services.map((service, i) => (
              <div key={service.id} className="service-card card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="service-icon">{service.icon || '✦'}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.price_starting_from && (
                  <div className="service-price">
                    <span className="eyebrow">Starting from</span>
                    <strong>₹{Number(service.price_starting_from).toLocaleString('en-IN')}</strong>
                  </div>
                )}
              </div>
            )) : (
              [...Array(3)].map((_, i) => (
                <div key={i} className="service-card card skeleton">
                  <div className="skeleton-box icon-skeleton" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                </div>
              ))
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/services" className="btn-primary"><span>All Services</span></Link>
          </div>
        </div>
      </section>

      {/* ── PROCESS STRIP ── */}
      <section className="process-strip">
        <div className="container">
          <div className="process-inner">
            <div className="process-step">
              <div className="step-num">01</div>
              <div>
                <h4>Discover</h4>
                <p>We learn your lifestyle, preferences, and the feeling you want your space to evoke.</p>
              </div>
            </div>
            <div className="process-line" />
            <div className="process-step">
              <div className="step-num">02</div>
              <div>
                <h4>Design</h4>
                <p>Concept boards, 3D renders, and material palettes — refined until every detail is right.</p>
              </div>
            </div>
            <div className="process-line" />
            <div className="process-step">
              <div className="step-num">03</div>
              <div>
                <h4>Execute</h4>
                <p>Flawless on-site execution with our trusted network of craftspeople and vendors.</p>
              </div>
            </div>
            <div className="process-line" />
            <div className="process-step">
              <div className="step-num">04</div>
              <div>
                <h4>Style</h4>
                <p>Final art, décor, and finishing touches that transform a room into a sanctuary.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <section className="section testimonials-section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Client Voices</span>
              <h2 className="display-md">What Our Clients Say</h2>
            </div>
            <div className="testimonials-carousel">
              <div className="testimonial-active">
                <StarRating rating={testimonials[activeTestimonial]?.rating || 5} />
                <blockquote>
                  "{testimonials[activeTestimonial]?.message}"
                </blockquote>
                <div className="testimonial-author">
                  <strong>{testimonials[activeTestimonial]?.client_name}</strong>
                  {testimonials[activeTestimonial]?.client_role && (
                    <span className="pearl-text"> · {testimonials[activeTestimonial].client_role}</span>
                  )}
                  {testimonials[activeTestimonial]?.location && (
                    <span className="ash-text">, {testimonials[activeTestimonial].location}</span>
                  )}
                </div>
              </div>
              <div className="testimonial-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === activeTestimonial ? 'active' : ''}`}
                    onClick={() => setActiveTestimonial(i)}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── JOURNAL PREVIEW ── */}
      {posts.length > 0 && (
        <section className="section journal-preview">
          <div className="container">
            <div className="section-header-inline">
              <div>
                <span className="eyebrow">Our Journal</span>
                <h2 className="display-md">Ideas & Insights</h2>
              </div>
              <Link to="/journal" className="btn-ghost">
                <span>All Articles</span>
                <span className="arrow">→</span>
              </Link>
            </div>
            <div className="blog-grid grid-3">
              {posts.map((post, i) => (
                <Link to={`/journal/${post.slug}`} key={post.id} className="blog-card card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="blog-tag">
                    <span className="eyebrow">{post.tag_display}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta">
                    <span>{post.read_time_minutes} min read</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CONTACT CTA ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-content">
            <span className="eyebrow">Ready to Begin?</span>
            <h2 className="display-md">Let's Design Your Space</h2>
            <p>Share your vision with us. We'll respond within 24 hours to discuss your project.</p>
          </div>
          <Link to="/contact" className="btn-primary cta-btn">
            <span>Start a Conversation</span>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

    </main>
  );
}
