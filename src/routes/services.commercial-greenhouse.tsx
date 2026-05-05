import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/hero-greenhouse.jpg";

export const Route = createFileRoute("/services/commercial-greenhouse")({
  head: () => ({
    meta: [
      { title: "Commercial Greenhouses — AiGROW" },
      { name: "description", content: "Fully enclosed, naturally ventilated and sawtooth designs engineered for high-yield commercial production." },
      { property: "og:title", content: "Commercial Greenhouses" },
      { property: "og:description", content: "Commercial greenhouse solutions for high-yield production." },
    ],
  }),
  component: CommercialGreenhouse,
});

function CommercialGreenhouse() {
  const features = [
    "Fully enclosed designs",
    "Natural ventilation systems",
    "Sawtooth roof designs for light optimization",
    "High-yield production capacity",
    "Climate control integration",
    "Automated irrigation systems",
  ];

  const specs = [
    { label: "Climate Control", value: "AI-optimized systems" },
    { label: "Irrigation", value: "Precision drip systems" },
    { label: "Monitoring", value: "Real-time 24/7 insights" },
    { label: "Automation", value: "Full remote control" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Commercial Greenhouse" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Greenhouse Solutions</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Commercial Greenhouses</h1>
          <p className="mt-4 text-xl text-muted-foreground">Fully enclosed, naturally ventilated and sawtooth designs engineered for high-yield production.</p>
          
          <p className="mt-6 leading-relaxed">
            Our commercial greenhouse solutions combine proven structural engineering with cutting-edge climate control technology. Designed for professional growers who demand maximum yield and efficiency.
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
