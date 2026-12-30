import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long do dental crowns last?",
    answer:
      "With excellent oral hygiene and regular dental check-ups, our premium zirconia and porcelain crowns typically last between 15 and 20 years.",
    open: true,
  },
  {
    question: "Is the procedure painful?",
    answer:
      "Patient comfort is our priority. We use local anesthesia to ensure you feel absolutely nothing during the preparation. Most patients report only mild sensitivity for a day or two afterward.",
  },
  {
    question: "What materials are used for crowns?",
    answer:
      "We primarily use E-Max Porcelain for front teeth and High-Translucency Zirconia for back teeth, providing both exceptional aesthetics and long-lasting strength.",
  },
];

function CrownFAQ() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="font-semibold uppercase tracking-[4px] text-rose-500">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Find answers to the most common questions about our premium
            dental crown treatments.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.details
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              open={faq.open}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-6">
                <span className="text-lg font-semibold text-slate-900">
                  {faq.question}
                </span>

                <ChevronDown className="transition-transform duration-300 group-open:rotate-180" />
              </summary>

              <div className="px-6 pb-6 text-slate-600 leading-7">
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CrownFAQ;