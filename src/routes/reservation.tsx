import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Reservation — Kuntha" },
      { name: "description", content: "Reserve your table for the Twilight Garden tasting menu, tea ceremony or private dining at Kuntha." },
      { property: "og:title", content: "Reserve — Kuntha" },
      { property: "og:description", content: "A cinematic Sri Lankan dining reservation." },
    ],
  }),
  component: Reservation,
});

const experiences = [
  { id: "tasting", name: "Twilight Garden Tasting", n: "Eight courses · 110 min" },
  { id: "tea", name: "Afternoon Tea Ceremony", n: "Six pours · 90 min" },
  { id: "counter", name: "Chef's Counter", n: "Twelve seats · open kitchen" },
];

function Reservation() {
  const [exp, setExp] = useState("tasting");
  return (
    <Layout>
      <PageHeader
        eyebrow="Reservations"
        title={<>An evening, <em>composed</em> for you.</>}
        subtitle="Each booking is held by hand. We will confirm your table within a few hours."
      />

      <section className="py-16 md:py-24 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="bg-card/40 border border-border rounded-sm p-8 md:p-14">
          <p className="eyebrow mb-4">01 — The Experience</p>
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {experiences.map((e) => (
              <button
                key={e.id}
                onClick={() => setExp(e.id)}
                className={`text-left p-6 border rounded-sm transition-all ${
                  exp === e.id ? "border-cinnamon bg-cinnamon/10" : "border-border hover:border-cinnamon/40"
                }`}
              >
                <h4 className="font-serif text-xl mb-2">{e.name}</h4>
                <p className="text-xs text-tea-beige/50">{e.n}</p>
              </button>
            ))}
          </div>

          <p className="eyebrow mb-4">02 — Your Details</p>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-3 gap-6">
              <Field label="Date" type="date" />
              <Field label="Time" type="time" />
              <Field label="Guests" type="number" placeholder="2" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="Full name" />
              <Field label="Email" type="email" />
            </div>
            <Field label="Occasion (optional)" placeholder="Anniversary · birthday · quietude" />
            <Field label="A note for the kitchen" textarea />

            <div className="pt-6 border-t border-border flex flex-col md:flex-row md:items-center gap-6 md:justify-between">
              <p className="text-xs text-tea-beige/50 max-w-sm">
                A confirmation will be sent within hours. We hold tables for fifteen
                minutes past the reserved time.
              </p>
              <button className="px-8 py-4 bg-cinnamon text-warm-black rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon/90 transition">
                Request Reservation
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, type = "text", textarea, placeholder }: { label: string; type?: string; textarea?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="eyebrow text-tea-beige/50">{label}</span>
      {textarea ? (
        <textarea rows={4} placeholder={placeholder} className="mt-3 w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-cinnamon transition-colors resize-none" />
      ) : (
        <input type={type} placeholder={placeholder} className="mt-3 w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-cinnamon transition-colors" />
      )}
    </label>
  );
}
