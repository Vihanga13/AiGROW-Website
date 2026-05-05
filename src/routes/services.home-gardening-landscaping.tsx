import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/hero-greenhouse.jpg";

export const Route = createFileRoute("/services/home-gardening-landscaping")({
  head: () => ({
    meta: [
      { title: "Home Gardening & Landscaping — AiGROW" },
      { name: "description", content: "Smart edible landscapes, raised beds and beautiful productive gardens for your home." },
      { property: "og:title", content: "Home Gardening & Landscaping" },
      { property: "og:description", content: "Smart home gardening solutions." },
    ],
  }),
  component: HomeGardeningLandscaping,
});

function HomeGardeningLandscaping() {
  const features = [
    "Smart sensor integration",
    "Automated watering systems",
    "Raised bed designs",
    "Beautiful aesthetics",
    "Companion planting guides",
    "Mobile app monitoring",
  ];

  const specs = [
    { label: "Garden Size", value: "100 - 500 sq ft" },
    { label: "Plant Types", value: "Vegetables, herbs, fruits" },
    { label: "Water Savings", value: "Up to 70%" },
    { label: "Maintenance", value: "15-20 min/week" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Home Gardening" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Smart Gardening</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Home Gardening & Landscaping</h1>
          <p className="mt-4 text-xl text-muted-foreground">Smart edible landscapes, raised beds and beautiful productive gardens.</p>
          
          <p className="mt-6 leading-relaxed">
            Transform your outdoor space into a thriving productive garden. Our smart home gardening solutions combine beautiful landscape design with practical farming technology, perfect for families wanting fresh produce at home.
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
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
