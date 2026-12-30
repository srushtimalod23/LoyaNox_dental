import { motion } from "framer-motion";
import { Star } from "lucide-react";

import patient1 from "../../../assets/images/team/patient1.jpg";
import patient2 from "../../../assets/images/team/patient2.jpg";

const stories = [
  {
    image: patient1,
    name: "Elena R.",
    role: "Marketing Executive",
    review:
      "Dr. Miller completely transformed my confidence. The Invisalign process was so seamless that I often forgot I was even wearing them. The clinic feels more like a luxury spa than a dental office.",
  },
  {
    image: patient2,
    name: "David M.",
    role: "Parent",
    review:
      "As a parent, I appreciated how Dr. Miller explained every step to my son. She made him feel relaxed throughout the treatment, and the final results exceeded our expectations.",
  },
];

function PatientStories() {
  return (
    <section className="bg-slate-100 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-semibold uppercase tracking-[4px] text-rose-500">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Patient Success Stories
          </h2>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-10 lg:grid-cols-2">

          {stories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              whileHover={{ y: -8 }}
              className="relative rounded-[32px] bg-white p-10 shadow-xl"
            >
              {/* Patient Image */}

              <img
                src={story.image}
                alt={story.name}
                className="absolute -top-8 right-8 h-20 w-20 rounded-full border-4 border-white object-cover shadow-lg"
              />

              {/* Stars */}

              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}

              <p className="mb-8 text-lg italic leading-8 text-slate-600">
                "{story.review}"
              </p>

              {/* Name */}

              <h4 className="text-xl font-bold text-slate-900">
                {story.name}
              </h4>

              <p className="mt-1 text-rose-500">
                {story.role}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default PatientStories;