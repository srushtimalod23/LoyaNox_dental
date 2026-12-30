import { motion } from "framer-motion";
import {
  GraduationCap,
  BadgeCheck,
  Award,
} from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    title: "UCLA School of Dentistry",
    description:
      "Doctor of Dental Surgery (DDS) with Distinction in Clinical Aesthetics.",
    bg: "bg-rose-100",
    color: "text-rose-500",
  },
  {
    icon: BadgeCheck,
    title: "AACD Fellowship",
    description:
      "Accredited Fellow of the American Academy of Cosmetic Dentistry.",
    bg: "bg-teal-100",
    color: "text-teal-600",
  },
  {
    icon: Award,
    title: "Mastership in LVIL",
    description:
      "Advanced studies in neuromuscular dentistry and facial aesthetics.",
    bg: "bg-amber-100",
    color: "text-amber-600",
  },
];

function AcademicExcellence() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="font-semibold uppercase tracking-[4px] text-rose-500">
            Credentials
          </span>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Academic Excellence
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-rose-500"></div>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                className="rounded-3xl bg-white p-10 text-center shadow-lg transition-all"
              >
                <div
                  className={`mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full ${item.bg}`}
                >
                  <Icon className={`h-8 w-8 ${item.color}`} />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="leading-8 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AcademicExcellence;
