import { motion } from "framer-motion";

function TreatmentCard({
  title,
  description,
  image,
  tags,
  color,
  index,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
      }}
      whileHover={{ y: -12 }}
      className={`group relative flex h-[500px] overflow-hidden rounded-3xl shadow-lg ${
        index === 1 ? "md:mt-12" : ""
      }`}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t ${color}`}
      />

      <div className="relative z-10 mt-auto p-8 text-white">
        <h3 className="mb-3 text-3xl font-bold">
          {title}
        </h3>

        <p className="mb-5 text-white/90">
          {description}
        </p>

        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default TreatmentCard;