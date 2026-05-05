import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Section, SectionHeader } from "@/components/site/Section";
import { products } from "@/data/site";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-greenhouse.jpg";
import indoorImg from "@/assets/indoor-farm.jpg";
import iotImg from "@/assets/iot-sensor.jpg";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Smart Farming Hardware & Sensors | AiGROW" },
      { name: "description", content: "Climate controllers, irrigation, automation suites and IoT sensors built for controlled environment agriculture." },
      { property: "og:title", content: "AiGROW Products" },
      { property: "og:description", content: "Smart farming hardware, IoT sensors and automation." },
    ],
  }),
  component: ProductsPage,
});

const categories = ["All", "Environmental Monitoring & Control Equipment", "Resource Monitoring Systems", "Irrigation Optimisation solution"] as const;

const imgs = [iotImg, heroImg, indoorImg];

function ProductsPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const list = cat === "All" ? products : products.filter((p) => p.category === cat);
  return (
    <Section>
      <SectionHeader eyebrow="Our products" title="Smart farming hardware & software" />
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((c) => (
          <Button key={c} size="sm" variant={cat === c ? "default" : "outline"} onClick={() => setCat(c)} className={cat === c ? "bg-gradient-emerald" : ""}>
            {c}
          </Button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="group rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-elegant transition-all">
            <div className="aspect-[4/3] overflow-hidden bg-secondary">
              <img src={imgs[i % imgs.length]} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-wider text-primary font-semibold">{p.category}</p>
              <h3 className="mt-2 font-semibold text-lg text-forest">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
