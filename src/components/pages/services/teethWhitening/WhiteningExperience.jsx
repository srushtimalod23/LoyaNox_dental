import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Brush,
  Sparkles,
} from "lucide-react";

function WhiteningExperience() {

  const steps = [
    {
      number: "01.",
      title: "Consultation",
      description:
        "We assess your enamel health and identify the perfect shade targets for your unique facial features.",
      icon: ClipboardCheck,
    },
    {
      number: "02.",
      title: "Application",
      description:
        "Our high-potency gel is applied with surgical precision, ensuring even coverage and gum protection.",
      icon: Brush,
    },
    {
      number: "03.",
      title: "Post-Care",
      description:
        "Leave with a specialized kit and desensitizing serum to maintain your brilliance at home.",
      icon: Sparkles,
    },
  ];


  return (
    <section className="bg-slate-50 py-24 md:py-32">

      <div className="mx-auto max-w-7xl px-6 lg:px-10">


        {/* Header */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >

          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            The Whitening Experience
          </h2>


          <p className="mt-5 text-lg leading-8 text-slate-600">
            A streamlined, therapeutic journey designed for comfort
            and precision results.
          </p>

        </motion.div>



        {/* Steps */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">


          {steps.map((step, index) => {

            const Icon = step.icon;


            return (

              <motion.div
                key={step.title}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}

                className="group"
              >


                <div
                  className="
                  flex aspect-square flex-col items-center
                  justify-center rounded-3xl
                  bg-white p-10 text-center
                  shadow-sm transition-all duration-500
                  hover:-translate-y-3
                  hover:shadow-2xl
                  "
                >


                  {/* Icon */}
                  <div
                    className="
                    mb-8 flex h-16 w-16
                    items-center justify-center
                    rounded-full bg-teal-100
                    text-teal-700
                    transition-transform duration-500
                    group-hover:scale-110
                    "
                  >

                    <Icon size={32} strokeWidth={2}/>

                  </div>



                  {/* Title */}
                  <h3 className="mb-4 text-2xl font-bold text-slate-900">

                    {step.number} {step.title}

                  </h3>



                  {/* Description */}
                  <p className="leading-7 text-slate-600">

                    {step.description}

                  </p>


                </div>


              </motion.div>

            );

          })}


        </div>


      </div>

    </section>
  );
}


export default WhiteningExperience;