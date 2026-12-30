import { motion } from "framer-motion";
import {
  History,
  Users,
  Stethoscope,
  MapPin,
} from "lucide-react";

const stats = [
  {
    id: 1,
    icon: History,
    number: "20+",
    title: "Years Experience",
  },
  {
    id: 2,
    icon: Users,
    number: "15K+",
    title: "Patients Treated",
  },
  {
    id: 3,
    icon: Stethoscope,
    number: "12",
    title: "Expert Dentists",
  },
  {
    id: 4,
    icon: MapPin,
    number: "04",
    title: "Clinic Locations",
  },
];

function TrustStats() {
  return (
    <section className="bg-teal-700 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-4">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                scale: 1.05,
              }}
              className="text-center text-white"
            >
              <div className="mb-4 flex justify-center">
                <Icon
                  size={42}
                  className="text-rose-500"
                />
              </div>

              <h2 className="text-4xl font-bold">
                {item.number}
              </h2>

              <p className="mt-2 text-sm tracking-wide text-teal-100">
                {item.title}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default TrustStats;