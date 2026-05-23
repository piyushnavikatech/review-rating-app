import { useState } from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import { reviewApi } from "../services/api";

const initialForm = {
  fullName: "",
  subject: "",
  reviewText: "",
  rating: 5,
};

const AddReviewModal = ({ companyId, onClose, onReviewAdded }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = { ...form, companyId, rating: Number(form.rating) };
      const { data } = await reviewApi.create(payload);
      onReviewAdded(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add review");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/35 px-4">
      <form
        onSubmit={handleSubmit}
        className="modal-art relative w-full max-w-[516px] rounded-[22px] bg-white px-6 pb-24 pt-20 shadow-2xl sm:px-7"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-7 top-7 text-xl text-black"
          aria-label="Close review modal"
        >
          <FaTimes />
        </button>
        <h2 className="mb-7 text-center text-2xl font-bold text-black">Add Review</h2>

        <div className="grid gap-5">
          <label className="block text-sm text-[#8e8e8e]">
            Full Name
            <input
              name="fullName"
              value={form.fullName}
              onChange={updateField}
              placeholder="Enter"
              className="mt-2 h-9 w-full rounded border border-gray-300 px-4 text-sm outline-none focus:border-[#8d00ee]"
              required
            />
          </label>

          <label className="block text-sm text-[#8e8e8e]">
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={updateField}
              placeholder="Enter"
              className="mt-2 h-9 w-full rounded border border-gray-300 px-4 text-sm outline-none focus:border-[#8d00ee]"
              required
            />
          </label>

          <label className="block text-sm text-[#8e8e8e]">
            Enter your Review
            <textarea
              name="reviewText"
              value={form.reviewText}
              onChange={updateField}
              placeholder="Description"
              rows="4"
              className="mt-2 w-full resize-none rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8d00ee]"
              required
            />
          </label>

          <div className="mt-1">
            <div className="text-2xl font-bold text-black">Rating</div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((current) => ({ ...current, rating: value }))}
                    className={`text-[38px] transition ${
                      Number(form.rating) >= value ? "text-[#f2b705]" : "text-[#d7d7d7]"
                    }`}
                    aria-label={`Set rating ${value}`}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
              <span className="text-sm text-[#747474]">Satisfied</span>
            </div>
          </div>

          <label className="sr-only">
            Rating
            <select
              name="rating"
              value={form.rating}
              onChange={updateField}
              className="mt-2 h-10 w-full rounded border border-gray-300 bg-white px-4 text-black outline-none focus:border-[#8d00ee]"
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Bad</option>
            </select>
          </label>
        </div>

        {error && <p className="mt-4 rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="gradient-button mx-auto mt-5 flex h-9 min-w-[98px] items-center justify-center rounded px-6 font-semibold text-white disabled:opacity-70"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
};

export default AddReviewModal;
