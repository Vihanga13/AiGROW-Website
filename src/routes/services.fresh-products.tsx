import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/fresh-produce.jpg";

export const Route = createFileRoute("/services/fresh-products")({
  head: () => ({
    meta: [
      { title: "Fresh Products — AiGROW" },
      { name: "description", content: "Pesticide-free leafy greens, vine crops and herbs from our partner farms." },
      { property: "og:title", content: "Fresh Products" },
      { property: "og:description", content: "Farm-fresh produce delivered to your door." },
    ],
  }),
  component: FreshProducts,
});

function FreshProducts() {
  const features = [
    "Pesticide-free guarantee",
    "Locally grown produce",
    "Daily harvest freshness",
    "Sustainable farming practices",
    "Full traceability",
    "Weekly delivery available",
  ];

  const specs = [
    { label: "Produce Range", value: "50+ varieties" },
    { label: "Freshness", value: "Harvested same day" },
    { label: "Certification", value: "Organic certified" },
    { label: "Delivery", value: "Weekly or on-demand" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Fresh Produce" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Premium Quality</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Fresh Products</h1>
          <p className="mt-4 text-xl text-muted-foreground">Pesticide-free leafy greens, vine crops and herbs from our partner farms.</p>
          
          <p className="mt-6 leading-relaxed">
            Experience the difference fresh, locally-grown produce makes. Our partner farms use advanced cultivation techniques to deliver the highest quality vegetables, herbs, and greens, harvested at peak ripeness and delivered straight to you.
          </p>

          <h2 className="mt-10 text-xl font-semibold text-forest">Key Features</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-xl font-semibold text-forest">Specifications</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
            {specs.map(({ label, value }) => (
              <div key={label}>
                <dt className="font-semibold text-forest">{label}</dt>
                <dd className="text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>

          <Button asChild className="mt-10 bg-gradient-emerald hover:opacity-90 w-full sm:w-auto">
            <Link to="/contact">Order Now</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
