import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/indoor-farm.jpg";

export const Route = createFileRoute("/services/mushroom-farming")({
  head: () => ({
    meta: [
      { title: "Mushroom Farming — AiGROW" },
      { name: "description", content: "Specialized mushroom farming facilities with precision climate and humidity control." },
      { property: "og:title", content: "Mushroom Farming" },
      { property: "og:description", content: "Professional mushroom farming solutions." },
    ],
  }),
  component: MushroomFarming,
});

function MushroomFarming() {
  const features = [
    "Controlled temperature rooms",
    "Precision humidity control",
    "Automated CO₂ management",
    "Sterile environment protocols",
    "Multi-stage grow chambers",
    "Yield optimization systems",
  ];

  const specs = [
    { label: "Temperature Range", value: "8-16°C (adjustable)" },
    { label: "Humidity Control", value: "85-95% RH" },
    { label: "CO₂ Levels", value: "1000-2000 ppm" },
    { label: "Production Cycle", value: "4-6 weeks per crop" },
  ];

  return (
    <Section>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All Services
      </Link>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt="Mushroom Farming" className="h-full w-full object-cover" />
        </div>
        
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">Indoor Farming</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">Mushroom Farming</h1>
          <p className="mt-4 text-xl text-muted-foreground">Specialized mushroom farming facilities with precision climate and humidity control.</p>
          
          <p className="mt-6 leading-relaxed">
            Maximize yields with our turnkey mushroom farming solutions. Our specialized climate rooms maintain perfect conditions for premium mushroom cultivation, from oyster varieties to specialty fungi.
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
