import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ProjectsListPage.css';

export default function ProjectsListPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const res = await fetch('/api/admin/projects', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data.projects);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id, title) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete project');
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleToggleStatus(project) {
    const newStatus = project.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      const data = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleToggleFeatured(project) {
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ featured: !project.featured }),
      });
      if (!res.ok) throw new Error('Failed to update featured');
      const data = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === data.project.id ? data.project : p)));
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <p className="body-secondary">Loading projects...</p>;
  if (error) return <p style={{ color: 'var(--error)' }}>{error}</p>;

  return (
    <div id="admin-projects-list">
      <div className="projects-list__header">
        <h1 className="headline-lg">Projects</h1>
        <Link to="/admin/projects/new" className="btn btn-primary">New Project</Link>
      </div>

      {projects.length === 0 ? (
        <div className="projects-list__empty">
          <p className="body-secondary">No projects yet.</p>
          <Link to="/admin/projects/new" className="btn btn-secondary" style={{ marginTop: 'var(--space-2)' }}>
            Create your first project
          </Link>
        </div>
      ) : (
        <table className="projects-table">
          <thead>
            <tr>
              <th className="label-md">Title</th>
              <th className="label-md">Category</th>
              <th className="label-md">Status</th>
              <th className="label-md">Featured</th>
              <th className="label-md">Order</th>
              <th className="label-md">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>
                  <Link to={`/admin/projects/${project.id}/edit`} className="projects-table__title">
                    {project.title}
                  </Link>
                  <span className="projects-table__slug">/{project.slug}</span>
                </td>
                <td className="label-md">{project.category}</td>
                <td>
                  <button
                    className={`projects-table__status ${project.status === 'PUBLISHED' ? 'projects-table__status--published' : ''}`}
                    onClick={() => handleToggleStatus(project)}
                  >
                    {project.status}
                  </button>
                </td>
                <td>
                  <button
                    className="projects-table__featured"
                    onClick={() => handleToggleFeatured(project)}
                  >
                    {project.featured ? '★' : '☆'}
                  </button>
                </td>
                <td className="body-secondary">{project.sortOrder}</td>
                <td>
                  <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                    <Link to={`/admin/projects/${project.id}/edit`} className="btn-text">Edit</Link>
                    <button
                      className="btn-text"
                      style={{ color: 'var(--error)' }}
                      onClick={() => handleDelete(project.id, project.title)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
