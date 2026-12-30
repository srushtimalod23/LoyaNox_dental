import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import emma from "../../../assets/images/team/doctor4.jpg";

function HeroEmma() {
  const navigate = useNavigate();

  return (
    <section className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          className="
            col-span-12 
            md:col-span-5 
            order-2 
            md:order-1
          "
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <span
            className="
              inline-block
              text-sm
              uppercase
              tracking-[0.3em]
              text-rose-500
              font-semibold
              mb-5
            "
          >
            Meet Our Specialists
          </span>


          <h1
            className="
              text-5xl
              md:text-6xl
              font-bold
              text-slate-900
              leading-tight
              mb-5
            "
          >
            Emma Thompson
          </h1>


          <h2
            className="
              text-2xl
              md:text-3xl
              italic
              text-teal-700
              mb-8
            "
          >
            Lead Hygienist
          </h2>


          <p
            className="
              text-lg
              text-slate-600
              leading-relaxed
              max-w-md
              mb-10
            "
          >
            With over a decade of clinical experience, Emma combines technical
            precision with a gentle, patient-first approach. Her dedication to
            preventative oral health ensures every smile is not just bright,
            but foundationally healthy.
          </p>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

           <motion.button
  type="button"
  onClick={() => navigate("/#appointment", { state: { treatment: "Dental Hygiene" } })}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="
    px-10
    py-4
    bg-gradient-to-r
    from-teal-600
    to-teal-500
    text-white
    rounded-full
    font-semibold
    tracking-wide
    shadow-lg
    hover:shadow-xl
    transition-all
    duration-300
  "
>
    Schedule Consultation
</motion.button>


            <motion.button
              type="button"
              onClick={() => document.getElementById("emma-philosophy")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                px-10
                py-4
                border-2
                border-teal-700
                text-teal-700
                rounded-full
                font-semibold
                transition-all
                hover:bg-teal-700
                hover:text-white
              "
            >
              View Philosophy
            </motion.button>

          </div>

        </motion.div>



        {/* Right Image */}
        <motion.div
          className="
            relative
            col-span-12
            md:col-start-7
            md:col-span-6
            order-1
            md:order-2
          "
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div
            className="
              relative
              aspect-[4/5]
              rounded-[32px]
              overflow-hidden
              shadow-2xl
            "
          >

            <img
              src={emma}
              alt="Emma Thompson - Lead Hygienist"
              className="
                w-full
                h-full
                object-cover
              "
            />


            {/* Image Overlay Border */}
            <div
              className="
                absolute
                inset-0
                rounded-[32px]
                ring-1
                ring-inset
                ring-black/10
              "
            />

          </div>


          {/* Floating Experience Card */}
          <motion.div
            className="
              absolute
              hidden
              md:flex
              bottom-10
              left-10
              bg-white
              rounded-2xl
              px-6
              py-4
              shadow-xl
              items-center
              gap-3
            "
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >

            <div>
              <p className="text-2xl font-bold text-teal-700">
                10+
              </p>

              <p className="text-sm text-gray-500">
                Years Experience
              </p>
            </div>

          </motion.div>


        </motion.div>

      </div>
    </section>
  );
}

export default HeroEmma;