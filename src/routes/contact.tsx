import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact AiGROW — Get a Quote or Book a Consultation" },
      { name: "description", content: "Talk to our greenhouse, automation and produce experts. Free consultations worldwide." },
      { property: "og:title", content: "Contact AiGROW" },
      { property: "og:description", content: "Get a quote or book a free consultation." },
    ],
  }),
  component: ContactPage,
});

type FormData = { name: string; email: string; phone: string; type: string; message: string };

function ContactPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({ defaultValues: { type: "Greenhouse" } });
  const onSubmit = (data: FormData) => {
    console.log("Inquiry:", data);
    setSent(true);
  };
  return (
    <Section>
      <SectionHeader eyebrow="Contact" title="Let's talk farming" description="Tell us about your project. We typically respond within one business day." />
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {[
            { icon: MapPin, title: "Visit", lines: ["123 Greenfield Avenue", "Agritech Park, Building C"] },
            { icon: Phone, title: "Call", lines: ["+1 (555) 123-4567", "Mon–Fri 9am–6pm"] },
            { icon: Mail, title: "Email", lines: ["hello@aigrow.tech", "sales@aigrow.tech"] },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-border bg-card p-6 shadow-card flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-gradient-emerald flex items-center justify-center text-primary-foreground shrink-0">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-forest">{b.title}</h3>
                {b.lines.map((l) => <p key={l} className="text-muted-foreground text-sm">{l}</p>)}
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden shadow-card border border-border aspect-video">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.13,51.50,-0.10,51.52&layer=mapnik"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-card space-y-5">
          {sent ? (
            <div className="text-center py-12">
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto" />
              <h3 className="mt-4 text-2xl font-bold text-forest">Thanks! We've got it.</h3>
              <p className="text-muted-foreground mt-2">Our team will reach out within 1 business day.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Full name</Label>
                  <Input className="mt-2" {...register("name", { required: true })} />
                  {errors.name && <p className="text-xs text-destructive mt-1">Required</p>}
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" className="mt-2" {...register("email", { required: true })} />
                  {errors.email && <p className="text-xs text-destructive mt-1">Required</p>}
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Phone</Label>
                  <Input className="mt-2" {...register("phone")} />
                </div>
                <div>
                  <Label>Inquiry type</Label>
                  <Select value={watch("type")} onValueChange={(v) => setValue("type", v)}>
                    <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Greenhouse", "Indoor Farming", "Products", "Consultation", "Fresh Produce", "Other"].map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Tell us about your project</Label>
                <Textarea rows={5} className="mt-2" {...register("message", { required: true })} />
                {errors.message && <p className="text-xs text-destructive mt-1">Required</p>}
              </div>
              <Button type="submit" size="lg" className="w-full bg-gradient-emerald shadow-elegant">
                Send Message <Send className="ml-2 h-4 w-4" />
              </Button>
            </>
          )}
        </form>
      </div>
    </Section>
  );
}
