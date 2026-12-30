import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pill,
  Eye,
  ShieldCheck,
  X,
  CalendarDays,
} from "lucide-react";

import featureBg from "../../../assets/images/feature/feature-bg.jpg";

const features = [
  {
    icon: Pill,
    title: "Safe Medication",
    detail: "Gentle, individualized comfort protocols monitored carefully throughout every appointment.",
  },
  {
    icon: Eye,
    title: "Expert Supervision",
    detail: "Every procedure is led by experienced specialists using 3D digital imaging and diagnostics.",
  },
  {
    icon: ShieldCheck,
    title: "Pristine Hygiene",
    detail: "Hospital-grade sterilization systems and single-use clinical instruments for complete peace of mind.",
  },
];

function FeatureHighlight() {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden py-28">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={featureBg}
            alt="Dental Clinic"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 text-center">
          {/* Play Button */}
          <motion.button
            type="button"
            aria-label="Open clinic experience preview"
            onClick={() => setTourOpen(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mb-10 flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-rose-500 shadow-2xl"
          >
            <Play
              size={42}
              className="ml-1 text-white"
              fill="white"
            />
          </motion.button>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 max-w-3xl text-5xl font-bold text-white"
          >
            Your Journey to a Perfect Smile
          </motion.h2>

          {/* Features */}
          <div className="grid gap-10 md:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  className="flex flex-col items-center"
                >
                  <div className="mb-5 rounded-full bg-white/10 p-5 backdrop-blur-md">
                    <Icon size={34} className="text-rose-300" />
                  </div>

                  <h3 className="text-lg font-semibold uppercase tracking-[3px] text-white">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clinic Experience Modal */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTourOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close clinic tour"
                onClick={() => setTourOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow transition hover:bg-white"
              >
                <X size={20} />
              </button>

              <img
                src={featureBg}
                alt="Inside Lumina Dental Clinic"
                className="h-56 w-full object-cover"
              />

              <div className="p-8">
                <p className="text-xs font-bold uppercase tracking-[3px] text-rose-500">
                  Clinic Experience
                </p>
                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  Modern Care Designed Around Your Comfort
                </h3>

                <div className="mt-6 space-y-4">
                  {features.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                          <Icon size={22} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.title}</h4>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTourOpen(false);
                    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-700 py-4 font-semibold text-white transition hover:bg-teal-800"
                >
                  <CalendarDays size={20} />
                  Book Your Visit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FeatureHighlight;