import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How long do dental bridges last?",
    answer:
      "With proper care and regular dental check-ups, premium dental bridges typically last between 10 and 15 years, and often much longer. Good oral hygiene and routine cleanings help maximize their lifespan.",
  },
  {
    question: "Is the dental bridge procedure painful?",
    answer:
      "Not at all. The treatment is performed under local anesthesia to ensure complete comfort. Most patients experience only mild sensitivity for a day or two after the procedure.",
  },
  {
    question: "How should I care for my dental bridge?",
    answer:
      "Brush twice daily, floss using bridge floss threaders or interdental brushes, and visit your dentist every six months for professional cleanings and examinations.",
  },
];

function BridgeFAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Common Questions
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Everything you need to know about dental bridges.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm"
            >
              <button
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
                className="flex w-full items-center justify-between px-8 py-6 text-left"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    active === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: active === index ? "auto" : 0,
                  opacity: active === index ? 1 : 0,
                }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-lg leading-8 text-slate-600">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BridgeFAQ;