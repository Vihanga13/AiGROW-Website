import { Sprout, Cpu, Droplets, Gauge, Sun, Leaf, Container, Home, Trees } from "lucide-react";

export type ServiceCategory = {
  id: string;
  name: string;
  label: string;
  subItems: { slug: string; name: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "greenhouse",
    name: "Greenhouse",
    label: "Greenhouse",
    subItems: [
      { slug: "commercial-greenhouse", name: "Commercial" },
      { slug: "individual-greenhouse", name: "Individual" },
    ],
  },
  {
    id: "indoor-farming",
    name: "Indoor Farming",
    label: "Indoor Farming",
    subItems: [
      { slug: "mushroom-farming", name: "Mushroom Farming" },
      { slug: "container-farming", name: "Container Farming" },
    ],
  },
  {
    id: "home-gardening",
    name: "Home Gardening & Landscaping",
    label: "Home Gardening & Landscaping",
    subItems: [
      { slug: "home-gardening-landscaping", name: "Home Gardening & Landscaping" },
    ],
  },
  {
    id: "fresh-products",
    name: "Fresh Products",
    label: "Fresh Products",
    subItems: [
      { slug: "fresh-products", name: "Fresh Products" },
    ],
  },
];

export const services = [
  { icon: Sun, title: "Commercial Greenhouses", desc: "Fully enclosed, naturally ventilated and sawtooth designs engineered for high-yield production." },
  { icon: Home, title: "Individual Greenhouses", desc: "Rooftop and hobby greenhouses tailored to homes, schools and small businesses." },
  { icon: Container, title: "Indoor & Container Farming", desc: "Mushroom rooms and turnkey container farms for year-round, climate-controlled growing." },
  { icon: Trees, title: "Home Gardening & Landscaping", desc: "Smart edible landscapes, raised beds and beautiful productive gardens." },
  { icon: Leaf, title: "Fresh Produce", desc: "Pesticide-free leafy greens, vine crops and herbs from our partner farms." },
  { icon: Sprout, title: "Consultation & Training", desc: "Agronomy and automation expertise from feasibility through harvest." },
];

export const advantages = [
  { icon: Cpu, label: "AI-Driven Climate Control", value: "40%", note: "energy savings" },
  { icon: Droplets, label: "Precision Irrigation", value: "70%", note: "less water used" },
  { icon: Gauge, label: "Real-time Monitoring", value: "24/7", note: "remote insights" },
  { icon: Sprout, label: "Higher Yields", value: "3x", note: "vs open-field" },
];

export type Product = {
  slug: string;
  name: string;
  category: "Environmental Monitoring & Control Equipment" | "Resource Monitoring Systems" | "Irrigation Optimisation solution";
  tagline: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
};

export type ProductCategory = {
  id: string;
  name: string;
  label: string;
  subItems: { slug: string; name: string }[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "environmental",
    name: "Environmental Monitoring & Control Equipment",
    label: "Environmental Monitoring & Control Equipment",
    subItems: [
      { slug: "smart-climate-control", name: "Smart Climate Control" },
      { slug: "fertigation-system", name: "Fertigation System" },
      { slug: "grow-light", name: "Grow Light" },
      { slug: "humidifier", name: "Humidifier" },
      { slug: "soil-moisture-sensor", name: "Soil Moisture Sensor unit" },
    ],
  },
  {
    id: "resource-monitoring",
    name: "Resource Monitoring Systems",
    label: "Resource Monitoring Systems",
    subItems: [
      { slug: "ec-ph-meter", name: "EC/pH Meter" },
      { slug: "energy-meter", name: "Energy Meter" },
      { slug: "water-meter", name: "Water Meter" },
    ],
  },
  {
    id: "irrigation-optimization",
    name: "Irrigation Optimisation solution",
    label: "Irrigation Optimisation solution",
    subItems: [
      { slug: "plant-feeder", name: "Plant Feeder" },
      { slug: "smart-dripper", name: "smart Dripper" },
    ],
  },
];

