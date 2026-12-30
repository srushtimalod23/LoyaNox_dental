import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import aboutMain from "../../../assets/images/about/about-main.jpg";
import aboutTech from "../../../assets/images/about/about-tech.jpg";

const features = [
  "State-of-the-art diagnostic equipment",
  "Compassionate, multi-lingual staff",
  "Comprehensive care for the whole family",
];

function About() {
  return (
    <section id="about" className="bg-white py-24 overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Images */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src={aboutMain}
            alt="Dental Team"
            className="w-4/5 rounded-3xl object-cover shadow-2xl"
          />

          <img
            src={aboutTech}
            alt="Dental Technology"
            className="absolute -bottom-10 right-0 w-3/5 rounded-3xl border-8 border-white object-cover shadow-2xl"
          />
        </motion.div>

        {/* Content */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 uppercase tracking-[5px] text-rose-500 font-semibold">
            Since 2004
          </p>

          <h2 className="text-5xl font-bold leading-tight text-slate-900">
            Over 20 Years of Experience in Creating Healthy Smiles
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            At Lumina Dental Care, we believe clinical excellence should always
            go hand in hand with patient comfort. Every patient receives
            personalized treatment using the latest technology in a warm,
            welcoming environment.
          </p>

          <div className="mt-10 space-y-5">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4"
              >
                <div className="rounded-full bg-rose-100 p-2">
                  <CheckCircle
                    size={22}
                    className="text-rose-500"
                  />
                </div>

                <p className="font-semibold text-slate-800">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => document.getElementById("team")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-10 cursor-pointer rounded-full bg-teal-700 px-8 py-4 font-semibold text-white transition hover:bg-teal-800"
          >
            Learn More About Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default About;