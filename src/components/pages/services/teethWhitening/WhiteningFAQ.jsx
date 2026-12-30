import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

function WhiteningFAQ() {
  const faqs = [
    {
      question: "Is professional teeth whitening safe for my enamel?",
      answer:
        "Yes. Professional whitening is performed using clinically tested, pH-balanced whitening gels that safely remove stains without damaging healthy enamel. Every treatment is supervised by our dental professionals for maximum safety and comfort.",
    },
    {
      question: "How long do the whitening results last?",
      answer:
        "Most patients enjoy brighter teeth for 1–2 years. Results depend on lifestyle habits such as coffee, tea, red wine, and smoking. We also provide after-care guidance to help maintain your new smile longer.",
    },
    {
      question: "Will the treatment make my teeth sensitive?",
      answer:
        "Some patients experience mild temporary sensitivity, but our advanced whitening system includes desensitizing agents that significantly reduce discomfort during and after treatment.",
    },
    {
      question: "How long does a whitening appointment take?",
      answer:
        "A professional whitening session usually takes about 60–90 minutes, including consultation, preparation, whitening application, and post-treatment instructions.",
    },
    {
      question: "Who is a good candidate for teeth whitening?",
      answer:
        "Most adults with healthy teeth and gums are suitable candidates. During your consultation, we'll examine your smile and recommend the best whitening option for your needs.",
    },
  ];

  const [active, setActive] = useState(0);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-[2px] text-teal-700">
            FAQs
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Common Questions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Everything you need to know about our professional teeth
            whitening treatments.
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
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-7 text-left"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {faq.question}
                </h3>

                <ChevronDown
                  size={24}
                  className={`transition-transform duration-300 ${
                    active === index ? "rotate-180 text-teal-700" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {active === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="overflow-hidden"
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

export default WhiteningFAQ;