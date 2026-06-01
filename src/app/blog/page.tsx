"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Eye,
  Sparkles,
} from "lucide-react";

const posts: BlogPost[] = [
  {
    id: 1,
    title: "How to Style a Cozy Scandinavian Living Room",
    description:
      "Create a warm, calm, and premium living room using soft textures, natural wood, greenery, and clean furniture layouts.",
    category: "Living Room",
    date: "June 12, 2026",
    readTime: "6 min read",
    views: "2.4k",
    image: "/images/blog/blog-1.png",
    href: "/blog/cozy-scandinavian-living-room",
  },
  {
    id: 2,
    title: "Bedroom Decor Ideas for a Calm Modern Home",
    description:
      "Use layered bedding, warm lighting, neutral tones, and soft accessories to make your bedroom feel peaceful and luxurious.",
    category: "Bedroom",
    date: "June 10, 2026",
    readTime: "4 min read",
    views: "1.8k",
    image: "/images/blog/blog-2.png",
    href: "/blog/bedroom-decor-ideas",
  },
  {
    id: 3,
    title: "Kitchen Decor and Organization Ideas",
    description:
      "Simple ways to style shelves, jars, cutting boards, plants, and appliances for a clean and beautiful kitchen.",
    category: "Kitchen Decor",
    date: "June 8, 2026",
    readTime: "5 min read",
    views: "1.5k",
    image: "/images/blog/blog-3.png",
    href: "/blog/kitchen-decor-organization",
  },
  {
    id: 4,
    title: "Small Space Decor Tips That Look Premium",
    description:
      "Make compact rooms feel bigger using mirrors, light colours, slim furniture, hidden storage, and smart styling.",
    category: "Small Space",
    date: "June 5, 2026",
    readTime: "5 min read",
    views: "2.1k",
    image: "/images/blog/blog-4.png",
    href: "/blog/small-space-decor-tips",
  },
  {
    id: 5,
    title: "Wall Decor Ideas for Blank Spaces",
    description:
      "Style empty walls with gallery frames, mirrors, floating shelves, artwork, and warm decorative lighting.",
    category: "Living Room",
    date: "June 3, 2026",
    readTime: "5 min read",
    views: "3.2k",
    image: "/images/blog/blog-5.png",
    href: "/blog/wall-decor-ideas",
  },
  {
    id: 6,
    title: "Indoor Plants for Fresh Home Decor",
    description:
      "Bring life into your home with low-maintenance indoor plants, woven baskets, ceramic pots, and natural textures.",
    category: "Living Room",
    date: "June 1, 2026",
    readTime: "4 min read",
    views: "1.1k",
    image: "/images/blog/blog-6.png",
    href: "/blog/indoor-plants-home-decor",
  },
  {
    id: 7,
    title: "Cozy Winter Home Decor Ideas",
    description:
      "Use candles, warm throws, cushions, wooden trays, and soft lighting to create a cozy seasonal home atmosphere.",
    category: "Bedroom",
    date: "May 28, 2026",
    readTime: "6 min read",
    views: "980",
    image: "/images/blog/blog-7.png",
    href: "/blog/cozy-winter-home-decor",
  },
  {
    id: 8,
    title: "Minimalist Home Decor Tips for Clean Living",
    description:
      "Reduce clutter and create a beautiful home with neutral colours, quality furniture, open space, and simple styling.",
    category: "Small Space",
    date: "May 24, 2026",
    readTime: "3 min read",
    views: "850",
    image: "/images/blog/blog-8.png",
    href: "/blog/minimalist-home-decor",
  },
];

const editorPicks = posts.filter((post) => [1, 3, 5].includes(post.id));
const latestStories = posts.slice(0, 6);

export default function BlogPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] pb-20 text-dark">
      <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="pointer-events-none absolute left-[-160px] top-[-160px] h-[380px] w-[380px] rounded-full bg-white blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-180px] right-[-160px] h-[460px] w-[460px] rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-sm backdrop-blur">
              <Sparkles size={14} />
              Home Decor Journal
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-dark sm:text-5xl lg:text-6xl">
              Decor Ideas, Styling Tips & Home Inspiration
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-lg">
              Explore beautiful home decor ideas for living rooms, bedrooms,
              kitchens, small spaces, plants, walls, and cozy interiors.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            label="Featured Reads"
            title="Editor’s Picks"
            description="Selected home styling articles with a clean 3-column layout."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {editorPicks.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            label="Recent Blog"
            title="Latest Stories"
            description="Fresh home decor guides displayed 3 images per row."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestStories.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionTitle({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary sm:text-sm">
        {label}
      </p>

      <h2 className="font-heading text-3xl font-bold text-dark sm:text-4xl">
        {title}
      </h2>

      <p className="mt-3 hidden max-w-2xl text-sm leading-7 text-muted sm:block sm:text-base">
        {description}
      </p>
    </div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={post.href}
      className="group block h-full overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative h-64 overflow-hidden bg-[#eee7dc]">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-4 inline-flex rounded-full bg-[#f8f5ef] px-3 py-1.5 text-xs font-bold text-primary">
          {post.category}
        </div>

        <h3 className="line-clamp-2 font-heading text-2xl font-bold leading-tight text-dark transition-colors group-hover:text-primary">
          {post.title}
        </h3>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
          {post.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} />
            {post.date}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} />
            {post.readTime}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Eye size={14} />
            {post.views}
          </span>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-all duration-300 group-hover:gap-3 group-hover:text-dark sm:text-sm">
          Read Article
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}

type BlogPost = {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  views: string;
  image: string;
  href: string;
};