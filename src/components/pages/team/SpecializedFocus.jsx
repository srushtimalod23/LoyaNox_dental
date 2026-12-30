import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Smile,
  GraduationCap,
} from "lucide-react";

function SpecializedFocus() {

  const specialties = [
    {
      icon: ShieldCheck,
      title: "Preventative Care",
      description:
        "Customized maintenance plans to protect your natural smile for decades.",
    },
    {
      icon: Smile,
      title: "Periodontal Therapy",
      description:
        "Non-invasive treatments for gum health using the latest clinical tech.",
    },
    {
      icon: Sparkles,
      title: "Teeth Whitening",
      description:
        "Professional-grade brightening with sensitivity management protocols.",
    },
    {
      icon: GraduationCap,
      title: "Patient Education",
      description:
        "Visual guides and personalized toolkits for superior at-home care.",
    },
  ];


  return (
    <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">

      {/* Heading */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <h2
          className="
            text-3xl
            md:text-5xl
            font-bold
            text-slate-900
            mb-4
          "
        >
          Specialized Clinical Focus
        </h2>


        <p
          className="
            text-lg
            text-slate-600
            max-w-2xl
            mx-auto
            leading-relaxed
          "
        >
          Advanced techniques merged with artisanal attention to detail for
          optimal oral health.
        </p>

      </motion.div>



      {/* Cards */}
      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        gap-8
      ">

        {specialties.map((item, index) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              className="
                bg-white
                p-10
                rounded-3xl
                shadow-lg
                border
                border-gray-100
                hover:-translate-y-2
                transition-all
                duration-300
              "
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >

              {/* Icon */}
              <Icon
                size={42}
                className="
                  text-slate-900
                  mb-6
                "
              />


              {/* Title */}
              <h3
                className="
                  text-2xl
                  font-semibold
                  text-slate-900
                  mb-4
                "
              >
                {item.title}
              </h3>


              {/* Description */}
              <p
                className="
                  text-gray-600
                  leading-relaxed
                "
              >
                {item.description}
              </p>


            </motion.div>
          );
        })}

      </div>

    </section>
  );
}

export default SpecializedFocus;