import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import gallery1 from "../../../assets/images/team/gallery1.jpg";
import gallery2 from "../../../assets/images/team/gallery2.jpg";
import gallery3 from "../../../assets/images/team/gallery3.jpg";
import gallery4 from "../../../assets/images/team/gallery4.jpg";

const baseImages = [
  { src: gallery1, alt: "Lumina Dental treatment suite" },
  { src: gallery2, alt: "Modern digital diagnostics" },
  { src: gallery3, alt: "Patient consultation room" },
  { src: gallery4, alt: "Welcoming clinic interior" },
];

function Collection() {
  const [offset, setOffset] = useState(0);

  const rotatePrev = () => {
    setOffset((prev) => (prev - 1 + baseImages.length) % baseImages.length);
  };

  const rotateNext = () => {
    setOffset((prev) => (prev + 1) % baseImages.length);
  };

  const orderedImages = baseImages.map(
    (_, idx) => baseImages[(idx + offset) % baseImages.length]
  );

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-2 text-rose-500 uppercase tracking-[4px] font-semibold">
              Gallery
            </p>

            <h2 className="text-4xl font-bold text-slate-900">
              A Day at Lumina
            </h2>

            <p className="mt-4 max-w-xl text-slate-600">
              Inside our state-of-the-art facility where Dr. Robert Chen
              and the team deliver exceptional dental care in a calm,
              luxurious environment.
            </p>
          </div>

          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              aria-label="Previous gallery photo"
              onClick={rotatePrev}
              className="cursor-pointer rounded-full border p-3 transition hover:bg-gray-100"
            >
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              aria-label="Next gallery photo"
              onClick={rotateNext}
              className="cursor-pointer rounded-full border p-3 transition hover:bg-gray-100"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Images */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {orderedImages.map((image, index) => (
            <motion.div
              key={image.src}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.04 }}
              className={`group relative overflow-hidden rounded-3xl shadow-lg ${
                index % 2 !== 0 ? "lg:translate-y-8" : ""
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 bg-teal-900/20 opacity-0 transition group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Collection;