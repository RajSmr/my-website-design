import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import './Journal.css';

const TAGS = [
  { value: '', label: 'All' },
  { value: 'design-tips', label: 'Design Tips' },
  { value: 'trends', label: 'Trends' },
  { value: 'before-after', label: 'Before & After' },
  { value: 'inspiration', label: 'Inspiration' },
  { value: 'materials', label: 'Materials & Finishes' },
];

export default function Journal() {
  const [activeTag, setActiveTag] = useState('');
  const { data: posts, loading } = useFetch(
    () => blogAPI.getAll(activeTag ? { tag: activeTag } : {}),
    [activeTag]
  );

  return (
    <main className="journal-page">
      <div className="page-hero container">
        <span className="eyebrow">Ideas & Insights</span>
        <h1 className="display-lg">The Journal</h1>
        <p>Design wisdom, project stories, material guides, and trend reports — from our studio to your screen.</p>
      </div>

      <div className="journal-filters">
        <div className="container">
          <div className="filter-pills">
            {TAGS.map(t => (
              <button
                key={t.value}
                className={`filter-pill ${activeTag === t.value ? 'active' : ''}`}
                onClick={() => setActiveTag(t.value)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container journal-grid-wrap">
        {loading ? (
          <div className="journal-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="journal-card card skeleton">
                <div className="skeleton-box" style={{ height: 220 }} />
                <div style={{ padding: '1.5rem' }}>
                  <div className="skeleton-line short" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line" />
                </div>
              </div>
            ))}
          </div>
        ) : !posts || posts.length === 0 ? (
          <div className="empty-state">
            <p>No articles found for this category.</p>
            <button className="btn-ghost" onClick={() => setActiveTag('')}>
              <span>Show All</span><span className="arrow">→</span>
            </button>
          </div>
        ) : (
          <div className="journal-grid">
            {posts.map((post, i) => (
              <Link
                key={post.id}
                to={`/journal/${post.slug}`}
                className={`journal-card card ${i === 0 ? 'featured' : ''}`}
              >
                <div className="journal-cover">
                  {post.cover_image_url ? (
                    <img src={post.cover_image_url} alt={post.title} loading="lazy" />
                  ) : (
                    <div className="journal-cover-placeholder">
                      <span>{post.tag_display}</span>
                    </div>
                  )}
                </div>
                <div className="journal-card-body">
                  <div className="journal-tag">
                    <span className="eyebrow">{post.tag_display}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="journal-meta">
                    <span>{post.author}</span>
                    <span>·</span>
                    <span>{post.read_time_minutes} min read</span>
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
