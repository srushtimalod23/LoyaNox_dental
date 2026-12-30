import { motion } from "framer-motion";

import clinic1 from "../../../assets/images/team/clinic1.jpg";
import clinic2 from "../../../assets/images/team/clinic2.jpg";
import clinic3 from "../../../assets/images/team/clinic3.jpg";

function DayWithEmma() {
  return (
    <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      {/* Heading */}
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
          At Work in the Collective
        </h2>
      </motion.div>

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[700px]">

        {/* Large Image */}
        <motion.div
          className="md:col-span-8 rounded-3xl overflow-hidden relative group"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <img
            src={clinic1}
            alt="Emma treating a patient"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">
            <h3 className="text-white text-3xl font-semibold">
              Precision & Care
            </h3>
          </div>
        </motion.div>

        {/* Right Images */}
        <div className="md:col-span-4 grid grid-rows-2 gap-6">

          <motion.div
            className="rounded-3xl overflow-hidden group"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src={clinic2}
              alt="Dental instruments"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </motion.div>

          <motion.div
            className="rounded-3xl overflow-hidden group"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <img
              src={clinic3}
              alt="Consultation with patient"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default DayWithEmma;