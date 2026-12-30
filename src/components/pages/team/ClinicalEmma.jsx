import { motion } from "framer-motion";
import { Quote } from "lucide-react";

function ClinicalEmma() {
  return (
    <section id="emma-philosophy" className="py-20 px-6 md:px-16 bg-slate-50">

      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        {/* Quote Icon */}
        <Quote
          size={70}
          strokeWidth={2}
          className="
            mx-auto
            mb-8
            text-teal-700
            opacity-20
            fill-current
          "
        />


        {/* Quote */}
        <blockquote
          className="
            text-3xl
            md:text-5xl
            font-semibold
            italic
            leading-relaxed
            text-slate-900
            mb-8
          "
        >
          "Dental care should be a conversation, not just a procedure. I
          believe in empowering my patients through education, turning every
          cleaning into a step toward lifelong wellness."
        </blockquote>


        {/* Author */}
        <cite
          className="
            text-sm
            md:text-base
            text-rose-500
            uppercase
            tracking-[0.3em]
            font-semibold
            not-italic
          "
        >
          — Emma Thompson
        </cite>

      </motion.div>

    </section>
  );
}

export default ClinicalEmma;