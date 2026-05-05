import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/site";
import heroImg from "@/assets/hero-greenhouse.jpg";
import indoorImg from "@/assets/indoor-farm.jpg";
import projectImg from "@/assets/project-greenhouse.jpg";

const imgMap: Record<string, string> = {
  "hero-greenhouse": heroImg,
  "indoor-farm": indoorImg,
  "project-greenhouse": projectImg,
};

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — AiGROW Smart Farms Around the World" },
      { name: "description", content: "Explore greenhouses, container farms and indoor farms designed and built by AiGROW." },
      { property: "og:title", content: "AiGROW Projects" },
      { property: "og:description", content: "Greenhouses, container farms and indoor farms across the globe." },
    ],
  }),
  component: ProjectsPage,
});

const filters = ["All", "Commercial", "Rooftop", "Container", "Indoor", "Hobby"] as const;

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.type === filter);
  return (
    <Section>
      <SectionHeader eyebrow="Projects" title="Smart farms in the wild" />
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {filters.map((f) => (
          <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className={filter === f ? "bg-gradient-emerald" : ""}>
            {f}
          </Button>
        ))}
      </div>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
        {list.map((p, i) => (
          <motion.div
            key={p.title + i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 break-inside-avoid group relative overflow-hidden rounded-2xl shadow-card"
            style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1" }}
          >
            <img src={imgMap[p.image]} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="text-xs uppercase tracking-widest text-primary-glow">{p.type} · {p.area}</p>
              <h3 className="text-lg font-bold mt-1">{p.title}</h3>
              <p className="text-cream/80 text-sm">{p.crop}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
