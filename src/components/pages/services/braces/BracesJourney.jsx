import { motion } from "framer-motion";

import journey from "../../../../assets/images/braces/journey.jpg";

const steps = [
  {
    number: "1",
    title: "Initial Consultation",
    description:
      "Meet our orthodontic specialist for a comprehensive examination and discussion of your smile goals.",
  },
  {
    number: "2",
    title: "Digital Scanning",
    description:
      "We use advanced 3D digital scanners to create a precise model of your teeth without messy impressions.",
  },
  {
    number: "3",
    title: "Customized Strategy",
    description:
      "Receive a personalized treatment plan with clear aligners or braces based on your needs.",
  },
  {
    number: "4",
    title: "Ongoing Transformation",
    description:
      "Regular progress visits ensure your treatment stays comfortable, efficient, and on schedule.",
  },
];

function BracesJourney() {
  return (
    <section className="bg-teal-700 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2 lg:items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-5xl font-bold">
            The Journey to Your Best Smile
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
            We believe the treatment process should be as enjoyable as the
            final result. Every step is carefully planned to deliver comfort,
            confidence, and exceptional results.
          </p>

          <div className="relative mt-14 space-y-12">
            {/* Vertical Line */}
            <div className="absolute left-6 top-6 bottom-6 w-px bg-white/20" />

            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative z-10 flex gap-8"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold shadow-lg transition-all duration-300
                  ${
                    index === 0
                      ? "bg-rose-500 text-white"
                      : "border border-white/30 bg-white/10 text-white hover:bg-rose-500"
                  }`}
                >
                  {step.number}
                </div>

                <div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>

                  <p className="mt-3 leading-7 text-white/75">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[32px] shadow-2xl">
            <img
  src={journey}
  alt="Orthodontic Journey"
  className="h-full w-full object-cover"
/>
          </div>

          {/* Floating Testimonial */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="absolute -bottom-8 -left-8 max-w-xs rounded-3xl bg-rose-100 p-8 shadow-2xl"
          >
            <p className="italic leading-7 text-slate-700">
              "The 3D treatment plan showed exactly how my smile would look
              before I even started. It made the entire process exciting."
            </p>

            <p className="mt-5 font-bold text-slate-900">
              — Sarah T., Patient
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default BracesJourney;