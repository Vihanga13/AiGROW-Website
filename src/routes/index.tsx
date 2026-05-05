import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Quote, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/site/Section";
import { PriceCalculator } from "@/components/site/PriceCalculator";
import { services, advantages, products, projects, testimonials } from "@/data/site";
import heroImg from "@/assets/hero-greenhouse.jpg";
import indoorImg from "@/assets/indoor-farm.jpg";
import freshImg from "@/assets/fresh-produce.jpg";
import projectImg from "@/assets/project-greenhouse.jpg";

const imgMap: Record<string, string> = {
  "hero-greenhouse": heroImg,
  "indoor-farm": indoorImg,
  "project-greenhouse": projectImg,
  "fresh-produce": freshImg,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AiGROW — Revolutionizing Agriculture with Smart Technology" },
      { name: "description", content: "Smart greenhouses, indoor farms and AI-driven automation. Grow more food with less water, energy and land." },
      { property: "og:title", content: "AiGROW — Smart Agriculture Technology" },
      { property: "og:description", content: "Smart greenhouses, indoor farms and AI-driven automation." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest text-cream">
        <img src={heroImg} alt="Modern smart greenhouse" className="absolute inset-0 h-full w-full object-cover opacity-30" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-br from-forest/95 via-forest/80 to-primary/40" />
        <div className="relative container mx-auto px-4 py-28 md:py-40 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary-glow" /> Smart Agriculture · IoT · Automation
            </span>
            <h1 className="mt-6 text-4xl md:text-7xl font-bold leading-tight text-balance">
              Revolutionizing Agriculture with <span className="text-primary-glow">Smart Technology</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-cream/80">
              We design, build and automate greenhouses and indoor farms that produce more food with a fraction of the water, energy and land.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-emerald shadow-elegant text-base">
                <Link to="/contact">Start Your Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 bg-white/5 text-cream hover:bg-white/10 hover:text-cream">
                <Link to="/projects">Explore Projects</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-sm">
              {[["120+", "Projects delivered"], ["18", "Countries served"], ["1.2M m²", "Under cultivation"]].map(([v, l]) => (
                <div key={l}>
                  <p className="text-3xl md:text-4xl font-bold text-primary-glow">{v}</p>
                  <p className="text-cream/70 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <Section className="bg-gradient-soft">
        <SectionHeader eyebrow="What we do" title="End-to-end smart farming services" description="From feasibility study to harvest, we cover every layer of modern controlled-environment agriculture." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group rounded-2xl border border-border bg-card p-7 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-emerald flex items-center justify-center text-primary-foreground shadow-glow">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-forest">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.desc}</p>
              <Link to="/services" className="mt-4 inline-flex items-center text-primary font-medium text-sm gap-1 group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PRODUCTS */}
      <Section>
        <SectionHeader eyebrow="Popular products" title="Hardware that thinks like an agronomist" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link to="/products/$slug" params={{ slug: p.slug }} className="block group rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-elegant transition-all">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img src={i % 2 ? indoorImg : heroImg} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wider text-primary font-semibold">{p.category}</p>
                  <h3 className="mt-2 font-semibold text-lg text-forest">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.tagline}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline"><Link to="/products">See all products <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </div>
      </Section>

      {/* ADVANTAGES */}
      <Section className="bg-forest text-cream">
        <SectionHeader eyebrow="Why AiGROW" title="Technology that pays for itself" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-7 backdrop-blur"
            >
              <a.icon className="h-9 w-9 text-primary-glow" />
              <p className="mt-5 text-5xl font-bold">{a.value}</p>
              <p className="text-cream/70 text-sm mt-1">{a.note}</p>
              <p className="mt-4 font-medium">{a.label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section>
        <SectionHeader eyebrow="Featured projects" title="Real farms. Real results." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl shadow-card aspect-[4/5]"
            >
              <img src={imgMap[p.image]} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                <p className="text-xs uppercase tracking-widest text-primary-glow">{p.type} · {p.area}</p>
                <h3 className="text-xl font-bold mt-2">{p.title}</h3>
                <p className="text-cream/80 text-sm mt-1">Crop: {p.crop}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PRICE CALCULATOR */}
      <Section className="bg-gradient-soft">
        <PriceCalculator />
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <SectionHeader eyebrow="Testimonials" title="Trusted by growers worldwide" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <Quote className="h-8 w-8 text-primary/40" />
              <p className="mt-4 text-foreground leading-relaxed">"{t.quote}"</p>
              <footer className="mt-6">
                <p className="font-semibold text-forest">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="pb-32">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero text-cream p-10 md:p-16 shadow-elegant">
          <img src={freshImg} alt="" loading="lazy" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-20 hidden md:block" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-balance">Let's grow something extraordinary together.</h2>
            <p className="mt-4 text-cream/80 text-lg">Book a free consultation with our agronomy and engineering team.</p>
            <ul className="mt-6 grid gap-2 text-cream/90">
              {["Free site assessment", "Custom ROI model", "Turnkey delivery"].map((x) => (
                <li key={x} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary-glow shrink-0" /> {x}</li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 bg-cream text-forest hover:bg-cream/90">
              <Link to="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
