import { useState, useMemo } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const baseRates: Record<string, number> = {
  "naturally-ventilated": 90,
  "fully-enclosed": 180,
  sawtooth: 130,
  rooftop: 220,
  container: 1200,
  hobby: 70,
};

const automationMult: Record<string, number> = { basic: 1, advanced: 1.25, ai: 1.55 };

export function PriceCalculator() {
  const [type, setType] = useState("naturally-ventilated");
  const [area, setArea] = useState(500);
  const [auto, setAuto] = useState("advanced");

  const estimate = useMemo(() => {
    const base = (baseRates[type] ?? 100) * area * (automationMult[auto] ?? 1);
    return { low: Math.round(base * 0.9), high: Math.round(base * 1.15) };
  }, [type, area, auto]);

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-center bg-card rounded-3xl shadow-card p-6 md:p-10 border border-border">
      <div>
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
          <Calculator className="h-4 w-4" /> Instant Estimate
        </span>
        <h3 className="text-3xl md:text-4xl font-bold mt-3 text-forest text-balance">
          Plan your project with our smart price calculator
        </h3>
        <p className="text-muted-foreground mt-3">
          Get a transparent ballpark estimate in seconds. Final quote is tailored after a free consultation.
        </p>

        <div className="mt-6 grid gap-4">
          <div>
            <Label>Facility Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="naturally-ventilated">Naturally Ventilated Greenhouse</SelectItem>
                <SelectItem value="fully-enclosed">Fully Enclosed Greenhouse</SelectItem>
                <SelectItem value="sawtooth">Sawtooth Greenhouse</SelectItem>
                <SelectItem value="rooftop">Rooftop Greenhouse</SelectItem>
                <SelectItem value="container">Container Farm (per unit)</SelectItem>
                <SelectItem value="hobby">Hobby Greenhouse</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Area (m²) {type === "container" && "— number of containers"}</Label>
            <Input type="number" min={1} value={area} onChange={(e) => setArea(Math.max(1, Number(e.target.value)))} className="mt-2" />
          </div>
          <div>
            <Label>Automation Level</Label>
            <Select value={auto} onValueChange={setAuto}>
              <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Basic</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
                <SelectItem value="ai">AI-Powered Suite</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="bg-gradient-hero text-cream rounded-2xl p-8 md:p-10 shadow-elegant">
        <p className="text-cream/70 text-sm uppercase tracking-widest">Estimated Investment</p>
        <p className="text-5xl md:text-6xl font-bold mt-3">
          ${estimate.low.toLocaleString()}
        </p>
        <p className="text-cream/70 mt-1">to ${estimate.high.toLocaleString()} USD</p>
        <ul className="mt-6 space-y-2 text-sm text-cream/80">
          <li>• Includes structure, climate systems and installation</li>
          <li>• 12-month warranty and remote support</li>
          <li>• Optional financing available</li>
        </ul>
        <Button asChild className="mt-8 w-full bg-cream text-forest hover:bg-cream/90">
          <a href="/contact">Get Detailed Quote <ArrowRight className="ml-2 h-4 w-4" /></a>
        </Button>
      </div>
    </div>
  );
}
