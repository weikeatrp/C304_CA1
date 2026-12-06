import { useState } from "react";
import { categories, locations, colours } from "../data/mockData";
import ImagePreview from "./ImagePreview";
import "./reports.css";

function getTodayDate() {
  return new Date().toLocaleDateString("sv-SE");
}

export default function ReportForm({ reports, setReports, claims = [], user, onDone, initialItem, onSaved }) {
  const [type, setType] = useState(initialItem ? initialItem.type : "Lost");
  const [name, setName] = useState(initialItem ? initialItem.name : "");
  const [category, setCategory] = useState(initialItem ? initialItem.category : "");
  const [colour, setColour] = useState(initialItem ? initialItem.colour : "");
  const [description, setDescription] = useState(initialItem ? initialItem.description : "");
  const [location, setLocation] = useState(initialItem ? initialItem.location : "");
  const [date, setDate] = useState(initialItem ? initialItem.date : getTodayDate());
  const [image, setImage] = useState(initialItem ? initialItem.image || "" : "");
  const [privateDetails, setPrivateDetails] = useState(initialItem ? initialItem.privateDetails || "" : "");
  const [contact, setContact] = useState(initialItem ? initialItem.contact || "" : "");
  const [touched, setTouched] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [imageLoading, setImageLoading] = useState(false);

  const today = getTodayDate();
  const errors = {};

  if (!name.trim()) errors.name = "Item name is required.";
  if (!categories.includes(category)) errors.category = "Please select a category.";
  if (!colours.includes(colour)) errors.colour = "Please select a colour.";
  if (!description.trim()) errors.description = "Description is required.";
  if (!locations.includes(location)) errors.location = "Please select a campus location.";

  if (!date) {
    errors.date = "Date is required.";
  } else if (isNaN(new Date(date).getTime()) || date > today) {
    errors.date = "Please enter a valid date that is not in the future.";
  }

  if (type === "Found" && !privateDetails.trim()) {
    errors.privateDetails = "Please provide private identifying details.";
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    setTouched({
      name: true,
      category: true,
      colour: true,
      description: true,
      location: true,
      date: true,
      privateDetails: true
    });

    if (Object.keys(errors).length > 0) {
      setErrorMsg("Please fill in all required fields with valid details.");
      return;
    }

    if (imageLoading) {
      setErrorMsg("Please wait for your image to finish loading.");
      return;
    }

    setErrorMsg("");

    const reportData = {
      type,
      name: name.trim(),
      category,
      colour,
      description: description.trim(),
      location,
      date,
      image,
      privateDetails: type === "Found" ? privateDetails.trim() : "",
      contact: type === "Found" ? contact.trim() : ""
    };

    if (initialItem) {
      const currentItem = reports.find((report) => report.id === initialItem.id);
      const hasActiveClaim = claims.some((claim) =>
        (claim.reportId === initialItem.id || claim.linkedReportId === initialItem.id) &&
        (claim.status === "Pending" || claim.status === "Approved")
      );

      if (!currentItem || currentItem.reporterId !== user.id || currentItem.status !== "Open" || hasActiveClaim) {
        setErrorMsg("This report cannot be edited.");
        return;
      }

      setReports((prev) =>
        prev.map((report) => report.id === initialItem.id ? { ...report, ...reportData } : report)
      );
    } else {
      const newReport = {
        ...reportData,
        id: "r" + Date.now(),
        reporterId: user.id,
        status: "Open"
      };

      setReports((prev) => [newReport, ...prev]);
    }

    if (onSaved) onSaved(reportData.name);
    if (onDone) onDone();
  }

  return (
    <section className="report-page">
      <h1>{initialItem ? "Edit report" : "Report an item"}</h1>
      <p className="muted">Provide the details of your lost or found item.</p>

      {errorMsg && <p className="form-error-banner" role="alert">{errorMsg}</p>}

      <form className="panel report-form" onSubmit={handleSubmit} noValidate>
        <label>
          Report type
          <select value={type} onChange={(e) => setType(e.target.value)} disabled={!!initialItem}>
            <option value="Lost">Lost item</option>
            <option value="Found">Found item</option>
          </select>
        </label>

        <label>
          Item name *
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => handleBlur("name")} placeholder="e.g. Black water bottle" required />
          {touched.name && errors.name && <span className="field-error">{errors.name}</span>}
        </label>

        <label>
          Category *
          <select value={category} onChange={(e) => setCategory(e.target.value)} onBlur={() => handleBlur("category")} required>
            <option value="">Select category</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          {touched.category && errors.category && <span className="field-error">{errors.category}</span>}
        </label>

        <label>
          Colour *
          <select value={colour} onChange={(e) => setColour(e.target.value)} onBlur={() => handleBlur("colour")} required>
            <option value="">Select colour</option>
            {colours.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          {touched.colour && errors.colour && <span className="field-error">{errors.colour}</span>}
        </label>

        <label>
          Campus location *
          <select value={location} onChange={(e) => setLocation(e.target.value)} onBlur={() => handleBlur("location")} required>
            <option value="">Select location</option>
            {locations.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          {touched.location && errors.location && <span className="field-error">{errors.location}</span>}
        </label>

        <label>
          Date {type === "Lost" ? "lost" : "found"} *
          <input type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} onBlur={() => handleBlur("date")} required />
          {touched.date && errors.date && <span className="field-error">{errors.date}</span>}
        </label>

        <label>
          Public description *
          <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} onBlur={() => handleBlur("description")} placeholder="Provide a general description of the item." required />
          <small>Avoid revealing private identifying details or personal information.</small>
          {touched.description && errors.description && <span className="field-error">{errors.description}</span>}
        </label>

        {type === "Found" && (
          <div className="verification-fields">
            <h3>Ownership verification</h3>

            <label>
              Private verification details *
              <textarea rows="3" value={privateDetails} onChange={(e) => setPrivateDetails(e.target.value)} onBlur={() => handleBlur("privateDetails")} placeholder="e.g. Red sticker inside the lid, or how to verify ownership in person." required />
              <small>Displayed only to authorised reviewers in this demo. Use fictional information only.</small>
              {touched.privateDetails && errors.privateDetails && <span className="field-error">{errors.privateDetails}</span>}
            </label>

            <label>
              Collection contact (optional)
              <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Demo contact or collection location" />
              <small>Displayed to authorised reviewers and approved claimants in the demo.</small>
            </label>
          </div>
        )}

        <ImagePreview image={image} onChange={setImage} onLoadingChange={setImageLoading} />

        <div className="form-actions">
          {onDone && <button type="button" className="secondary" onClick={onDone}>Cancel</button>}
          <button type="submit" disabled={imageLoading}>{initialItem ? "Update report" : "Save report"}</button>
        </div>
      </form>
    </section>
  );
}