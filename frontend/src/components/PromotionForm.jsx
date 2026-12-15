
import { useState } from "react";
import { createPromotion } from "../services/api";

function PromotionForm({ onPromotionCreated }) {
  const [formData, setFormData] = useState({
    offerTitle: "",
    offerDescription: "",
    discountPercentage: "",
    validUntil: "",
    offerCode: ""
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const newPromotion = await createPromotion(formData);

      setMessage("Offer created and published successfully!");

      // Notify parent component to refresh the list
      await onPromotionCreated(newPromotion);

      // Reset form
      setFormData({
        offerTitle: "",
        offerDescription: "",
        discountPercentage: "",
        validUntil: "",
        offerCode: ""
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="promotion-form">
      <h2>Add New Promotional Offer</h2>

      <form onSubmit={handleSubmit}>
        <label>Offer Title</label>
        <input
          name="offerTitle"
          value={formData.offerTitle}
          onChange={handleChange}
          required
        />

        <label>Offer Description</label>
        <textarea
          name="offerDescription"
          value={formData.offerDescription}
          onChange={handleChange}
          required
        />

        <label>Discount Percentage</label>
        <input
          type="number"
          name="discountPercentage"
          min="1"
          max="100"
          value={formData.discountPercentage}
          onChange={handleChange}
          required
        />

        <label>Valid Until</label>
        <input
          type="date"
          name="validUntil"
          value={formData.validUntil}
          onChange={handleChange}
          required
        />

        <label>Offer Code</label>
        <input
          name="offerCode"
          value={formData.offerCode}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? "Publishing..." : "Create & Publish Offer"}
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default PromotionForm;
