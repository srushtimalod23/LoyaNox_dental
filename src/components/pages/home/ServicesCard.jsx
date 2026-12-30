import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  delay,
  link,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        y: -12,
        transition: { duration: 0.3 },
      }}
      className="group rounded-3xl bg-white p-8 shadow-lg transition-all"
    >
      <div className="mb-6 inline-flex rounded-2xl bg-rose-100 p-4">
        <Icon className="h-8 w-8 text-rose-500" />
      </div>

      <h3 className="mb-4 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mb-8 leading-7 text-slate-600">
        {description}
      </p>

      <div className="flex items-center justify-between border-t pt-6">
  <span className="text-lg font-bold text-teal-700">
    {price}
  </span>

  <Link to={link}>
    <button className="rounded-full p-2 transition hover:bg-gray-100">
      <ArrowRight className="transition group-hover:translate-x-2" />
    </button>
  </Link>
</div>
    </motion.div>
  );
}

export default ServiceCard;