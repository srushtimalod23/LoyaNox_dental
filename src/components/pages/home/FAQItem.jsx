import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

function FAQItem({
  faq,
  openId,
  setOpenId,
}) {
  const isOpen = openId === faq.id;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <button
        onClick={() =>
          setOpenId(isOpen ? null : faq.id)
        }
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <span className="text-lg font-semibold text-slate-900">
          {faq.question}
        </span>

        <ChevronDown
          className={`transition duration-300 ${
            isOpen ? "rotate-180 text-teal-700" : ""
          }`}
        />
      </button>

      <AnimatePresence>

        {isOpen && (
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
              duration: 0.35,
            }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 leading-7 text-slate-500">
              {faq.answer}
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default FAQItem;