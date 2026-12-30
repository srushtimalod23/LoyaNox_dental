import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function BridgeCTA() {
  const navigate = useNavigate();
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
  initial={{ opacity: 0, scale: 0.96 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="relative overflow-hidden rounded-[48px] bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-8 py-20 text-center shadow-2xl md:px-16"
>

  {/* Decorative Background Blur */}
  <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

  <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

  {/* Content */}
  <div className="relative z-10 mx-auto max-w-3xl">
    <h2 className="text-4xl font-bold text-white md:text-6xl">
      Ready to Transform Your Smile?
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90">
      Schedule your comprehensive consultation today and discover
      how our precision-crafted dental bridges can restore your
      confidence.
    </p>

    <button
      type="button"
      onClick={() => navigate("/#appointment", { state: { treatment: "Dental Bridges" } })}
      className="mt-10 cursor-pointer rounded-full bg-white px-10 py-4 text-lg font-semibold text-teal-700 transition hover:bg-slate-100"
    >
      Book Appointment
    </button>
  </div>

</motion.div>
          </div>
     
    </section>
  );
}

export default BridgeCTA;