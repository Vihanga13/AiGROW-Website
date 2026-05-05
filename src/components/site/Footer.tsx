import { Link } from "@tanstack/react-router";
import { Leaf, Mail, MapPin, Phone, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-forest text-cream mt-24">
      <div className="container mx-auto px-4 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-emerald">
              <Leaf className="h-5 w-5" />
            </span>
            Ai<span className="text-primary-glow">GROW</span>
          </Link>
          <p className="mt-4 text-sm text-cream/70 leading-relaxed">
            Smart agriculture solutions powering greenhouses, indoor farms and the future of food.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/5 hover:bg-primary flex items-center justify-center transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link to="/services" className="hover:text-primary-glow">Services</Link></li>
            <li><Link to="/products" className="hover:text-primary-glow">Products</Link></li>
            <li><Link to="/projects" className="hover:text-primary-glow">Projects</Link></li>
            <li><Link to="/about" className="hover:text-primary-glow">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Solutions</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>Commercial Greenhouses</li>
            <li>Indoor Farming</li>
            <li>IoT Automation</li>
            <li>Fresh Produce</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> 123 Greenfield Ave, Agritech Park</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@aigrow.tech</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 text-xs text-cream/60 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} AiGROW. All rights reserved.</p>
          <p>Cultivating tomorrow, today.</p>
        </div>
      </div>
    </footer>
  );
}
