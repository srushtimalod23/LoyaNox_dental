import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How often should I visit for a hygiene appointment?",
    answer:
      "Most patients should visit every 6 months. However, if you have a history of gum disease or other oral health concerns, we may recommend a 3 or 4-month interval to maintain optimal oral health.",
  },
  {
    question: "Is the cleaning process painful?",
    answer:
      "Our hygiene treatments are designed to be gentle and comfortable. For patients with sensitivity, we offer topical numbing gels and modern ultrasonic technology to provide a pain-free experience.",
  },
  {
    question:
      "What is the difference between brushing and a professional cleaning?",
    answer:
      "Brushing removes plaque from the surface of your teeth. Once plaque hardens into tartar (calculus), it can only be removed by a dental professional using specialized instruments. Professional cleanings also remove bacteria below the gumline where a toothbrush cannot reach.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-slate-900">
            Hygiene FAQs
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-teal-600" />
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className="overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-7 text-left"
              >
                <h3 className="text-lg font-semibold text-slate-900 md:text-xl">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-7 pb-7 leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;