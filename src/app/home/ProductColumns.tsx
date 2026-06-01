import Link from "next/link";
import { products } from "@/data/products";

const columns = [
  {
    title: "Top Selling",
    description: "Most purchased products by our customers.",
    items: products.slice(0, 3),
  },
  {
    title: "Top Rated",
    description: "Highly rated products with trusted quality.",
    items: products.slice(3, 6),
  },
];

export default function ProductColumns() {
  return (
    <section className="bg-soft-gray py-20">
      <div className="container-main">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Customer Favourites
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl lg:text-5xl">
            Best Products for <span className="text-primary">Your Home</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Discover our most popular and highly rated home appliances, selected
            for everyday use, premium quality, and modern lifestyle.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid gap-8 lg:grid-cols-2">
          {columns.map((column) => (
            <div
              key={column.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-dark">
                    {column.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {column.description}
                  </p>
                </div>

                <Link
                  href="/products"
                  className="hidden text-sm font-semibold text-primary hover:text-dark sm:block"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-5">
                {column.items.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group flex items-center gap-5 rounded-xl border border-border bg-white p-4 transition-all duration-300 hover:border-primary/30 hover:bg-soft-gray"
                  >
                    {/* Product Image */}
                    <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f8f5ef] p-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-muted">{product.category}</p>

                      <h4 className="mt-1 line-clamp-2 font-bold text-dark transition-colors group-hover:text-primary">
                        {product.name}
                      </h4>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <p className="font-bold text-primary">
                          {product.price}
                        </p>

                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          Shop Now
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}