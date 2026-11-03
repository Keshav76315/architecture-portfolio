import { useState, useEffect } from 'react';
import './InquiriesListPage.css';

export default function InquiriesListPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  async function fetchInquiries() {
    try {
      const res = await fetch('/api/admin/inquiries', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch inquiries');
      const data = await res.json();
      setInquiries(data.inquiries);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (!res.ok) throw new Error('Failed to update status');
      
      const data = await res.json();
      setInquiries(prev => prev.map(inv => inv.id === id ? data.inquiry : inv));
    } catch (err) {
      alert(err.message);
    }
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return <p className="body-secondary">Loading inquiries...</p>;
  if (error) return <p style={{ color: 'var(--error)' }}>{error}</p>;

  return (
    <div id="admin-inquiries-list">
      <div className="inquiries-list__header">
        <h1 className="headline-lg">Inquiries</h1>
      </div>

      {inquiries.length === 0 ? (
        <div className="inquiries-list__empty">
          <p className="body-secondary">No inquiries yet.</p>
        </div>
      ) : (
        <div className="inquiries-list__container">
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className={`inquiry-card ${expandedId === inquiry.id ? 'expanded' : ''} status-${inquiry.status.toLowerCase()}`}>
              
              <div className="inquiry-card__header" onClick={() => toggleExpand(inquiry.id)}>
                <div className="inquiry-card__primary">
                  <h3 className="label-lg">{inquiry.name}</h3>
                  <span className="body-sm text-secondary">{formatDate(inquiry.createdAt)}</span>
                </div>
                
                <div className="inquiry-card__secondary">
                  <span className={`status-badge status-badge--${inquiry.status.toLowerCase()}`}>
                    {inquiry.status}
                  </span>
                  <button className="expand-btn">
                    {expandedId === inquiry.id ? '−' : '+'}
                  </button>
                </div>
              </div>

              {expandedId === inquiry.id && (
                <div className="inquiry-card__details">
                  <div className="inquiry-grid">
                    <div className="inquiry-meta">
                      <p><strong>Email:</strong> {inquiry.email || '—'}</p>
                      <p><strong>Phone:</strong> {inquiry.phone || '—'}</p>
                      <p><strong>Location:</strong> {inquiry.location || '—'}</p>
                      <p><strong>Project Type:</strong> {inquiry.projectType || '—'}</p>
                      <p><strong>Service:</strong> {inquiry.serviceNeeded || '—'}</p>
                      <p><strong>Budget:</strong> {inquiry.budget || '—'}</p>
                      <p><strong>Timeline:</strong> {inquiry.timeline || '—'}</p>
                    </div>
                    
                    <div className="inquiry-message">
                      <p><strong>Message:</strong></p>
                      <div className="message-content">
                        {inquiry.message.split('\n').map((line, i) => (
                          <span key={i}>{line}<br/></span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="inquiry-actions">
                    <p className="label-sm">Update Status:</p>
                    <div className="status-buttons">
                      <button 
                        className={`btn-status ${inquiry.status === 'NEW' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(inquiry.id, 'NEW')}
                      >
                        NEW
                      </button>
                      <button 
                        className={`btn-status ${inquiry.status === 'CONTACTED' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(inquiry.id, 'CONTACTED')}
                      >
                        CONTACTED
                      </button>
                      <button 
                        className={`btn-status ${inquiry.status === 'CLOSED' ? 'active' : ''}`}
                        onClick={() => handleStatusChange(inquiry.id, 'CLOSED')}
                      >
                        CLOSED
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
