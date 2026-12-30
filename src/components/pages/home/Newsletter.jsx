import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { apiRequest } from "../../../lib/api";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await apiRequest("/api/newsletter", {
        method: "POST",
        body: { email: trimmed },
      });
      setStatusMessage(
        response.message || "Thanks for subscribing! Watch your inbox for dental care tips."
      );
      setEmail("");
    } catch (err) {
      setError(err.message || "Could not subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-y border-teal-100 bg-teal-50/40 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-full bg-teal-600 p-3 text-white">
              <Mail size={22} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Join our Newsletter
            </h2>
          </div>

          <p className="max-w-xl text-slate-600">
            Receive oral health tips, dental care advice, special offers,
            and exclusive updates directly in your inbox.
          </p>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-xl"
        >
          {statusMessage ? (
            <div className="flex items-center gap-3 rounded-full border border-teal-200 bg-white px-6 py-4 text-teal-800 shadow-sm">
              <CheckCircle2 size={22} className="shrink-0 text-teal-600" />
              <span className="font-medium">{statusMessage}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
              <div className="flex flex-col gap-4 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 rounded-full border border-slate-200 bg-white px-6 py-4 outline-none transition focus:border-teal-600"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 font-semibold uppercase tracking-wider text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>
              {error && (
                <p className="px-4 text-sm font-medium text-rose-600">{error}</p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default Newsletter;