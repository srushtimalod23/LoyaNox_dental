import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function BlogCard({ post, index, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
      }}
      onClick={() => onSelect?.(post)}
      className="group cursor-pointer"
    >
      <div className="overflow-hidden rounded-3xl">

        <img
          src={post.image}
          alt={post.title}
          className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      <p className="mt-6 text-sm font-bold uppercase tracking-[3px] text-rose-500">
        {post.category}
      </p>

      <h3 className="mt-3 text-2xl font-bold text-slate-900 transition group-hover:text-teal-700">
        {post.title}
      </h3>

      <p className="mt-4 leading-7 text-slate-500">
        {post.description}
      </p>

      <div className="mt-6 flex items-center gap-2 font-semibold text-teal-700">
        Read More

        <ArrowRight
          size={18}
          className="transition group-hover:translate-x-1"
        />
      </div>
    </motion.article>
  );
}

export default BlogCard;