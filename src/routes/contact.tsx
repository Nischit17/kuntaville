import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kuntha" },
      { name: "description", content: "Reach our concierge for reservations, private dining and press inquiries." },
      { property: "og:title", content: "Contact — Kuntha" },
      { property: "og:description", content: "Concierge, reservations & private dining." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Concierge"
        title={<>Begin a quiet <em>conversation</em>.</>}
        subtitle="Reservations, private dining, press and partnerships. Our concierge replies within twenty-four hours."
      />

      <section className="py-20 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <form className="md:col-span-7 space-y-8 bg-card/40 border border-border rounded-sm p-8 md:p-12" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <Field label="First name" />
              <Field label="Last name" />
            </div>
            <Field label="Email" type="email" />
            <Field label="Inquiry type" placeholder="Reservation · Private · Press" />
            <Field label="Message" textarea />
            <button className="px-8 py-4 bg-cinnamon text-warm-black rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon/90 transition">
              Send a Note
            </button>
          </form>
          <aside className="md:col-span-5 space-y-10">
            <div>
              <p className="eyebrow mb-3">Visit</p>
              <p className="text-tea-beige/70 font-light leading-relaxed text-sm">
                18 Veerasamy Road, Level-1<br />Singapore 207326<br />
                <span className="text-tea-beige/50">Little India</span>
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3">Hours</p>
              <p className="text-tea-beige/70 font-light leading-relaxed text-sm">
                Afternoon Tea · 3pm – 5pm<br />
                All Day Menu · last order 9pm<br />
                <span className="text-tea-beige/50 italic">Mondays closed</span>
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3">Direct</p>
              <p className="text-tea-beige/70 font-light leading-relaxed text-sm">
                hello@kunthaville.sg<br />+65 9772 5069
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3">Follow</p>
              <p className="text-tea-beige/70 font-light text-sm">Instagram · Facebook · GrabFood</p>
            </div>
          </aside>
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
        <textarea rows={5} placeholder={placeholder} className="mt-3 w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-cinnamon transition-colors resize-none" />
      ) : (
        <input type={type} placeholder={placeholder} className="mt-3 w-full bg-transparent border-b border-border py-3 text-sm font-light focus:outline-none focus:border-cinnamon transition-colors" />
      )}
    </label>
  );
}
