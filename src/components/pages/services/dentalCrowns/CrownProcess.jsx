import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Comprehensive examination with digital scans and a personalized treatment plan tailored to your smile.",
  },
  {
    number: "02",
    title: "Preparation",
    description:
      "The tooth is gently prepared, and precise digital impressions are taken for a perfectly fitting crown.",
  },
  {
    number: "03",
    title: "Fabrication",
    description:
      "Your custom porcelain or zirconia crown is expertly crafted to match the color and shape of your natural teeth.",
  },
  {
    number: "04",
    title: "Placement",
    description:
      "Your finished crown is securely bonded, restoring strength, comfort, and a beautiful natural-looking smile.",
  },
];

function CrownProcess() {
  return (
    <section className="mx-4 overflow-hidden rounded-[40px] bg-gradient-to-r from-teal-700 to-teal-900 py-24 text-white md:mx-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px]">
            Our Process
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            The Crown Journey
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-teal-100">
            A smooth, comfortable treatment experience designed to restore your
            smile with precision, beauty, and long-lasting durability.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <span className="absolute -left-2 -top-10 text-8xl font-extrabold text-white/10 transition-all duration-300 group-hover:text-white/20">
                {step.number}
              </span>

              <div className="relative pt-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl font-bold text-teal-700 shadow-lg">
                  {step.number}
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="leading-7 text-teal-100">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CrownProcess;