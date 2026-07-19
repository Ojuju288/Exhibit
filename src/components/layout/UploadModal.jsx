import { useState, useRef } from 'react';
import { X, Upload as UploadIcon } from 'lucide-react';
import styles from './UploadModal.module.css';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function UploadModal({ onClose, onUploaded }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please add a title.');
      return;
    }
    if (!file) {
      setError('Please choose a cover image.');
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem('exhibit_token');

      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('description', description.trim());
      formData.append('coverImage', file);

      const res = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setSubmitting(false);
        return;
      }

      onUploaded?.(data.project);
      onClose();
    } catch (err) {
      console.error('Upload failed:', err);
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Upload work</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.dropzone} htmlFor="coverImage">
            {preview ? (
              <img src={preview} alt="Preview" className={styles.previewImg} />
            ) : (
              <div className={styles.dropzoneEmpty}>
                <UploadIcon size={22} />
                <span>Click to choose a cover image</span>
              </div>
            )}
            <input
              id="coverImage"
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp, image/gif"
              onChange={handleFileChange}
              className={styles.fileInput}
            />
          </label>

          <label className={styles.field}>
            Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Marble & Low Light"
            />
          </label>

          <label className={styles.field}>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell people about this project (optional)"
              rows={3}
            />
          </label>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.submitButton} disabled={submitting}>
            {submitting ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      </div>
    </div>
  );
}