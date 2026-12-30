import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

function TeamCard({ member, index }) {
  return (
    <Link to={member.link}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: index * 0.15,
        }}
        whileHover={{ y: -10 }}
        className="group cursor-pointer text-center"
      >
        <div className="relative inline-block">
          <img
            src={member.image}
            alt={member.name}
            className="mx-auto h-52 w-52 rounded-full border-4 border-white object-cover shadow-xl transition-all duration-300 group-hover:border-rose-400"
          />

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-teal-700 text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100"
          >
            <ExternalLink size={18} />
          </motion.div>
        </div>

        <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-teal-700">
          {member.name}
        </h3>

        <p className="mt-2 text-sm font-semibold uppercase tracking-[3px] text-rose-500">
          {member.role}
        </p>
      </motion.div>
    </Link>
  );
}

export default TeamCard;