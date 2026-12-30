import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, Trophy } from "lucide-react";

function AcademicEmma() {
  const achievements = [
    {
      icon: GraduationCap,
      title: "Bachelor of Science in Dental Hygiene",
      description:
        "University of Dental Arts, Summa Cum Laude",
    },
    {
      icon: ShieldCheck,
      title: "Specialized Periodontal Training",
      description:
        "Advanced Certification in Non-Surgical Periodontal Therapy",
    },
    {
      icon: Trophy,
      title: "Clinical Excellence Award",
      description:
        "Recognized for outstanding patient outcomes and gentle care protocols",
    },
  ];

  return (
    <section className="bg-teal-900 py-20 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h2 className="
              text-3xl
              md:text-5xl
              font-bold
              mb-8
            ">
              Academic & Professional Excellence
            </h2>


            <p className="
              text-lg
              leading-relaxed
              opacity-80
              max-w-xl
            ">
              Emma's journey in dental hygiene is marked by a continuous
              pursuit of excellence. She stays at the forefront of dental
              science through ongoing research and advanced certifications.
            </p>

          </motion.div>



          {/* Right Content */}
          <div className="space-y-10">

            {achievements.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  className="flex gap-6 group"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                >

                  {/* Icon */}
                  <div
                    className="
                      w-16
                      h-16
                      rounded-full
                      bg-teal-700
                      flex
                      items-center
                      justify-center
                      flex-shrink-0
                      group-hover:scale-110
                      transition-transform
                      duration-300
                    "
                  >
                    <Icon
                      size={30}
                      className="text-white"
                    />
                  </div>



                  {/* Text */}
                  <div>

                    <h4 className="
                      text-xl
                      font-semibold
                      mb-2
                    ">
                      {item.title}
                    </h4>


                    <p className="
                      text-base
                      opacity-70
                      leading-relaxed
                    ">
                      {item.description}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default AcademicEmma;