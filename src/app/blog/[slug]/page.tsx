"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Eye,
  Sparkles,
  Tag,
} from "lucide-react";

const posts: BlogPost[] = [
  {
    id: 1,
    slug: "cozy-scandinavian-living-room",
    title: "How to Style a Cozy Scandinavian Living Room",
    description:
      "Create a warm, calm, and premium living room using soft textures, natural wood, greenery, and clean furniture layouts.",
    category: "Living Room",
    tags: ["Scandinavian", "Cozy Home", "Natural Wood", "Neutral Decor"],
    date: "June 12, 2026",
    readTime: "6 min read",
    views: "2.4k",
    image: "/images/blog/blog-1.png",
    intro:
      "A Scandinavian living room is built around simplicity, comfort, natural materials, and a calm colour palette. The goal is not to fill the room with many items, but to create a balanced space that feels warm, bright, and easy to live in.",
    sections: [
      {
        heading: "Start with a soft neutral base",
        body:
          "Use warm white, cream, beige, taupe, or soft grey as your base colours. These shades make the room feel larger, cleaner, and more peaceful. Keep the wall colour simple, then bring personality through textures, cushions, rugs, plants, and artwork.",
      },
      {
        heading: "Use natural wood and organic textures",
        body:
          "Scandinavian interiors often use light wood, woven baskets, linen, wool, cotton, and ceramic pieces. A wooden coffee table, rattan chair, or textured rug can instantly make the room feel warmer without making it look busy.",
      },
      {
        heading: "Layer cushions, throws, and rugs",
        body:
          "A cozy room needs layers. Add soft cushions, a chunky throw blanket, and a neutral rug to create comfort. Choose two or three tones that work together instead of mixing too many bright colours.",
      },
      {
        heading: "Add greenery for freshness",
        body:
          "Indoor plants bring life into a neutral space. Use simple ceramic pots, woven baskets, or glass vases. A tall plant near the sofa or a small branch arrangement on the coffee table can make the room feel fresh and premium.",
      },
      {
        heading: "Keep the layout open and practical",
        body:
          "Avoid overcrowding the room. Leave breathing space around furniture and choose pieces that suit the size of your room. A clean layout makes the whole space feel more luxurious and easier to maintain.",
      },
    ],
  },
  {
    id: 2,
    slug: "bedroom-decor-ideas",
    title: "Bedroom Decor Ideas for a Calm Modern Home",
    description:
      "Use layered bedding, warm lighting, neutral tones, and soft accessories to make your bedroom feel peaceful and luxurious.",
    category: "Bedroom",
    tags: ["Bedroom", "Soft Bedding", "Warm Lighting", "Calm Interior"],
    date: "June 10, 2026",
    readTime: "4 min read",
    views: "1.8k",
    image: "/images/blog/blog-2.png",
    intro:
      "A calm bedroom should feel soft, quiet, and easy to relax in. The best bedroom decor starts with comfortable bedding, gentle lighting, and a simple colour palette.",
    sections: [
      {
        heading: "Choose calming colours",
        body:
          "Soft beige, cream, stone, grey, and muted green tones work well in modern bedrooms. These colours help create a peaceful background for rest.",
      },
      {
        heading: "Layer your bedding",
        body:
          "Use a fitted sheet, duvet, pillows, cushions, and a throw blanket to create a premium hotel-like look. Keep the colours simple and use texture instead of heavy patterns.",
      },
      {
        heading: "Use warm bedside lighting",
        body:
          "Bedside lamps, wall lights, or warm LED bulbs can make the bedroom feel more relaxing. Avoid harsh white lighting if you want a cozy feel.",
      },
    ],
  },
  {
    id: 3,
    slug: "kitchen-decor-organization",
    title: "Kitchen Decor and Organization Ideas",
    description:
      "Simple ways to style shelves, jars, cutting boards, plants, and appliances for a clean and beautiful kitchen.",
    category: "Kitchen Decor",
    tags: ["Kitchen", "Organisation", "Open Shelves", "Clean Styling"],
    date: "June 8, 2026",
    readTime: "5 min read",
    views: "1.5k",
    image: "/images/blog/blog-3.png",
    intro:
      "A stylish kitchen should look clean, organised, and practical. Small changes like matching jars, wooden boards, and simple shelf styling can make a big difference.",
    sections: [
      {
        heading: "Clear the visual clutter",
        body:
          "Keep only daily-use items on the counter. Store extra appliances and packaging away to make the kitchen look cleaner.",
      },
      {
        heading: "Use matching storage jars",
        body:
          "Glass jars, ceramic containers, and woven baskets help organise dry goods while adding a premium look.",
      },
      {
        heading: "Style with practical decor",
        body:
          "Cutting boards, small plants, trays, and coffee accessories can be both useful and decorative.",
      },
    ],
  },
  {
    id: 4,
    slug: "small-space-decor-tips",
    title: "Small Space Decor Tips That Look Premium",
    description:
      "Make compact rooms feel bigger using mirrors, light colours, slim furniture, hidden storage, and smart styling.",
    category: "Small Space",
    tags: ["Small Space", "Mirrors", "Storage", "Light Colours"],
    date: "June 5, 2026",
    readTime: "5 min read",
    views: "2.1k",
    image: "/images/blog/blog-4.png",
    intro:
      "Small spaces can still feel premium when the layout is clean, the colours are light, and every piece has a purpose.",
    sections: [
      {
        heading: "Use mirrors to open the space",
        body:
          "A large mirror can reflect light and make a compact room feel bigger. Place it opposite a window or near a light source.",
      },
      {
        heading: "Choose slim furniture",
        body:
          "Avoid bulky furniture. Use slim legs, floating shelves, and pieces with hidden storage.",
      },
      {
        heading: "Keep the colour palette light",
        body:
          "Light colours make small rooms feel brighter and more open. Use darker tones only as accents.",
      },
    ],
  },
  {
    id: 5,
    slug: "wall-decor-ideas",
    title: "Wall Decor Ideas for Blank Spaces",
    description:
      "Style empty walls with gallery frames, mirrors, floating shelves, artwork, and warm decorative lighting.",
    category: "Living Room",
    tags: ["Wall Decor", "Gallery Wall", "Mirrors", "Floating Shelves"],
    date: "June 3, 2026",
    readTime: "5 min read",
    views: "3.2k",
    image: "/images/blog/blog-5.png",
    intro:
      "Blank walls are a chance to add personality. Use frames, mirrors, shelves, or artwork to create a finished interior look.",
    sections: [
      {
        heading: "Create a balanced gallery wall",
        body:
          "Use frames in similar colours or sizes for a clean look. Keep spacing even and avoid overcrowding the wall.",
      },
      {
        heading: "Add floating shelves",
        body:
          "Floating shelves are useful for books, vases, candles, and small decor pieces.",
      },
      {
        heading: "Use mirrors as decor",
        body:
          "Mirrors work especially well in small or dark rooms because they reflect light and make the space feel larger.",
      },
    ],
  },
  {
    id: 6,
    slug: "indoor-plants-home-decor",
    title: "Indoor Plants for Fresh Home Decor",
    description:
      "Bring life into your home with low-maintenance indoor plants, woven baskets, ceramic pots, and natural textures.",
    category: "Living Room",
    tags: ["Indoor Plants", "Ceramic Pots", "Greenery", "Natural Texture"],
    date: "June 1, 2026",
    readTime: "4 min read",
    views: "1.1k",
    image: "/images/blog/blog-6.png",
    intro:
      "Indoor plants add freshness, colour, and natural texture to your home. They are one of the easiest ways to make a room feel alive.",
    sections: [
      {
        heading: "Choose easy-care plants",
        body:
          "Snake plants, pothos, peace lilies, and rubber plants are good choices for beginners.",
      },
      {
        heading: "Use stylish pots",
        body:
          "Ceramic pots, woven baskets, and stone planters can make simple plants look more premium.",
      },
      {
        heading: "Place plants with purpose",
        body:
          "Use tall plants in corners, small plants on shelves, and fresh branches on tables.",
      },
    ],
  },
  {
    id: 7,
    slug: "cozy-winter-home-decor",
    title: "Cozy Winter Home Decor Ideas",
    description:
      "Use candles, warm throws, cushions, wooden trays, and soft lighting to create a cozy seasonal home atmosphere.",
    category: "Bedroom",
    tags: ["Winter Decor", "Candles", "Throws", "Cozy Styling"],
    date: "May 28, 2026",
    readTime: "6 min read",
    views: "980",
    image: "/images/blog/blog-7.png",
    intro:
      "Winter decor is about warmth and comfort. Small styling changes can make your home feel soft, cozy, and welcoming.",
    sections: [
      {
        heading: "Use warm lighting",
        body:
          "Lamps, candles, and warm bulbs help create a cozy winter atmosphere.",
      },
      {
        heading: "Add soft textiles",
        body:
          "Use blankets, cushions, rugs, and heavier curtains to create warmth and texture.",
      },
      {
        heading: "Style with natural materials",
        body:
          "Wooden trays, ceramic vases, dried stems, and neutral candles work well for winter styling.",
      },
    ],
  },
  {
    id: 8,
    slug: "minimalist-home-decor",
    title: "Minimalist Home Decor Tips for Clean Living",
    description:
      "Reduce clutter and create a beautiful home with neutral colours, quality furniture, open space, and simple styling.",
    category: "Small Space",
    tags: ["Minimalist", "Clean Living", "Declutter", "Neutral Home"],
    date: "May 24, 2026",
    readTime: "3 min read",
    views: "850",
    image: "/images/blog/blog-8.png",
    intro:
      "Minimalist home decor is not about making a room empty. It is about keeping only what is useful, beautiful, and meaningful.",
    sections: [
      {
        heading: "Remove unnecessary items",
        body:
          "Start by clearing surfaces and removing decor that does not add value to the room.",
      },
      {
        heading: "Choose quality over quantity",
        body:
          "A few well-chosen pieces can make a room feel more premium than many cheap accessories.",
      },
      {
        heading: "Use negative space",
        body:
          "Leave open space around furniture and decor. This helps each piece stand out more clearly.",
      },
    ],
  },
];

