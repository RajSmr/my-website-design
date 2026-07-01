import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogAPI } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import './BlogDetail.css';

export default function BlogDetail() {
  const { slug } = useParams();
  const { data: post, loading, error } = useFetch(() => blogAPI.getBySlug(slug), [slug]);

  if (loading) return (
    <main className="blog-detail-page">
      <div className="container blog-detail-content">
        <div className="skeleton-line short" style={{ marginBottom: '1rem' }} />
        <div className="skeleton-line" style={{ height: 50, marginBottom: '2rem' }} />
        <div className="skeleton-box" style={{ height: 400, marginBottom: '3rem' }} />
        {[...Array(5)].map((_, i) => <div key={i} className="skeleton-line" style={{ marginBottom: '1rem' }} />)}
      </div>
    </main>
  );

  if (error || !post) return (
    <main className="blog-detail-page">
      <div className="container" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: '1rem' }}>Article Not Found</h2>
        <Link to="/journal" className="btn-ghost"><span>Back to Journal</span><span className="arrow">→</span></Link>
      </div>
    </main>
  );

  return (
    <main className="blog-detail-page">
      <div className="blog-detail-hero container">
        <Link to="/journal" className="btn-ghost back-btn">
          <span>← Back to Journal</span>
        </Link>
        <div className="blog-detail-header">
          <span className="eyebrow">{post.tag_display}</span>
          <h1 className="display-lg">{post.title}</h1>
          <div className="blog-detail-meta">
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.read_time_minutes} min read</span>
            <span>·</span>
            <span>{new Date(post.published_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {post.cover_image_url && (
        <div className="blog-cover container">
          <img src={post.cover_image_url} alt={post.title} />
        </div>
      )}

      <div className="container blog-detail-content">
        <div className="blog-excerpt">{post.excerpt}</div>
        <div className="blog-body">
          {post.content.split('\n').map((para, i) =>
            para.trim() ? <p key={i}>{para}</p> : null
          )}
        </div>
        <div className="blog-detail-footer">
          <Link to="/journal" className="btn-ghost">
            <span>← All Articles</span>
          </Link>
          <Link to="/contact" className="btn-primary">
            <span>Start a Project</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
