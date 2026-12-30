import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { apiRequest } from "../../../lib/api";
import InputField from "./InputField";

const treatments = [
  "General Dentistry",
  "Dental Hygiene",
  "Composite Fillings",
  "Dental Crowns",
  "Dental Bridges",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Braces",
  "Teeth Whitening",
  "Root Canal",
];

function AppointmentForm() {
  const location = useLocation();
  const initialTreatment = treatments.includes(location.state?.treatment)
    ? location.state.treatment
    : "";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    date: "",
    treatment: initialTreatment,
  });
  const [lastNavTreatment, setLastNavTreatment] = useState(initialTreatment);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const navTreatment = treatments.includes(location.state?.treatment)
    ? location.state.treatment
    : "";
  if (navTreatment && navTreatment !== lastNavTreatment) {
    setLastNavTreatment(navTreatment);
    setFormData((prev) => ({ ...prev, treatment: navTreatment }));
    setSubmitted(null);
  }

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.date || !formData.treatment) {
      setError("Please fill in your name, phone number, preferred date, and treatment.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await apiRequest("/api/appointments", {
        method: "POST",
        body: formData,
      });
      setSubmitted(response.appointment);
    } catch (err) {
      setError(err.message || "Could not submit your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      date: "",
      treatment: "",
    });
    setSubmitted(null);
    setError("");
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-2xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-700">
          <CheckCircle2 size={36} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">
          Booking Request Received
        </h3>
        <p className="mt-2 inline-block rounded-full bg-teal-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-teal-700">
          Ref #{submitted.id}
        </p>
        <p className="mt-4 leading-7 text-slate-600">
          Thank you, <span className="font-semibold text-slate-900">{submitted.fullName}</span>!
          We have saved your request for{" "}
          <span className="font-semibold text-teal-700">{submitted.treatment}</span>{" "}
          on <span className="font-semibold text-slate-900">{submitted.date}</span>.
          Our front desk will call {submitted.phone} shortly to confirm.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 w-full cursor-pointer rounded-full bg-teal-700 py-4 font-semibold uppercase tracking-widest text-white transition hover:bg-teal-800"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-10 shadow-2xl">
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5" noValidate>
        <div className="col-span-2">
          <InputField
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <InputField
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <InputField
          type="date"
          name="date"
          min={today}
          value={formData.date}
          onChange={handleChange}
          required
        />

        <div className="col-span-2">
          <select
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 outline-none transition focus:border-teal-600"
          >
            <option value="">Select Treatment</option>
            {treatments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="col-span-2 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </p>
        )}

        <div className="col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-rose-500 py-4 font-semibold uppercase tracking-widest text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Booking...
              </>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AppointmentForm;