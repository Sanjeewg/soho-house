export const categories = [
    {
      name: "Air Fryers",
      count: 8,
      image: "/images/categories/air-fryer.png",
      slug: "air-fryers",
    },
    {
      name: "Blenders",
      count: 6,
      image: "/images/categories/blender.png",
      slug: "blenders",
    },
    {
      name: "Rice Cookers",
      count: 5,
      image: "/images/categories/rice-cooker.png",
        slug: "air-fryers",
    },
    {
      name: "Coffee Machines",
      count: 4,
      image: "/images/categories/coffee-machine.png",
        slug: "coffee-machines",
    },
    {
      name: "Ovans",
      count: 12,
      image: "/images/categories/ovan.png",
        slug: "air-fryers",
      
    },
    {
      name: "Iron",
      count: 12,
      image: "/images/categories/iron.png",
        slug: "air-fryers",
      
    },
    
    {
      name: "Fans",
      count: 12,
      image: "/images/categories/fan.png",
        slug: "air-fryers",
      
    },
    {
      name: "Heaters",
      count: 12,
      image: "/images/categories/heater.png",
        slug: "air-fryers",
      
    },
  ];
  
export type ProductTab = "new" | "featured" | "top-seller";

export type Product = {
  id: number;
  category: string;
  name: string;
  image: string;
  oldPrice?: string;
  price: string;
  reviews: number;
  badge?: string;
  tags: ProductTab[];
};

export const products: Product[] = [
  {
    id: 1,
    category: "Air Fryer",
    name: "Digital Air Fryer 6L",
    image: "/images/products/air-fryer.png",
    oldPrice: "$199.00",
    price: "$149.00",
    reviews: 3,
    tags: ["featured", "top-seller"],
  },
  {
    id: 2,
    category: "Blender",
    name: "High Speed Kitchen Blender",
    image: "/images/products/blender.png",
    oldPrice: "$129.00",
    price: "$99.50",
    reviews: 2,
    tags: ["featured", "new"],
  },
  {
    id: 3,
    category: "Rice Cooker",
    name: "Smart Rice Cooker 5L",
    image: "/images/products/rice-cooker.png",
    oldPrice: "$159.00",
    price: "$120.00",
    reviews: 4,
    badge: "Out-Of-Stock",
    tags: ["top-seller"],
  },
  {
    id: 4,
    category: "Coffee Machine",
    name: "Automatic Coffee Maker",
    image: "/images/products/coffee-machine.png",
    oldPrice: "$320.00",
    price: "$288.00",
    reviews: 2,
    tags: ["featured", "top-seller"],
  },
  {
    id: 5,
    category: "Cookware",
    name: "Non-Stick Cookware Set",
    image: "/images/products/cookware.png",
    oldPrice: "$119.00",
    price: "$89.00",
    reviews: 5,
    tags: ["new", "top-seller"],
  },
  {
    id: 6,
    category: "Kettle",
    name: "Electric Glass Kettle",
    image: "/images/products/kettle.png",
    oldPrice: "$79.00",
    price: "$59.00",
    reviews: 1,
    tags: ["new"],
  },
  {
    id: 7,
    category: "Toaster",
    name: "Stainless Steel Toaster",
    image: "/images/products/toaster.png",
    oldPrice: "$89.00",
    price: "$70.00",
    reviews: 2,
    tags: ["new"],
  },
  {
    id: 8,
    category: "Mixer",
    name: "Kitchen Stand Mixer",
    image: "/images/products/mixer.png",
    oldPrice: "$249.00",
    price: "$199.00",
    reviews: 4,
    tags: ["featured", "new", "top-seller"],
  },
];

export function getProductsByTab(tab: ProductTab) {
  return products
    .filter((product) => product.tags.includes(tab))
    .sort((a, b) => {
      if (tab === "top-seller") return b.reviews - a.reviews;
      return a.id - b.id;
    });
}
  
  export const blogs = [
    {
      title: "Best kitchen appliances for modern homes",
      date: "18 February, 2026",
      image: "/images/blog/blog-1.jpg",
    },
    {
      title: "How to choose the right air fryer",
      date: "20 January, 2026",
      image: "/images/blog/blog-2.jpg",
    },
    {
      title: "Smart cooking tips for busy families",
      date: "18 February, 2026",
      image: "/images/blog/blog-3.jpg",
    },
  ];