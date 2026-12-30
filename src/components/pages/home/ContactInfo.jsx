import { motion } from "framer-motion";
import { contactInfo } from "../../pages/home/contactData";

function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div>
        <h2 className="text-5xl font-bold text-slate-900">
          Get in Touch
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-500">
          Our boutique clinic is located in the heart of the city,
          designed for your comfort.
        </p>
      </div>

      <div className="space-y-8">
        {contactInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex gap-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100">
                <Icon
                  size={24}
                  className="text-rose-500"
                />
              </div>

              <div>
                <h4 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h4>

                {item.description.map((line) => (
                  <p
                    key={line}
                    className="text-slate-500"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Google Map */}
      <iframe
        title="Lumina Dental Location Map"
        src="https://maps.google.com/maps?q=Bethesda,MD%2020814&t=&z=14&ie=UTF8&iwloc=&output=embed"
        className="h-72 w-full rounded-3xl border border-slate-200"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </motion.div>
  );
}

export default ContactInfo;
