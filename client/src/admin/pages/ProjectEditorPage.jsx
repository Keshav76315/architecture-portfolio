import { useParams, useNavigate } from 'react-router-dom';
import MediaUploader from '../components/MediaUploader.jsx';
import './ProjectEditorPage.css';

const CATEGORIES = ['Residential', 'Retail', 'Hospitality', 'Commercial', 'Institutional'];
const SERVICE_TYPES = ['Architecture Design', 'Interior Design'];
const BUSINESS_MODELS = ['TURNKEY', 'CONSULTANCY'];

const EMPTY_PROJECT = {
  title: '',
  category: '',
  location: '',
  serviceType: '',
  businessModel: '',
  shortDescription: '',
  fullDescription: '',
  seoTitle: '',
  seoDescription: '',
  featured: false,
  sortOrder: 0,
  status: 'DRAFT',
};

export default function ProjectEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [form, setForm] = useState(EMPTY_PROJECT);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isNew) {
      fetchProject();
    }
  }, [id]);

  async function fetchProject() {
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to load project');
      const data = await res.json();
      setForm(data.project);
      setMedia(data.project.media || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  async function handleSave(status) {
    setSaving(true);
    setError(null);

    const payload = {
      ...form,
      status: status || form.status,
      sortOrder: parseInt(form.sortOrder, 10) || 0,
    };

    // Remove fields Prisma won't accept on update
    delete payload.id;
    delete payload.createdAt;
    delete payload.updatedAt;
    delete payload.publishedAt;
    delete payload.slug;
    delete payload.media;

    try {
      const url = isNew ? '/api/admin/projects' : `/api/admin/projects/${id}`;
      const method = isNew ? 'POST' : 'PATCH';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error?.message || 'Failed to save');
      }

      const data = await res.json();
      if (isNew) {
        navigate(`/admin/projects/${data.project.id}/edit`, { replace: true });
      } else {
        setForm(data.project);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="body-secondary">Loading...</p>;

  return (
    <div id="admin-project-editor">
      {/* Top Bar */}
      <div className="editor-topbar">
        <div>
          <h1 className="headline-lg">{isNew ? 'New Project' : form.title}</h1>
          {!isNew && (
            <span className={`editor-status ${form.status === 'PUBLISHED' ? 'editor-status--published' : ''}`}>
              {form.status}
            </span>
          )}
        </div>
        <div className="editor-topbar__actions">
          <button
            className="btn btn-secondary"
            onClick={() => handleSave('DRAFT')}
            disabled={saving}
          >
            Save Draft
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleSave('PUBLISHED')}
            disabled={saving}
          >
            Publish
          </button>
        </div>
      </div>

      {error && <p className="editor-error">{error}</p>}

      <div className="editor-layout">
        {/* Main Column */}
        <div className="editor-main">
          {/* Basic Information */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">Basic Information</h2>
            <div className="editor-card">
              <div className="editor-row">
                <div className="editor-field">
                  <label className="input-label" htmlFor="field-title">Project Title</label>
                  <input
                    id="field-title"
                    className="input-field"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="The Monolith Residence"
                    required
                  />
                </div>
                <div className="editor-field">
                  <label className="input-label" htmlFor="field-category">Category</label>
                  <select
                    id="field-category"
                    className="input-field"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="editor-field">
                <label className="input-label" htmlFor="field-location">Location</label>
                <input
                  id="field-location"
                  className="input-field"
                  name="location"
                  value={form.location || ''}
                  onChange={handleChange}
                  placeholder="e.g., Ludhiana, Punjab"
                />
              </div>
            </div>
          </section>

          {/* Project Content */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">Project Content</h2>
            <div className="editor-card">
              <div className="editor-field">
                <label className="input-label" htmlFor="field-short-desc">Short Description</label>
                <input
                  id="field-short-desc"
                  className="input-field"
                  name="shortDescription"
                  value={form.shortDescription || ''}
                  onChange={handleChange}
                  placeholder="A brief architectural statement..."
                />
              </div>
              <div className="editor-field">
                <label className="input-label" htmlFor="field-full-desc">Full Description</label>
                <textarea
                  id="field-full-desc"
                  className="input-field"
                  name="fullDescription"
                  value={form.fullDescription || ''}
                  onChange={handleChange}
                  placeholder="Start drafting the architectural narrative here..."
                  rows={6}
                  style={{ resize: 'vertical' }}
                />
              </div>
            </div>
          </section>

          {/* Media */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">Project Media</h2>
            <div className="editor-card">
              {isNew ? (
                <p className="body-secondary" style={{ padding: 'var(--space-4) 0', textAlign: 'center' }}>
                  Please save the project first to upload media.
                </p>
              ) : (
                <MediaUploader 
                  projectId={id} 
                  mediaList={media} 
                  onMediaChange={setMedia} 
                />
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="editor-sidebar">
          {/* Classification */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">Classification</h2>
            <div className="editor-card">
              <div className="editor-field">
                <label className="input-label" htmlFor="field-service-type">Service Type</label>
                <select
                  id="field-service-type"
                  className="input-field"
                  name="serviceType"
                  value={form.serviceType}
                  onChange={handleChange}
                >
                  <option value="">Select service</option>
                  {SERVICE_TYPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="editor-field">
                <label className="input-label" htmlFor="field-business-model">Business Model</label>
                <select
                  id="field-business-model"
                  className="input-field"
                  name="businessModel"
                  value={form.businessModel}
                  onChange={handleChange}
                >
                  <option value="">Select model</option>
                  {BUSINESS_MODELS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* SEO */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">SEO Meta</h2>
            <div className="editor-card">
              <div className="editor-field">
                <label className="input-label" htmlFor="field-seo-title">SEO Title</label>
                <input
                  id="field-seo-title"
                  className="input-field"
                  name="seoTitle"
                  value={form.seoTitle || ''}
                  onChange={handleChange}
                  placeholder="Modern Concrete Residence | Studio Eclecea"
                />
              </div>
              <div className="editor-field">
                <label className="input-label" htmlFor="field-seo-desc">Meta Description</label>
                <input
                  id="field-seo-desc"
                  className="input-field"
                  name="seoDescription"
                  value={form.seoDescription || ''}
                  onChange={handleChange}
                  placeholder="Search engine description..."
                />
              </div>
            </div>
          </section>

          {/* Settings */}
          <section className="editor-section">
            <h2 className="label-md editor-section__title">Settings</h2>
            <div className="editor-card">
              <div className="editor-field" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <input
                  type="checkbox"
                  id="field-featured"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--tertiary)' }}
                />
                <label htmlFor="field-featured" className="input-label" style={{ marginBottom: 0 }}>Featured Project</label>
              </div>
              <div className="editor-field">
                <label className="input-label" htmlFor="field-sort-order">Sort Order</label>
                <input
                  id="field-sort-order"
                  className="input-field"
                  name="sortOrder"
                  type="number"
                  value={form.sortOrder}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
