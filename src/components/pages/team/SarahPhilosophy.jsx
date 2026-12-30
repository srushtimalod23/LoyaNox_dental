import { motion } from "framer-motion";
import { Quote } from "lucide-react";

function SarahPhilosophy() {
  return (
    <section id="sarah-philosophy" className="relative overflow-hidden bg-teal-700 py-24">
      {/* Background Blur */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Quote className="mx-auto mb-8 h-16 w-16 text-rose-300" />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-light italic leading-relaxed text-white md:text-5xl"
        >
          "Creating smiles that radiate confidence while ensuring a
          painless, comfortable journey for every patient."
        </motion.blockquote>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 100 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-12 h-1 rounded-full bg-rose-400"
        />
      </div>
    </section>
  );
}

export default SarahPhilosophy;