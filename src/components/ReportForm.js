import { useState } from 'react';
import ImagePreview from './ImagePreview';
import './reports.css';

const CATEGORIES = [
  'Electronics',
  'Wallet & Cards',
  'Keys',
  'Bags & Luggage',
  'Bottles & Tumblers',
  'Clothing & Accessories',
  'Books & Stationery',
  'Other',
];

const CAMPUS_LOCATIONS = [
  'Central Library',
  'Engineering Block',
  'Computing & IT Hub',
  'Main Canteen',
  'Sports Complex',
  'Student Hub',
  'Auditorium',
  'Campus Bus Stop',
];

function getTodayDate() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function ReportForm({ reports, setReports, user, onDone, initialItem }) {
  const [type, setType] = useState(initialItem ? initialItem.type : 'lost');
  const [name, setName] = useState(initialItem ? initialItem.name : '');
  const [category, setCategory] = useState(initialItem ? initialItem.category : '');
  const [color, setColor] = useState(initialItem ? initialItem.color : '');
  const [description, setDescription] = useState(initialItem ? initialItem.description : '');
  const [location, setLocation] = useState(initialItem ? initialItem.location : '');
  const [date, setDate] = useState(initialItem ? initialItem.date : getTodayDate());
  const [image, setImage] = useState(initialItem ? initialItem.image : '');

  const [touched, setTouched] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const today = getTodayDate();

  // Validation rules
  const errors = {};
  if (!name.trim()) {
    errors.name = 'Item name is required.';
  }
  if (!category) {
    errors.category = 'Please select a category.';
  }
  if (!color.trim()) {
    errors.color = 'Colour is required.';
  }
  if (!description.trim()) {
    errors.description = 'Description is required.';
  }
  if (!location) {
    errors.location = 'Please select a campus location.';
  }
  if (!date) {
    errors.date = 'Date is required.';
  } else if (date > today) {
    errors.date = 'Date cannot be in the future.';
  }

  const isFormValid = Object.keys(errors).length === 0;

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    setTouched({
      name: true,
      category: true,
      color: true,
      description: true,
      location: true,
      date: true,
    });

    if (!isFormValid) {
      setErrorMsg('Please fill in all required fields with valid details.');
      return;
    }

    setErrorMsg('');

    const reportData = {
      type,
      name: name.trim(),
      category,
      color: color.trim(),
      description: description.trim(),
      location,
      date,
      image,
    };

    if (initialItem) {
      // Update existing report using map
      setReports((prev) =>
        prev.map((item) =>
          item.id === initialItem.id ? { ...item, ...reportData } : item
        )
      );
    } else {
      // Create new report
      const newReport = {
        ...reportData,
        id: `rep-${Date.now()}`,
        status: 'Open',
        reporterId: user.id,
        reporterName: user.name,
      };
      setReports((prev) => [newReport, ...prev]);
    }

    if (onDone) {
      onDone();
    }
  }

  return (
    <section>
      <h1>{initialItem ? 'Edit report' : 'Report an item'}</h1>

      {errorMsg && (
        <p className="form-error-banner" role="alert">
          {errorMsg}
        </p>
      )}

      <form className="panel report-form" onSubmit={handleSubmit} noValidate>
        <label>
          Report type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="lost">Lost item</option>
            <option value="found">Found item</option>
          </select>
        </label>

        <label>
          Item name *
          <input
            type="text"
            placeholder="e.g., Sony Headphones, Blue Water Bottle"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => handleBlur('name')}
          />
          {touched.name && errors.name && (
            <span className="field-error">{errors.name}</span>
          )}
        </label>

        <label>
          Category *
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            onBlur={() => handleBlur('category')}
          >
            <option value="">-- Select category --</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </label>

        <label>
          Colour *
          <input
            type="text"
            placeholder="e.g., Black, Navy Blue, Silver"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            onBlur={() => handleBlur('color')}
          />
          {touched.color && errors.color && (
            <span className="field-error">{errors.color}</span>
          )}
        </label>

        <label>
          Campus location *
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onBlur={() => handleBlur('location')}
          >
            <option value="">-- Select location --</option>
            {CAMPUS_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {touched.location && errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </label>

        <label>
          Date {type === 'lost' ? 'lost' : 'found'} *
          <input
            type="date"
            max={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            onBlur={() => handleBlur('date')}
          />
          {touched.date && errors.date && (
            <span className="field-error">{errors.date}</span>
          )}
        </label>

        <label>
          Description *
          <textarea
            rows="3"
            placeholder="Describe distinguishing features, brand, stickers, or exact spot..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={() => handleBlur('description')}
          />
          {touched.description && errors.description && (
            <span className="field-error">{errors.description}</span>
          )}
        </label>

        <ImagePreview image={image} onChange={setImage} />

        <div className="form-actions">
          {onDone && (
            <button type="button" onClick={onDone}>
              Cancel
            </button>
          )}
          <button type="submit" disabled={!isFormValid}>
            {initialItem ? 'Update report' : 'Save report'}
          </button>
        </div>
      </form>
    </section>
  );
}
