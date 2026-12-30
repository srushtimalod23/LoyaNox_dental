import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";

function BeforeAfterCard({
  before,
  after,
  title,
  subtitle,
  index,
}) {
  const [position, setPosition] = useState(50);

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
      }}
      className="space-y-6"
    >
      {/* Interactive Before / After Comparison Slider */}
      <div className="group relative aspect-video select-none overflow-hidden rounded-3xl shadow-xl">
        {/* After Image (Full Background) */}
        <img
          src={after}
          alt={`${title} after`}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={before}
            alt={`${title} before`}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-teal-700 px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-rose-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">
          After
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white/90 shadow"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl">
            <ArrowLeftRight className="text-teal-700" size={22} />
          </div>
        </div>

        {/* Accessible Drag Slider */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${title}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Content */}
      <div className="flex items-center justify-between px-2">
        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <span className="font-semibold text-rose-500">
          {subtitle}
        </span>
      </div>
    </motion.div>
  );
}

export default BeforeAfterCard;