import { useState } from "react";
import { FaCalendarAlt, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import { companyApi } from "../services/api";

const initialForm = {
  name: "",
  location: "",
  foundedOn: "",
  city: "",
  logo: "",
};

const AddCompanyModal = ({ onClose, onCompanyAdded }) => {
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
      const { data } = await companyApi.create(form);
      onCompanyAdded(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add company");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/35 px-4">
      <form
        onSubmit={handleSubmit}
        className="modal-art relative w-full max-w-[402px] rounded-[22px] bg-white px-7 pb-6 pt-20 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-6 text-xl text-black"
          aria-label="Close add company modal"
        >
          <FaTimes />
        </button>
        <h2 className="mb-6 text-center text-2xl font-bold text-black">Add Company</h2>

        <label className="mb-4 block text-sm text-[#8e8e8e]">
          Company name
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Enter..."
            className="mt-2 h-9 w-full rounded border border-gray-300 px-4 text-sm outline-none focus:border-[#8d00ee]"
            required
          />
        </label>

        <label className="mb-4 block text-sm text-[#8e8e8e]">
          Location
          <span className="relative mt-2 block">
            <input
              name="location"
              value={form.location}
              onChange={updateField}
              placeholder="Select Location"
              className="h-9 w-full rounded border border-gray-300 px-4 pr-10 text-sm outline-none focus:border-[#8d00ee]"
              required
            />
            <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
          </span>
        </label>

        <label className="mb-4 block text-sm text-[#8e8e8e]">
          Founded on
          <span className="relative mt-2 block">
            <input
              name="foundedOn"
              type="date"
              value={form.foundedOn}
              onChange={updateField}
              className="h-9 w-full rounded border border-gray-300 px-4 pr-10 text-sm text-gray-500 outline-none focus:border-[#8d00ee]"
              required
            />
            <FaCalendarAlt className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
          </span>
        </label>

        <label className="mb-4 block text-sm text-[#8e8e8e]">
          City
          <input
            name="city"
            value={form.city}
            onChange={updateField}
            placeholder="Indore"
            className="mt-2 h-9 w-full rounded border border-gray-300 px-4 text-sm outline-none focus:border-[#8d00ee]"
            required
          />
        </label>

        <label className="mb-4 block text-sm text-[#8e8e8e]">
          Logo URL
          <input
            name="logo"
            value={form.logo}
            onChange={updateField}
            placeholder="Optional"
            className="mt-2 h-9 w-full rounded border border-gray-300 px-4 text-sm outline-none focus:border-[#8d00ee]"
          />
        </label>

        {error && <p className="mb-3 rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="gradient-button mx-auto flex h-9 min-w-[98px] items-center justify-center rounded px-6 font-semibold text-white disabled:opacity-70"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
};

export default AddCompanyModal;
