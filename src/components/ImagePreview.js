import { useState, useRef } from 'react';
import './reports.css';

// STEP 1: Define allowed image formats and 5MB file size limit
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export default function ImagePreview({ image, onChange }) {
  // STEP 2: State for file validation errors and a ref to reset the HTML file input element
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // STEP 3: Validate the chosen file and convert it to a Base64 Data URL for previewing
  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reject unsupported file types
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Only JPG and PNG image formats are allowed.');
      e.target.value = '';
      return;
    }

    // Reject oversized files
    if (file.size > MAX_SIZE_BYTES) {
      setError('Image must be smaller than 5MB.');
      e.target.value = '';
      return;
    }

    setError('');

    // Use FileReader API to read the image locally and pass the string up via `onChange`
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  // STEP 4: Clear the selected image in parent state (`''`) and reset the DOM file input
  function handleRemove() {
    setError('');
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  // STEP 5: Conditionally render either the thumbnail preview or a placeholder box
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
