import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Leaf, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productCategories, serviceCategories } from "@/data/site";

const nav: { to: "/" | "/services" | "/products" | "/projects" | "/about" | "/contact"; label: string; hasMenu?: boolean }[] = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services", hasMenu: true },
  { to: "/products", label: "Products", hasMenu: true },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-emerald shadow-glow">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </span>
          <span className="text-forest">Ai<span className="text-primary">GROW</span></span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) =>
            n.hasMenu ? (
              <div key={n.to} className="relative group">
                <Link
                  to={n.to}
                  activeProps={{ className: "text-primary bg-secondary" }}
                  className="px-4 py-2 text-sm font-medium rounded-md hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  {n.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-xl border border-border bg-popover shadow-elegant p-2">
                    {n.to === "/services" ? (
                      serviceCategories.map((cat) => (
                        <div key={cat.id} className="px-2 py-2">
                          <p className="px-1 py-1.5 text-xs font-semibold text-primary uppercase tracking-wide">{cat.label}</p>
                          {cat.subItems.length > 0 ? (
                            cat.subItems.map((item) => (
                              <a
                                key={item.slug}
                                href={`/services/${item.slug}`}
                                className="block px-3 py-2 rounded-md text-sm hover:bg-secondary hover:text-primary transition-colors"
                              >
                                {item.name}
                              </a>
                            ))
                          ) : (
                            <Link
                              to="/services"
                              className="block px-3 py-2 rounded-md text-sm hover:bg-secondary hover:text-primary transition-colors"
                            >
                              View all
                            </Link>
                          )}
                        </div>
                      ))
                    ) : n.to === "/products" ? (
                      productCategories.map((cat) => (
                        <div key={cat.id} className="px-2 py-2">
                          <p className="px-1 py-1.5 text-xs font-semibold text-primary uppercase tracking-wide">{cat.label}</p>
                          {cat.subItems.length > 0 ? (
                            cat.subItems.map((item) => (
                              <Link
                                key={item.slug}
                                to="/products/$slug"
                                params={{ slug: item.slug }}
                                className="block px-3 py-2 rounded-md text-sm hover:bg-secondary hover:text-primary transition-colors"
                              >
                                {item.name}
                              </Link>
                            ))
                          ) : (
                            <Link
                              to="/products"
                              className="block px-3 py-2 rounded-md text-sm hover:bg-secondary hover:text-primary transition-colors"
                            >
                              View all
                            </Link>
                          )}
                        </div>
                      ))
                    ) : null}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "text-primary bg-secondary" }}
                className="px-4 py-2 text-sm font-medium rounded-md hover:text-primary transition-colors"
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="default" className="bg-gradient-emerald hover:opacity-90 shadow-elegant">
            <Link to="/contact">Get Quote</Link>
          </Button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {nav.map((n) =>
              n.hasMenu ? (
                <div key={n.to}>
                  <button
                    onClick={() => {
                      if (n.to === "/services") setMobileServices((v) => !v);
                      if (n.to === "/products") setMobileProducts((v) => !v);
                    }}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-secondary"
                  >
                    {n.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        n.to === "/services" && mobileServices ? "rotate-180" : n.to === "/products" && mobileProducts ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {n.to === "/services" && mobileServices && (
                    <div className="ml-4 flex flex-col">
                      {serviceCategories.map((cat) => (
                        <div key={cat.id} className="mb-2">
                          <p className="px-2 py-1 text-xs font-semibold text-primary uppercase tracking-wide">{cat.label}</p>
                          {cat.subItems.length > 0 ? (
                            cat.subItems.map((item) => (
                              <a
                                key={item.slug}
                                href={`/services/${item.slug}`}
                                onClick={() => setOpen(false)}
                                className="block px-4 py-2 text-sm rounded-md hover:bg-secondary text-muted-foreground hover:text-primary"
                              >
                                {item.name}
                              </a>
                            ))
                          ) : (
                            <Link
                              to="/services"
                              onClick={() => setOpen(false)}
                              className="block px-4 py-2 text-sm rounded-md hover:bg-secondary text-muted-foreground hover:text-primary"
                            >
                              View all
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {n.to === "/products" && mobileProducts && (
                    <div className="ml-4 flex flex-col">
                      {productCategories.map((cat) => (
                        <div key={cat.id} className="mb-2">
                          <p className="px-2 py-1 text-xs font-semibold text-primary uppercase tracking-wide">{cat.label}</p>
                          {cat.subItems.length > 0 ? (
                            cat.subItems.map((item) => (
                              <Link
                                key={item.slug}
                                to="/products/$slug"
                                params={{ slug: item.slug }}
                                onClick={() => setOpen(false)}
                                className="block px-4 py-2 text-sm rounded-md hover:bg-secondary text-muted-foreground hover:text-primary"
                              >
                                {item.name}
                              </Link>
                            ))
                          ) : (
                            <Link
                              to="/products"
                              onClick={() => setOpen(false)}
                              className="block px-4 py-2 text-sm rounded-md hover:bg-secondary text-muted-foreground hover:text-primary"
                            >
                              View all
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-md hover:bg-secondary"
                >
                  {n.label}
                </Link>
              ),
            )}
            <Button asChild className="bg-gradient-emerald mt-2">
              <Link to="/contact" onClick={() => setOpen(false)}>Get Quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
