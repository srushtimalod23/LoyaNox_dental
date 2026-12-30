import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import whiteningImage from "../../../../assets/images/whitening/why-professional.jpg";

function WhyProfessionalWhitening() {
  const benefits = [
    {
      title: "Long-Lasting Results",
      description:
        "Our professional whitening solution penetrates beyond surface stains, delivering brighter teeth that can last up to two years with proper care.",
    },
    {
      title: "Sensitivity Management",
      description:
        "Advanced whitening formulas and post-treatment care help reduce sensitivity while keeping your treatment comfortable.",
    },
    {
      title: "Customized Treatment",
      description:
        "Every whitening procedure is tailored to your smile, ensuring even shade improvement and maximum safety.",
    },
  ];

  return (
    <section className="overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-[2px] text-teal-700">
            Why Choose Professional Care
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Clinical Excellence
            <span className="block text-teal-700">
              Over Store-Bought Kits
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Professional whitening provides safer, deeper, and longer-lasting
            results than over-the-counter products. Every treatment is carefully
            monitored to protect your enamel while delivering a noticeably
            brighter smile.
          </p>

          <div className="mt-12 space-y-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="flex items-start gap-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                  <CheckCircle2 size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-slate-900">
                    {benefit.title}
                  </h4>

                  <p className="mt-2 leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Decorative Blur */}
          <div className="absolute -left-10 -top-10 h-52 w-52 rounded-full bg-teal-200/30 blur-3xl"></div>
          <div className="absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-cyan-200/30 blur-3xl"></div>

          <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
            <img
              src={whiteningImage}
              alt="Professional Teeth Whitening"
              className="aspect-[4/5] h-full w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-3xl font-bold text-teal-700">
              2 Years
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              Results with proper care
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default WhyProfessionalWhitening;