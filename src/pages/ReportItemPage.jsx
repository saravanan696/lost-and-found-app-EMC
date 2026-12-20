import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportsContext";

const categories = ["Accessories", "Bags", "Clothing", "Electronics", "Keys", "Pets", "Other"];
const fallbackImage = "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80";

export function ReportItemPage() {
  const { user } = useAuth();
  const { dispatch } = useReports();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { type: "lost", date: new Date().toISOString().slice(0, 10) },
  });

  function onSubmit(values) {
    const report = {
      ...values,
      id: `report-${Date.now()}`,
      location: values.location.trim(),
      name: values.name.trim(),
      description: values.description.trim(),
      image: fallbackImage,
      ownerId: user.id,
      ownerName: user.name,
      createdAt: new Date().toISOString(),
      status: "open",
      claims: [],
    };
    dispatch({ type: "add", report });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="container">
      <div className="page-header">
        <div className="eyebrow"><span className="eyebrow-dot" /> HELP YOUR COMMUNITY</div>
        <h1>Report an item</h1>
        <p>The more details you share, the easier it is to make a match.</p>
      </div>
      {submitted && <div className="success-alert" role="status">Your report is live. Thanks for looking out for your community!</div>}
      <div className="form-layout">
        <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
          <h2>Listing details</h2>
          <p>Tell us what happened and where the item was last seen.</p>
          <div className="form-grid">
            <div className="form-field full">
              <label htmlFor="type">What would you like to report?</label>
              <select id="type" {...register("type", { required: "Choose lost or found." })}>
                <option value="lost">I lost an item</option>
                <option value="found">I found an item</option>
              </select>
              {errors.type && <span className="field-error">{errors.type.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="name">Item name</label>
              <input id="name" placeholder="e.g. Blue water bottle" {...register("name", { required: "Add an item name.", minLength: { value: 2, message: "Use at least 2 characters." } })} />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="category">Category</label>
              <select id="category" {...register("category", { required: "Choose a category." })}>
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input id="location" placeholder="Where was it lost or found?" {...register("location", { required: "Add a location." })} />
              {errors.location && <span className="field-error">{errors.location.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="date">Date</label>
              <input id="date" type="date" {...register("date", { required: "Choose a date." })} />
              {errors.date && <span className="field-error">{errors.date.message}</span>}
            </div>
            <div className="form-field full">
              <label htmlFor="description">Description</label>
              <textarea id="description" placeholder="Color, brand, identifying details, or anything else that might help..." {...register("description", { required: "Add a few helpful details.", minLength: { value: 10, message: "Add at least 10 characters." } })} />
              {errors.description && <span className="field-error">{errors.description.message}</span>}
            </div>
          </div>
          <div className="form-actions">
            <button className="button button-outline" type="button" onClick={() => navigate(-1)}>Cancel</button>
            <button className="button button-primary" type="submit" disabled={isSubmitting}>Publish report <span>→</span></button>
          </div>
        </form>
        <aside>
          <div className="side-card">
            <h3>A few helpful tips</h3>
            <p>Clear details help the right person recognize an item.</p>
            <ul className="tips-list">
              <li><span className="tip-check">✓</span><span>Include colors, brands, or unique marks.</span></li>
              <li><span className="tip-check">✓</span><span>Be specific about the location and time.</span></li>
              <li><span className="tip-check">✓</span><span>Keep sensitive personal details private.</span></li>
            </ul>
          </div>
          <div className="side-card">
            <h3>Looking for something?</h3>
            <p>Browse recent reports to see if someone has already found it.</p>
            <a className="text-link" href="/discover">Explore listings →</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
