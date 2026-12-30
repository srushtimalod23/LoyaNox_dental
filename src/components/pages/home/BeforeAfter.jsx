import { motion } from "framer-motion";
import { useState } from "react";

import { beforeAfterCases } from "./beforeAfterData";
import BeforeAfterCard from "./BeforeAfterCard";
import CategoryTabs from "./CategoryTabs";

function BeforeAfter() {
  const [activeTab, setActiveTab] = useState("All Cases");

  const filteredCases =
    activeTab === "All Cases"
      ? beforeAfterCases
      : beforeAfterCases.filter(
          (item) => item.category === activeTab
        );

  return (
    <section
  id="before-after"
  className="bg-white py-24"
>
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[4px] text-rose-500 font-semibold">
            Transformation
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Real Results
          </h2>
        </motion.div>

        <CategoryTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {filteredCases.map((item, index) => (
            <BeforeAfterCard
              key={item.id}
              index={index}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BeforeAfter;