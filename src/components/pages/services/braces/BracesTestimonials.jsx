import { motion } from "framer-motion";
import { Star } from "lucide-react";

import patient from "../../../../assets/images/braces/patient2.jpg";

function BracesTestimonials() {
  return (
    <section id="braces-results" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            PATIENT STORIES
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Smiles That Speak for Themselves
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Discover why families trust our orthodontic team to create
            confident, healthy smiles.
          </p>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -8 }}
          className="mx-auto max-w-3xl rounded-[36px] bg-slate-50 p-10 shadow-lg transition-all"
        >
          {/* Stars */}
          <div className="mb-8 flex gap-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={22}
                className="fill-amber-400 text-amber-400"
              />
            ))}
          </div>

          {/* Review */}
          <blockquote className="text-2xl font-semibold italic leading-10 text-slate-900">
            "The team's attention to detail is unmatched. My daughter actually
            looks forward to her orthodontic check-ups! The entire experience
            has been comfortable, professional, and truly life-changing."
          </blockquote>

          {/* Patient */}
          <div className="mt-10 flex items-center gap-5">
            <img
              src={patient}
              alt="Marcus Thompson"
              className="h-16 w-16 rounded-full object-cover shadow-md"
            />

            <div>
              <h4 className="text-lg font-bold text-slate-900">
                Marcus Thompson
              </h4>

              <p className="text-slate-500">
                Parent of Sophie
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default BracesTestimonials;