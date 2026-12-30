import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CalendarDays } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "./blogData";

function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <>
      <section id="blog" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-semibold uppercase tracking-[5px] text-rose-500">
                Knowledge Base
              </p>

              <h2 className="mt-4 text-5xl font-bold text-slate-900">
                Oral Health Insights
              </h2>
            </motion.div>

            <motion.button
              type="button"
              onClick={() => setSelectedPost(blogPosts[0])}
              whileHover={{ x: 5 }}
              className="cursor-pointer border-b-2 border-teal-700 pb-2 font-semibold text-teal-700"
            >
              Read Featured Article
            </motion.button>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <BlogCard
                key={post.id}
                post={post}
                index={index}
                onSelect={setSelectedPost}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedPost(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow transition hover:bg-white"
              >
                <X size={20} />
              </button>

              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="aspect-[16/9] w-full object-cover"
              />

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[3px]">
                  <span className="text-rose-500">{selectedPost.category}</span>
                  <span className="text-slate-400">{selectedPost.readTime}</span>
                </div>

                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {selectedPost.title}
                </h3>

                <p className="mt-4 text-lg font-medium text-slate-700">
                  {selectedPost.description}
                </p>

                <div className="mt-6 space-y-4 leading-8 text-slate-600">
                  {selectedPost.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-100 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPost(null);
                      document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
                  >
                    <CalendarDays size={18} />
                    Book a Consultation
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="cursor-pointer rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Blog;