import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import overviewImage from "../../../../assets/images/compositeFillings/overview.jpg";

function Overview() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={overviewImage}
              alt="Composite Dental Filling"
              className="aspect-square w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="mb-8 text-4xl font-bold text-slate-900 lg:text-5xl">
            Science Meets Artistry
          </h2>

          <p className="mb-6 text-lg leading-8 text-slate-600">
            A dental filling is a restorative treatment used to repair a tooth
            damaged by decay or fracture. Traditional silver amalgam fillings
            were durable but often visible and required removing more healthy
            tooth structure.
          </p>

          <p className="mb-8 text-lg leading-8 text-slate-600">
            At <span className="font-semibold text-teal-700">Lumina Dental</span>,
            we exclusively use premium composite resin fillings. These
            tooth-colored restorations bond directly to your natural tooth,
            preserving healthy enamel while delivering exceptional strength,
            durability, and a seamless natural appearance.
          </p>

          <div className="flex items-center gap-3 rounded-xl bg-teal-50 px-5 py-4">
            <BadgeCheck className="h-6 w-6 text-teal-600" />
            <span className="font-semibold text-slate-800">
              Premium Clinical-Grade Composite Materials
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Overview;