export const products: Product[] = [
  {
    slug: "smart-climate-control",
    name: "Smart Climate Control",
    category: "Environmental Monitoring & Control Equipment",
    tagline: "Autonomous climate orchestration for greenhouses.",
    description: "A central controller that orchestrates ventilation, heating, cooling, shading, and CO₂ injection using machine-learning models trained on crop physiology.",
    features: ["AI-tuned setpoints per crop stage", "Multi-zone control up to 16 zones", "Cloud + offline operation", "Mobile alerts & overrides"],
    specs: { Inputs: "32 analog / 16 digital", Outputs: "24 relays", Connectivity: "Wi-Fi, LoRa, Ethernet", Power: "24VDC" },
  },
  {
    slug: "fertigation-system",
    name: "Fertigation System",
    category: "Environmental Monitoring & Control Equipment",
    tagline: "Precise nutrient delivery integrated with irrigation.",
    description: "Advanced fertigation system that automatically dispenses nutrients based on plant growth stage and EC levels, maximizing nutrient uptake and minimizing waste.",
    features: ["Automated EC monitoring", "Multi-tank support", "Safety flush cycles", "Mobile app control"],
    specs: { Tanks: "Up to 6", "EC Range": "0.5-5.0 mS/cm", Connectivity: "Wi-Fi, BLE", Power: "110-240VAC" },
  },
  {
    slug: "grow-light",
    name: "Grow Light",
    category: "Environmental Monitoring & Control Equipment",
    tagline: "Spectrum-optimized LED lighting for vertical farms.",
    description: "Full-spectrum LED grow lights with dimming capability and scheduling features. Energy-efficient with minimal heat output for dense vertical farming.",
    features: ["Full spectrum 400-750nm", "Dimmable 0-100%", "Programmable schedules", "IP65 waterproof"],
    specs: { Power: "100-500W variants", "PPF": "Up to 1200 µmol/s", Lifespan: "50,000 hours", Warranty: "3 years" },
  },
  {
    slug: "humidifier",
    name: "Humidifier",
    category: "Environmental Monitoring & Control Equipment",
    tagline: "Fog-based humidity control for microclimate optimization.",
    description: "High-pressure ultrasonic humidifier that maintains optimal humidity levels for different crop stages, reducing disease and improving plant health.",
    features: ["Adjustable output 0-10L/hr", "RH feedback control", "Quiet operation <60dB", "Auto shut-off"],
    specs: { "Coverage Area": "Up to 500 m³", Power: "500W", "Water Quality": "Distilled/RO", Warranty: "2 years" },
  },
  {
    slug: "soil-moisture-sensor",
    name: "Soil Moisture Sensor unit",
    category: "Environmental Monitoring & Control Equipment",
    tagline: "Real-time soil moisture and temperature monitoring.",
    description: "Multi-parameter soil sensor that measures volumetric water content, temperature, and EC for precision irrigation scheduling.",
    features: ["0-100% VWC range", "-20°C to 60°C", "0-3000 µS/cm EC", "Stainless probe"],
    specs: { "Probe Length": "60mm", Connectivity: "4-20mA / SDI-12", "Accuracy": "±3% VWC", IP: "IP68" },
  },
  {
    slug: "ec-ph-meter",
    name: "EC/pH Meter",
    category: "Resource Monitoring Systems",
    tagline: "Nutrient solution monitoring at your fingertips.",
    description: "Dual-parameter meter with real-time EC and pH measurement. Essential for hydroponic and NFT system management with automatic temperature compensation.",
    features: ["±0.01 pH accuracy", "±2% EC accuracy", "Auto-calibration prompts", "Data logging"],
    specs: { "pH Range": "0-14", "EC Range": "0-10 S/m", "Temp Comp": "Automatic", Display: "LCD 16x2" },
  },
  {
    slug: "energy-meter",
    name: "Energy Meter",
    category: "Resource Monitoring Systems",
    tagline: "Monitor and optimize greenhouse energy consumption.",
    description: "Three-phase energy meter with sub-metering capability for tracking consumption by zone. Enables ESG reporting and identifies energy-saving opportunities.",
    features: ["Three-phase 400V", "±0.5S accuracy class", "Sub-metering up to 16 zones", "Export to cloud"],
    specs: { "Max Current": "125A per phase", Protocols: "Modbus TCP/RTU", "Storage": "12 months local", "IP Rating": "IP65" },
  },
  {
    slug: "water-meter",
    name: "Water Meter",
    category: "Resource Monitoring Systems",
    tagline: "Track water use and detect leaks in real time.",
    description: "Ultrasonic water meter with leak detection algorithm. Helps quantify water consumption and identifies irrigation inefficiencies or system failures.",
    features: ["Flow range 0.04-50 m³/h", "Accuracy ±2%", "Leak alerts", "Mobile app integration"],
    specs: { "Connection": "Flange DN15-50", "Pressure Range": "0-10 bar", Protocols: "LoRaWAN, NB-IoT", "IP Rating": "IP68" },
  },
  {
    slug: "plant-feeder",
    name: "Plant Feeder",
    category: "Irrigation Optimisation solution",
    tagline: "Autonomous plant feeding with precision dosing.",
    description: "Automated nutrient delivery system that feeds plants at optimal intervals based on soil moisture and growth stage, reducing manual labor and improving consistency.",
    features: ["Programmable schedules", "Soil moisture integration", "Multiple plant support", "Safety shut-offs"],
    specs: { "Tank Capacity": "10-50L", "Dosing Range": "10-1000 mL/min", "Power": "24VDC", Warranty: "1 year" },
  },
  {
    slug: "smart-dripper",
    name: "smart Dripper",
    category: "Irrigation Optimisation solution",
    tagline: "Intelligent drip emitters with flow control.",
    description: "Smart drip lines with integrated flow sensors and automated shut-off. Perfect for precise irrigation delivery to individual plants with real-time feedback.",
    features: ["Turbulent flow design", "0.5-2 L/h variants", "Clogging resistant", "360° swivel"],
    specs: { "Spacing": "10-30cm", "Flow Rate": "Variable 0.5-2 L/h", "Pressure": "0.5-2 bar", "UV Resistant": "Yes" },
  },
  {
    slug: "precision-irrigation-controller",
    name: "Precision Irrigation Controller",
    category: "Irrigation Optimisation solution",
    tagline: "Drop-by-drop control informed by soil and plant data.",
    description: "Closed-loop irrigation that combines soil moisture, EC and weather forecasts to deliver exactly what plants need.",
    features: ["Up to 48 valve zones", "Fertigation dosing", "Weather-aware scheduling", "Leak detection"],
    specs: { Zones: "48", Sensors: "EC, pH, moisture", Connectivity: "4G + Wi-Fi", Enclosure: "IP67" },
  },
];

