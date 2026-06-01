import { Tag } from "lucide-react";
import { blogs } from "@/data/products";
import Button from "../../components/common/Button";

export default function BlogSection() {
  return (
    <section className="bg-white pb-20">
      <div className="container-main">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-heading text-3xl font-bold text-dark">
            Latest news &amp; <span className="text-primary">articles</span>
          </h2>
          <Button href="/blog" variant="primary">
            View All Blog
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {blogs.map((blog) => (
            <article key={blog.title}>
              <div className="relative h-56 overflow-hidden rounded-md">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-0 top-0 bg-dark px-6 py-2 text-sm font-bold text-white">
                  {blog.date}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-dark">{blog.title}</h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-muted">
                <Tag size={15} className="text-primary" />
                <span>Kitchen, News</span>
              </div>

              <p className="mt-5 text-muted">
                Discover useful tips, appliance buying guides, and smart kitchen ideas.
              </p>

              <Button href="/blog" variant="outline" className="mt-6">
                Read More
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}