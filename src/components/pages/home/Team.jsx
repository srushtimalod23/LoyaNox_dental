import { motion } from "framer-motion";
import TeamCard from "./TeamCard";

import doctor1 from "../../../assets/images/team/doctor1.jpg";
import doctor2 from "../../../assets/images/team/doctor2.jpg";
import doctor3 from "../../../assets/images/team/doctor3.jpg";
import doctor4 from "../../../assets/images/team/doctor4.jpg";

const team = [
  {
    name: "Dr. Robert Chen",
    role: "Principal Dentist",
    image: doctor1,
    link: "/team/dr-robert-chen",
  },
  {
    name: "Dr. Sarah Miller",
    role: "Orthodontist",
    image: doctor2,
    link: "/team/dr-sarah-miller",
  },
  {
    name: "Dr. James Wilson",
    role: "Cosmetic Specialist",
    image: doctor3,
    link: "/team/dr-james-wilson",
  },
  {
    name: "Emma Thompson",
    role: "Lead Hygienist",
    image: doctor4,
    link: "/team/emma-thompson",
  },
];

function Team() {
  return (
    <section id="team" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-semibold uppercase tracking-[4px] text-rose-500">
            The Experts
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Meet Our Dental Masters
          </h2>
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;