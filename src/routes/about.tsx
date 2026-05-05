import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionHeader } from "@/components/site/Section";
import { motion } from "framer-motion";
import indoorImg from "@/assets/indoor-farm.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AiGROW — Our Story, News & Blog" },
      { name: "description", content: "We're a team of agronomists, engineers and software builders on a mission to make farming sustainable and profitable." },
      { property: "og:title", content: "About AiGROW" },
      { property: "og:description", content: "Our story, news and blog." },
    ],
  }),
  component: AboutPage,
});

const news = [
  { date: "Jun 2026", title: "AiGROW raises Series B to expand into MENA" },
  { date: "Apr 2026", title: "Partnership announcement with Skyline Farms" },
  { date: "Feb 2026", title: "AiGROW Cloud 3.0 launches with predictive yield forecasting" },
];
const posts = [
  { tag: "Guide", title: "Choosing the right greenhouse covering material", excerpt: "Polycarbonate, polyethylene, glass — a practical comparison." },
  { tag: "Case Study", title: "How Verdant Acres cut energy use 38%", excerpt: "Inside our climate orchestration deployment." },
  { tag: "Insight", title: "The economics of container farming in 2026", excerpt: "When does a 40-foot container actually pay back?" },
  { tag: "Research", title: "AI-driven irrigation in arid climates", excerpt: "Lessons from a 24-month field trial." },
];

function AboutPage() {
  return (
    <>
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our story</span>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-forest text-balance">Engineering the future of food, one greenhouse at a time.</h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Founded in 2018, AiGROW brings together agronomists, control engineers and software designers to build farms that are smart, sustainable and profitable. We've delivered projects on six continents and continue to set the bar for what controlled environment agriculture can achieve.
            </p>
          </motion.div>
          <img src={indoorImg} alt="Indoor farm" loading="lazy" className="rounded-3xl shadow-elegant aspect-[4/3] object-cover w-full" />
        </div>
      </Section>

      <Section className="bg-gradient-soft">
        <SectionHeader eyebrow="News" title="Latest from AiGROW" />
        <div className="grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold">{n.date}</p>
              <h3 className="mt-3 font-semibold text-lg text-forest">{n.title}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Blog" title="Insights & ideas" />
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <article key={p.title} className="rounded-2xl border border-border bg-card p-7 shadow-card hover:shadow-elegant transition-all hover:-translate-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-semibold text-primary">{p.tag}</span>
              <h3 className="mt-4 text-xl font-semibold text-forest">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
