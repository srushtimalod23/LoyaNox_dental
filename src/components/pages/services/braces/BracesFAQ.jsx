import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does orthodontic treatment take?",
    answer:
      "Treatment time varies based on individual needs. Most patients complete treatment within 12 to 24 months. During your consultation, we provide a personalized timeline using advanced 3D digital simulation.",
    open: true,
  },
  {
    question: "Are braces painful?",
    answer:
      "Modern orthodontics uses gentle, continuous pressure to move teeth comfortably. You may experience mild soreness for a few days after adjustments or changing aligners, but it usually fades quickly.",
  },
  {
    question: "Is Invisalign right for me?",
    answer:
      "Invisalign is suitable for most orthodontic concerns, including crowded teeth, gaps, and many bite problems. During your consultation, we'll determine if clear aligners are the best option for your smile.",
  },
];

function BracesFAQ() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Find answers to the most common questions about braces,
            Invisalign, and orthodontic treatment.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.question}
              open={faq.open}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-7">
                <span className="text-xl font-semibold text-slate-900">
                  {faq.question}
                </span>

                <ChevronDown
                  size={24}
                  className="transition-transform duration-300 group-open:rotate-180"
                />
              </summary>

              <div className="px-7 pb-7 text-lg leading-8 text-slate-600">
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BracesFAQ;