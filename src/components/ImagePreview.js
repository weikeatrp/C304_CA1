import { useState, useRef } from "react";
import "./reports.css";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export default function ImagePreview({ image, onChange, onLoadingChange }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const readerRef = useRef(null);

  function updateLoading(value) {
    setLoading(value);
    if (onLoadingChange) onLoadingChange(value);
  }

  function stopReading() {
    const reader = readerRef.current;
    readerRef.current = null;

    if (reader && reader.readyState === 1) reader.abort();
    updateLoading(false);
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    stopReading();

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG and PNG image formats are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError("Image must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    const reader = new FileReader();
    readerRef.current = reader;
    updateLoading(true);

    reader.onload = () => {
      if (readerRef.current !== reader) return;
      readerRef.current = null;
      onChange(reader.result);
      updateLoading(false);
    };

    reader.onerror = () => {
      if (readerRef.current !== reader) return;
      readerRef.current = null;
      setError("Unable to read the selected image.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      updateLoading(false);
    };

    reader.readAsDataURL(file);
  }

  function handleRemove() {
    stopReading();
    setError("");
    onChange("");

    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="image-preview-field">
      <label>
        Item image (optional, JPG or PNG)
        <input ref={fileInputRef} type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" onChange={handleFileChange} />
      </label>

      <small>Maximum 5MB. Avoid showing personal information or private ownership details.</small>
      {error && <p className="field-error" role="alert">{error}</p>}

      {loading ? (
        <div className="preview-placeholder">
          <p>Loading image...</p>
          <button type="button" className="secondary" onClick={handleRemove}>Cancel image upload</button>
        </div>
      ) : image ? (
        <div className="preview-box">
          <img src={image} alt="Selected item preview" className="preview-thumbnail" />
          <button type="button" className="secondary" onClick={handleRemove}>Remove image</button>
        </div>
      ) : (
        <div className="preview-placeholder">No image selected</div>
      )}
    </div>
  );
}
