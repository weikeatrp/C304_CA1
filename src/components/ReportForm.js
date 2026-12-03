import { useState } from 'react';
import ImagePreview from './ImagePreview';
import './reports.css';

// Student 2: TODO add the other report fields, validation and submission.
// If initialItem exists, use map to update it; otherwise add a new report.
// Use onDone() only after successfully saving.
export default function ReportForm({ reports, setReports, user, onDone, initialItem }) {
  const [name, setName] = useState(initialItem ? initialItem.name : '');
  const [image, setImage] = useState(initialItem ? initialItem.image : '');

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: create or update a report using setReports.
  }

  return (
    <section>
      <h1>{initialItem ? 'Edit report' : 'Report an item'}</h1>
      <form className="panel report-form" onSubmit={handleSubmit}>
        <label>
          Item name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <ImagePreview image={image} onChange={setImage} />
        <p className="todo">Student 2: complete the form and save logic.</p>
        <button type="submit" disabled>Save report (TODO)</button>
      </form>
    </section>
  );
}
