import { useState, useRef } from 'react';
import './reports.css';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export default function ImagePreview({ image, onChange }) {
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Only JPG and PNG image formats are allowed.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError('Image must be smaller than 5MB.');
      e.target.value = '';
      return;
    }

    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleRemove() {
    setError('');
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  return (
    <div className="image-preview-field">
      <label>
        Item image (optional, JPG or PNG)
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          onChange={handleFileChange}
        />
      </label>

      {error && (
        <span className="field-error" role="alert">
          {error}
        </span>
      )}

      {image ? (
        <div className="preview-box">
          <img
            src={image}
            alt="Selected item preview"
            className="preview-thumbnail"
          />
          <button type="button" onClick={handleRemove}>
            Remove image
          </button>
        </div>
      ) : (
        <div className="preview-placeholder">
          No image selected
        </div>
      )}
    </div>
  );
}
