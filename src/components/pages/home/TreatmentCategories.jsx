import TreatmentCard from "./TreatmentCard";
import { treatments } from "./treatments";

function TreatmentCategories() {
  return (
    <section
      id="treatments"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold text-slate-900">
            Our Treatments
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Comprehensive dental care using the latest
            technology and personalized treatment plans.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {treatments.map((item, index) => (
            <TreatmentCard
              key={item.id}
              {...item}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TreatmentCategories;