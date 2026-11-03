import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch('/api/admin/dashboard/summary', { credentials: 'include' });
        if (!res.ok) throw new Error('Failed to load dashboard data');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboard();
  }, []);

  if (loading) return <p className="body-secondary" style={{ padding: 'var(--space-6)' }}>Loading dashboard...</p>;
  if (error) return <p className="body-secondary" style={{ padding: 'var(--space-6)', color: 'var(--error)' }}>{error}</p>;

  const { metrics, recentInquiries } = data;

  return (
    <div id="admin-dashboard">
      <h1 className="headline-lg" style={{ marginBottom: 'var(--space-4)' }}>Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid" style={{ marginBottom: 'var(--space-8)' }}>
        {[
          { label: 'Total Projects', value: metrics.projects.total },
          { label: 'Published', value: metrics.projects.published },
          { label: 'Drafts', value: metrics.projects.draft },
          { label: 'Total Inquiries', value: metrics.inquiries.total },
          { label: 'New Inquiries', value: metrics.inquiries.new },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="col-2"
            style={{
              backgroundColor: 'var(--surface-container-lowest)',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-sm)',
              border: label === 'New Inquiries' && value > 0 ? '1px solid var(--tertiary)' : '1px solid var(--outline-variant)'
            }}
          >
            <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>{label}</p>
            <p className="headline-md" style={{ color: label === 'New Inquiries' && value > 0 ? 'var(--tertiary)' : 'var(--on-surface)' }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Recent Inquiries List */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h2 className="headline-sm">Recent Inquiries</h2>
          <Link to="/admin/inquiries" className="btn btn-secondary">View All</Link>
        </div>
        
        {recentInquiries && recentInquiries.length > 0 ? (
          <div className="grid" style={{ gap: 'var(--space-3)' }}>
            {recentInquiries.map(inquiry => (
              <div key={inquiry.id} className="col-12" style={{
                backgroundColor: 'var(--surface-container-lowest)',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-sm)',
                borderLeft: inquiry.status === 'NEW' ? '4px solid var(--tertiary)' : '4px solid transparent',
                borderTop: '1px solid var(--outline-variant)',
                borderRight: '1px solid var(--outline-variant)',
                borderBottom: '1px solid var(--outline-variant)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <p className="label-lg">{inquiry.name}</p>
                  <p className="body-sm text-secondary">{inquiry.projectType || 'Project Inquiry'} • {new Date(inquiry.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: inquiry.status === 'NEW' ? 'var(--tertiary)' : 'var(--surface-container-high)',
                    color: inquiry.status === 'NEW' ? 'var(--on-primary)' : 'var(--on-surface-variant)',
                  }}>
                    {inquiry.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="body-secondary">No inquiries available yet.</p>
        )}
      </div>
    </div>
  );
}