export default function BlogSinglePage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const post = posts.find((item) => item.slug === slug) || posts[0];

  const relatedPosts = useMemo(() => {
    return posts
      .filter((item) => item.id !== post.id && item.category === post.category)
      .slice(0, 3);
  }, [post]);

  const fallbackRelated = useMemo(() => {
    return posts.filter((item) => item.id !== post.id).slice(0, 3);
  }, [post]);

  const finalRelated = relatedPosts.length > 0 ? relatedPosts : fallbackRelated;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] pb-20 text-dark">
      <section className="relative px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="pointer-events-none absolute left-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full bg-white blur-3xl" />
        <div className="pointer-events-none absolute right-[-180px] top-20 h-[460px] w-[460px] rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary transition-all duration-300 hover:gap-3 hover:text-dark"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="overflow-hidden rounded-[2.5rem] bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className="h-[320px] overflow-hidden bg-[#eee7dc] sm:h-[420px] lg:h-[520px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-8 lg:p-10">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#f8f5ef] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  <Sparkles size={14} />
                  Home Decor Guide
                </div>

                <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-dark sm:text-5xl lg:text-6xl">
                  {post.title}
                </h1>

                <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                  {post.description}
                </p>

                <BlogMeta post={post} />

                <TagList tags={post.tags} />

                <div className="my-8 h-px bg-border" />

                <p className="text-lg leading-9 text-muted">{post.intro}</p>

                <div className="mt-10 space-y-10">
                  {post.sections.map((section, index) => (
                    <section key={section.heading}>
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark text-sm font-bold text-white">
                          {index + 1}
                        </div>

                        <h2 className="font-heading text-2xl font-bold text-dark sm:text-3xl">
                          {section.heading}
                        </h2>
                      </div>

                      <p className="text-base leading-8 text-muted">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>

                <div className="mt-12 rounded-[2rem] bg-[#f8f5ef] p-6 sm:p-8">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    Final Styling Tip
                  </p>

                  <h3 className="font-heading text-2xl font-bold text-dark">
                    Keep it simple, useful, and beautiful.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    The best home decor does not need to be complicated. Choose
                    pieces that match your lifestyle, keep your layout clean,
                    and use texture to create warmth.
                  </p>
                </div>
              </div>
            </motion.article>

            <aside className="space-y-6 lg:sticky lg:top-32 lg:h-fit">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-[2rem] bg-dark p-6 text-white shadow-xl"
              >
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Article Details
                </p>

                <h3 className="font-heading text-2xl font-bold">
                  Quick Summary
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  {post.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <InfoBox label="Read" value={post.readTime} />
                  <InfoBox label="Views" value={post.views} />
                </div>
              </motion.div>

              <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
                <div className="mb-5 flex items-center gap-2">
                  <Tag size={17} className="text-primary" />
                  <h3 className="font-heading text-2xl font-bold text-dark">
                    Tags
                  </h3>
                </div>

                <TagList tags={post.tags} compact />
              </div>

              <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
                <div className="mb-5 flex items-center gap-2">
                  <ArrowRight size={17} className="text-primary" />
                  <h3 className="font-heading text-2xl font-bold text-dark">
                    Related Posts
                  </h3>
                </div>

                <div className="space-y-4">
                  {finalRelated.map((item) => (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="group grid grid-cols-[90px_1fr] gap-4 rounded-2xl border border-border p-3 transition-all duration-300 hover:border-primary/40 hover:bg-[#f8f5ef]"
                    >
                      <div className="h-24 overflow-hidden rounded-xl bg-[#eee7dc]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      <div>
                        <h4 className="line-clamp-2 text-sm font-bold leading-5 text-dark group-hover:text-primary">
                          {item.title}
                        </h4>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#f8f5ef] px-2 py-1 text-[10px] font-bold text-primary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <p className="mt-2 text-xs text-muted">
                          {item.readTime}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

function BlogMeta({ post }: { post: BlogPost }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-semibold text-muted">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={16} />
        {post.date}
      </span>

      <span className="inline-flex items-center gap-1.5">
        <Clock size={16} />
        {post.readTime}
      </span>

      <span className="inline-flex items-center gap-1.5">
        <Eye size={16} />
        {post.views}
      </span>
    </div>
  );
}

function TagList({
  tags,
  compact = false,
}: {
  tags: string[];
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "" : "mt-6"}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className={`inline-flex items-center gap-1.5 rounded-full bg-[#f8f5ef] font-bold text-primary ring-1 ring-black/5 ${
            compact ? "px-3 py-2 text-xs" : "px-4 py-2 text-sm"
          }`}
        >
          <Tag size={compact ? 12 : 14} />
          {tag}
        </span>
      ))}
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3 text-center">
      <p className="text-sm font-bold text-primary">{value}</p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
        {label}
      </p>
    </div>
  );
}

type BlogPost = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  views: string;
  image: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
};