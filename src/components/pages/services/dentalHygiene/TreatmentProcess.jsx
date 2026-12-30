import { motion } from "framer-motion";
import {
  SearchCheck,
  Droplets,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    icon: SearchCheck,
    title: "Consultation & Scaling",
    description:
      "We begin with a thorough assessment of your gum health, followed by expert removal of plaque and tartar buildup from hard-to-reach areas.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: Droplets,
    title: "Deep Cleaning",
    description:
      "Using precision instruments, we perform a detailed cleaning beneath the gumline to eliminate bacteria and ensure deep periodontal health.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: Sparkles,
    title: "Polish & Protect",
    description:
      "We finish with a professional polish to remove surface stains and apply a protective fluoride treatment for long-lasting enamel strength.",
    color: "bg-teal-100 text-teal-700",
  },
];

const features = [
  "Comprehensive Oral Exam",
  "Professional Scaling",
  "Surface Stain Removal",
  "Gum Health Assessment",
  "Personalized Oral Care Plan",
  "Fluoride Treatment",
];

function TreatmentProcess() {
  const navigate = useNavigate();
  return (
    <>
      {/* Treatment Process */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <h2 className="text-4xl font-bold text-slate-900">
              Your Hygiene Visit
            </h2>

            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-teal-600" />
          </motion.div>

          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -8 }}
                  className="rounded-3xl border bg-white p-10 shadow-lg transition-all"
                >
                  <div
                    className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${step.color}`}
                  >
                    <Icon size={34} />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="leading-7 text-slate-600">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="hygiene-pricing" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl font-bold text-slate-900">
              Transparent Care
            </h2>

            <p className="mt-3 text-lg text-slate-600">
              Quality hygiene care with no hidden surprises.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-white p-12 shadow-2xl"
          >
            <div className="absolute -top-4 right-10 rounded-full bg-teal-600 px-5 py-2 font-semibold text-white">
              Most Popular
            </div>

            <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div>
                <h3 className="text-3xl font-bold text-slate-900">
                  Hygiene Appointment
                </h3>

                <p className="mt-2 text-slate-600">
                  Comprehensive dental wellness session
                </p>
              </div>

              <div className="text-right">
                <p className="text-gray-500">From</p>

                <h2 className="text-6xl font-bold text-teal-600">$99</h2>
              </div>
            </div>

            <div className="mb-12 grid gap-6 md:grid-cols-2">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={22}
                    className="text-teal-600"
                  />

                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Dental Hygiene" } })}
              className="w-full cursor-pointer rounded-full bg-teal-600 py-5 text-lg font-semibold text-white shadow-lg transition hover:bg-teal-700"
            >
              Book This Appointment
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default TreatmentProcess;
