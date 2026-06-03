import { Truck, ShieldCheck, Clock, Recycle, Headphones } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Free UK Delivery", sub: "On orders over £250" },
  { icon: ShieldCheck, title: "15-Year Warranty", sub: "On every system" },
  { icon: Clock, title: "Same-Day Dispatch", sub: "Order before 1pm" },
  { icon: Recycle, title: "30-Day Returns", sub: "Unopened materials" },
  { icon: Headphones, title: "Expert Support", sub: "7 days a week" },
];

export function TrustBar() {
  return (
    <div className="hairline border-b border-line bg-surface">
      <div className="container-tf grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:grid-cols-3 lg:grid-cols-5">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <item.icon width={22} height={22} className="shrink-0 text-accent" />
            <div className="leading-tight">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-faint">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
