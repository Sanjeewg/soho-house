import { Headphones, Percent, RefreshCw, Truck } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    text: "Orders from all items",
  },
  {
    icon: RefreshCw,
    title: "Return & Refund",
    text: "Money back guarantee",
  },
  {
    icon: Percent,
    title: "Member Discount",
    text: "On every order over $140",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    text: "Contact us 24 hours a day",
  },
];

export default function ServiceFeatures() {
  return (
    <section className="bg-white pb-20">
      <div className="container-main">
        <div className="grid overflow-hidden rounded-md bg-soft-gray md:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-5 border-b border-white p-8 md:border-b-0 md:border-r"
              >
                <Icon size={34} className="text-sale" />
                <div>
                  <h3 className="font-bold text-dark">{item.title}</h3>
                  <p className="text-sm text-muted">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}