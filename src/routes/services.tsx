import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeader } from "@/components/site/Section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Leaf } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Greenhouses, Indoor Farming & Automation | AiGROW" },
      { name: "description", content: "Commercial and individual greenhouses, indoor and container farming, home gardening and fresh produce." },
      { property: "og:title", content: "AiGROW Services" },
      { property: "og:description", content: "Greenhouses, indoor farming, automation, and fresh produce." },
    ],
  }),
  component: ServicesPage,
});

const data = {
  greenhouse: {
    label: "Greenhouses",
    groups: [
      { name: "Commercial", items: ["Fully Enclosed Greenhouse", "Naturally Ventilated Greenhouse", "Sawtooth Greenhouse"] },
      { name: "Individual", items: ["Rooftop Greenhouse", "Hobby Greenhouse"] },
    ],
  },
  indoor: {
    label: "Indoor Farming",
    groups: [
      { name: "Specialty", items: ["Mushroom Farming", "Container Farming", "Vertical Hydroponics"] },
    ],
  },
  home: {
    label: "Home & Landscape",
    groups: [
      { name: "Home", items: ["Smart Edible Landscaping", "Raised Garden Beds", "Backyard Hydroponics"] },
    ],
  },
  fresh: {
    label: "Fresh Products",
    groups: [
      { name: "Produce", items: ["Vine tomatoes", "Cucumbers", "Bell peppers", "Lettuce", "Basil", "Strawberries", "Microgreens", "Specialty mushrooms"] },
    ],
  },
};

function ServicesPage() {
  return (
    <>
      <Section className="pb-8">
        <SectionHeader eyebrow="Our services" title="Built for every scale of grower" description="Choose the model that fits your land, climate and ambition." />
      </Section>
      <Section className="pt-0">
        <Tabs defaultValue="greenhouse" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 h-auto p-1 bg-secondary">
            {Object.entries(data).map(([k, v]) => (
              <TabsTrigger key={k} value={k} className="py-3">{v.label}</TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(data).map(([k, v]) => (
            <TabsContent key={k} value={k} className="mt-10">
              <Accordion type="single" collapsible defaultValue={v.groups[0].name} className="space-y-4">
                {v.groups.map((g) => (
                  <AccordionItem key={g.name} value={g.name} className="border border-border rounded-2xl bg-card px-6 shadow-card">
                    <AccordionTrigger className="text-lg font-semibold text-forest">{g.name}</AccordionTrigger>
                    <AccordionContent>
                      <ul className="grid gap-3 md:grid-cols-2 pb-4">
                        {g.items.map((it) => (
                          <li key={it} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                            <Leaf className="h-5 w-5 text-primary mt-0.5" />
                            <span className="font-medium">{it}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          ))}
        </Tabs>
      </Section>
    </>
  );
}
