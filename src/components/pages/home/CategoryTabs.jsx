import { motion } from "framer-motion";

const tabs = [
  "All Cases",
  "Veneers",
  "Braces",
  "Whitening",
];

function CategoryTabs({ activeTab, setActiveTab }) {
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-6">
      {tabs.map((tab) => (
        <motion.button
          key={tab}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab(tab)}
          className={`relative pb-2 text-lg font-semibold transition-all duration-300 ${
            activeTab === tab
              ? "text-teal-700"
              : "text-slate-500 hover:text-teal-700"
          }`}
        >
          {tab}

          {activeTab === tab && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-teal-700"
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}

export default CategoryTabs;