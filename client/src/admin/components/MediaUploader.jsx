import { useState, useRef } from 'react';
import './MediaUploader.css';

export default function MediaUploader({ projectId, mediaList = [], onMediaChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Reset input so the same file can be selected again if needed
    if (fileInputRef.current) fileInputRef.current.value = '';

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`/api/admin/projects/${projectId}/media`, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error?.message || 'Upload failed');
      }

      const data = await res.json();
      onMediaChange([...mediaList, data.media]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (mediaId) => {
    if (!confirm('Delete this media file?')) return;

    try {
      const res = await fetch(`/api/admin/media/${mediaId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to delete media');

      onMediaChange(mediaList.filter(m => m.id !== mediaId));
    } catch (err) {
      setError(err.message);
    }
  };

  const moveUp = async (index) => {
    if (index === 0) return;
    const newList = [...mediaList];
    const temp = newList[index];
    newList[index] = newList[index - 1];
    newList[index - 1] = temp;
    await saveOrder(newList);
  };

  const moveDown = async (index) => {
    if (index === mediaList.length - 1) return;
    const newList = [...mediaList];
    const temp = newList[index];
    newList[index] = newList[index + 1];
    newList[index + 1] = temp;
    await saveOrder(newList);
  };

  const saveOrder = async (newList) => {
    // Optimistic update
    onMediaChange(newList);

    try {
      await fetch(`/api/admin/projects/${projectId}/media/reorder`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ orderedIds: newList.map(m => m.id) }),
      });
      // Ensure we have deterministic sortOrder on the client
      onMediaChange(newList.map((m, idx) => ({ ...m, sortOrder: idx })));
    } catch (err) {
      setError('Failed to save order. Please refresh.');
    }
  };

  return (
    <div className="media-uploader">
      {error && <p className="editor-error" style={{ marginBottom: 'var(--space-2)' }}>{error}</p>}
      
      {mediaList.length > 0 && (
        <div className="media-list">
          {mediaList.map((media, index) => (
            <div key={media.id} className="media-item">
              <div className="media-item__preview">
                {media.type === 'IMAGE' ? (
                  <img src={media.url} alt={media.altText || ''} />
                ) : (
                  <video src={media.url} muted />
                )}
                {index === 0 && <span className="media-item__badge label-md">Cover</span>}
              </div>
              
              <div className="media-item__actions">
                <button 
                  className="btn-text" 
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  style={{ opacity: index === 0 ? 0.3 : 1 }}
                  title="Move Up"
                >
                  ↑
                </button>
                <button 
                  className="btn-text" 
                  onClick={() => moveDown(index)}
                  disabled={index === mediaList.length - 1}
                  style={{ opacity: index === mediaList.length - 1 ? 0.3 : 1 }}
                  title="Move Down"
                >
                  ↓
                </button>
                <button 
                  className="btn-text" 
                  style={{ color: 'var(--error)' }} 
                  onClick={() => handleDelete(media.id)}
                  title="Delete"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="media-upload-area">
        <input
          type="file"
          id="media-upload"
          ref={fileInputRef}
          onChange={handleUpload}
          accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
          style={{ display: 'none' }}
        />
        <label htmlFor="media-upload" className={`btn btn-secondary ${uploading ? 'uploading' : ''}`}>
          {uploading ? 'Uploading...' : 'Add Media (Images or Video)'}
        </label>
        <p className="body-secondary" style={{ marginTop: 'var(--space-2)' }}>
          JPG, PNG, WEBP, AVIF, MP4 up to 50MB. The first item becomes the cover project.
        </p>
      </div>
    </div>
  );
}
