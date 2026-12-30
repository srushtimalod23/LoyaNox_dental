import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { apiRequest } from "../../../lib/api";
import ContactInput from "./ContactInput";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentData, setSentData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please enter your first name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await apiRequest("/api/messages", {
        method: "POST",
        body: formData,
      });
      setSentData(response.data);
    } catch (err) {
      setError(err.message || "Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });
    setSentData(null);
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl bg-slate-50 p-10 shadow-xl"
    >
      {sentData ? (
        <div className="py-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-700">
            <CheckCircle2 size={36} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Message Sent</h3>
          <p className="mt-2 inline-block rounded-full bg-teal-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-teal-700">
            Ticket #{sentData.id}
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Thank you for reaching out, {sentData.firstName}. Our team will reply
            to <span className="font-semibold text-teal-700">{sentData.email}</span>{" "}
            within one business day.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-8 w-full cursor-pointer rounded-full bg-teal-800 py-4 font-semibold uppercase tracking-[3px] text-white transition hover:bg-teal-900"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid gap-6 md:grid-cols-2">
            <ContactInput
              label="First Name"
              type="text"
              name="firstName"
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <ContactInput
              label="Last Name"
              type="text"
              name="lastName"
              placeholder="Doe"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <ContactInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-[3px] text-slate-700">
              Subject
            </label>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none transition focus:border-teal-700"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Booking Problem">Booking Problem</option>
              <option value="Feedback">Feedback</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-[3px] text-slate-700">
              Message
            </label>

            <textarea
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none transition focus:border-teal-700"
              placeholder="Write your message..."
              required
            />
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-800 py-4 font-semibold uppercase tracking-[3px] text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default ContactForm;