import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

function Contact() {
  return (
   <section
  id="contact"
  className="bg-slate-50 py-24"
>
      <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">

        <ContactInfo />

        <ContactForm />

      </div>
    </section>
  );
}

export default Contact;