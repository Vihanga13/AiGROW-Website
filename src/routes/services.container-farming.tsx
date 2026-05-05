import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/indoor-farm.jpg";

export const Route = createFileRoute("/services/container-farming")({
  head: () => ({
    meta: [
      { title: "Container Farming — AiGROW" },
      { name: "description", content: "Turnkey container farms for year-round, climate-controlled growing anywhere." },
      { property: "og:title", content: "Container Farming" },
      { property: "og:description", content: "Portable, self-contained farming solutions." },
    ],
  }),
  component: ContainerFarming,
});

function ContainerFarming() {
  const features = [
    "Portable shipping container design",
    "Full climate control",
    "LED grow lights included",
    "Hydroponic systems ready",
    "Year-round production",
    "Minimal water usage",
  ];

  const specs = [
    { label: "Container Size", value: "20ft/40ft standard" },
    { label: "Growing Space", value: "500-1000 sq ft" },
    { label: "Yield Capacity", value: "2-5 tons/cycle" },
    { label: "Setup Time", value: "2-4 weeks" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Container Farming" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Indoor Farming</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Container Farming</h1>
          <p className="mt-4 text-xl text-muted-foreground">Turnkey container farms for year-round, climate-controlled growing anywhere.</p>
          
          <p className="mt-6 leading-relaxed">
            Deploy cutting-edge farms anywhere with our complete container farming solutions. Designed for remote locations, urban areas, and rapid deployment. Everything you need for consistent, high-quality yields.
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
