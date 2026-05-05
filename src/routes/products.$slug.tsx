import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/Section";
import { products, type Product } from "@/data/site";
import heroImg from "@/assets/hero-greenhouse.jpg";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — AiGROW` },
          { name: "description", content: loaderData.product.tagline },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.tagline },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <Section><p>Product not found. <Link to="/products" className="text-primary">Back to products</Link></p></Section>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  return (
    <Section>
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
        <ArrowLeft className="h-4 w-4" /> All products
      </Link>
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary shadow-card">
          <img src={heroImg} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold">{product.category}</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-forest text-balance">{product.name}</h1>
          <p className="mt-4 text-xl text-muted-foreground">{product.tagline}</p>
          <p className="mt-6 leading-relaxed">{product.description}</p>

          <h2 className="mt-10 text-xl font-semibold text-forest">Key features</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" /> <span>{f}</span></li>
            ))}
          </ul>

          <h2 className="mt-10 text-xl font-semibold text-forest">Specifications</h2>
          <dl className="mt-4 divide-y divide-border border border-border rounded-xl overflow-hidden">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 px-5 py-3 bg-card">
                <dt className="font-medium text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <Button asChild size="lg" className="mt-8 bg-gradient-emerald shadow-elegant">
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
