import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/hero-greenhouse.jpg";

export const Route = createFileRoute("/services/individual-greenhouse")({
  head: () => ({
    meta: [
      { title: "Individual Greenhouses — AiGROW" },
      { name: "description", content: "Rooftop and hobby greenhouses tailored to homes, schools and small businesses." },
      { property: "og:title", content: "Individual Greenhouses" },
      { property: "og:description", content: "Personal and hobby greenhouse solutions." },
    ],
  }),
  component: IndividualGreenhouse,
});

function IndividualGreenhouse() {
  const features = [
    "Rooftop designs",
    "Hobby greenhouse kits",
    "Space-efficient layouts",
    "Beginner-friendly setup",
    "Smart climate monitoring",
    "Modular expansion options",
  ];

  const specs = [
    { label: "Size Range", value: "20 - 500 sq ft" },
    { label: "Setup Time", value: "1-2 days" },
    { label: "Monitoring", value: "Mobile app control" },
    { label: "Support", value: "24/7 technical help" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Individual Greenhouse" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Greenhouse Solutions</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Individual Greenhouses</h1>
          <p className="mt-4 text-xl text-muted-foreground">Rooftop and hobby greenhouses tailored to homes, schools and small businesses.</p>
          
          <p className="mt-6 leading-relaxed">
            Perfect for homeowners, educators, and small-scale growers. Our individual greenhouse solutions bring smart farming to your backyard with elegant, functional designs that integrate seamlessly into any space.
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
