import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { faqs } from "./faqData";
import FAQItem from "./FAQItem";

function FAQ() {
  const [openId, setOpenId] = useState(1);

  return (
    <section id="faq" className="bg-slate-50 py-24">

      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-4"
        >
          <p className="font-semibold uppercase tracking-[5px] text-rose-500">
            FAQ
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Common Questions
          </h2>

          <p className="mt-8 leading-8 text-slate-500">
            Can't find the answer you're looking for?
            Reach out to our friendly team anytime.
          </p>

          <button
            type="button"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-10 flex cursor-pointer items-center gap-3 font-semibold text-teal-700 transition hover:gap-5"
          >
            Ask a specific question

            <ArrowRight size={20} />
          </button>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5 lg:col-span-8"
        >
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              openId={openId}
              setOpenId={setOpenId}
            />
          ))}
        </motion.div>

      </div>

    </section>
  );
}

export default FAQ;