export const projects = [
  { title: "Verdant Acres Mega Greenhouse", type: "Commercial", area: "12 ha", crop: "Tomatoes & Peppers", image: "project-greenhouse" },
  { title: "Skyline Rooftop Farm", type: "Rooftop", area: "1,200 m²", crop: "Leafy Greens", image: "indoor-farm" },
  { title: "Container Farm — Arctic Outpost", type: "Container", area: "2 units", crop: "Herbs", image: "indoor-farm" },
  { title: "Heritage Mushroom Facility", type: "Indoor", area: "3,500 m²", crop: "Specialty Mushrooms", image: "hero-greenhouse" },
  { title: "Sawtooth Hydroponic Complex", type: "Commercial", area: "8 ha", crop: "Cucumbers", image: "project-greenhouse" },
  { title: "Community Hobby Greenhouse", type: "Hobby", area: "60 m²", crop: "Mixed", image: "hero-greenhouse" },
];

export const testimonials = [
  { name: "Dr. Amelia Chen", role: "Director, Verdant Acres", quote: "AiGROW's automation cut our energy bill by 38% in the first season while improving yields. Truly transformational." },
  { name: "Marcus Okafor", role: "Founder, Skyline Farm", quote: "From design to harvest, the team treated our rooftop farm like their own. The data dashboards are gorgeous." },
  { name: "Sara Lindqvist", role: "Ops Lead, Arctic Greens", quote: "Container farming in -30°C just works. The remote monitoring lets us run the site from a thousand miles away." },
];
