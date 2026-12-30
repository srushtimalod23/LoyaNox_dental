import { motion } from "framer-motion";

import gallery1 from "../../../assets/images/team/gallery1.jpg";
import gallery2 from "../../../assets/images/team/gallery2.jpg";
import gallery3 from "../../../assets/images/team/gallery3.jpg";
import gallery4 from "../../../assets/images/team/gallery4.jpg";

const images = [
  {
    image: gallery1,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    image: gallery2,
    className: "",
  },
  {
    image: gallery3,
    className: "",
  },
  {
    image: gallery4,
    className: "md:col-span-2",
  },
];

function DayAtLumina() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-teal-600 font-semibold">
            Gallery
          </p>

          <h2 className="text-5xl font-bold text-slate-900">
            A Day at Lumina
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Where clinical precision meets luxury hospitality.
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-2 md:h-[650px]">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.03,
              }}
              className={`group overflow-hidden rounded-3xl shadow-xl ${item.className}`}
            >
              <img
                src={item.image}
                alt="Dental Clinic"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DayAtLumina;