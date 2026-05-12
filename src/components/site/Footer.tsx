import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative pt-32 pb-12 px-6 md:px-12 border-t border-border bg-warm-black">
      <div className="max-w-7xl mx-auto">
        {/* CTA banner */}
        <div className="mb-24 text-center">
          <p className="eyebrow mb-6">Visit Us</p>
          <h2 className="headline text-5xl md:text-7xl mb-10 max-w-3xl mx-auto">
            A corner of <em>Ceylon</em>,
            <br /> in Little India.
          </h2>
          <Link
            to="/reservation"
            className="inline-flex items-center gap-3 px-8 py-4 border border-cinnamon/50 text-cinnamon rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon hover:text-warm-black transition-all"
          >
            Reserve a Table <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="rule mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="font-serif text-2xl tracking-[0.28em] uppercase mb-6">Kunthaville</div>
            <p className="text-tea-beige/55 max-w-sm leading-relaxed text-sm font-light mb-8">
              Authentic Sri Lankan cuisine and Ceylon tea in the heart of Little India,
              Singapore. Halal-friendly, strictly plant-based — vegetarian and vegan.
              Wine and handcrafted cocktails are available at our bar.
            </p>
            <p className="text-sm text-tea-beige/70 font-light leading-relaxed">
              18 Veerasamy Road, Level-1<br />
              Singapore 207326
            </p>
            <p className="text-sm text-tea-beige/70 font-light leading-relaxed mt-3">
              <a href="tel:+6597725069" className="hover:text-cinnamon">+65 9772 5069</a><br />
              <a href="mailto:hello@kunthaville.sg" className="hover:text-cinnamon">hello@kunthaville.sg</a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h5 className="eyebrow mb-5">All Day Dining</h5>
            <ul className="space-y-3 text-sm text-tea-beige/70 font-light">
              <li><span className="text-tea-beige/40">Afternoon Tea</span> · 3pm – 5pm</li>
              <li><span className="text-tea-beige/40">All Day Menu</span> · Last order 9pm</li>
              <li className="text-tea-beige/50 italic">Mondays closed</li>
            </ul>
            <h5 className="eyebrow mt-8 mb-5">Visit</h5>
            <ul className="space-y-3 text-sm text-tea-beige/70 font-light">
              <li><Link to="/menu" className="hover:text-cinnamon">Menu</Link></li>
              <li><Link to="/tea-experience" className="hover:text-cinnamon">Ceylon Tea</Link></li>
              <li><Link to="/kuntha-at-home" className="hover:text-cinnamon">Kuntha at Home</Link></li>
              <li><Link to="/reservation" className="hover:text-cinnamon">Reservations</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h5 className="eyebrow mb-5">Stay Updated</h5>
            <ul className="space-y-3 text-sm text-tea-beige/70 font-light">
              <li><a href="#" className="hover:text-cinnamon">Instagram</a></li>
              <li><a href="#" className="hover:text-cinnamon">Facebook</a></li>
              <li><Link to="/contact" className="hover:text-cinnamon">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="eyebrow mb-5">Join Our Mailing List</h5>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-b border-border py-3 text-sm font-light placeholder:text-tea-beige/30 focus:outline-none focus:border-cinnamon transition-colors"
              />
              <button className="absolute right-0 bottom-3 text-tea-beige/50 hover:text-cinnamon" aria-label="Subscribe">
                →
              </button>
            </form>
            <p className="mt-3 text-[11px] text-tea-beige/40 leading-relaxed">
              Slow dispatches. Tea, menus, and stories from the kitchen.
            </p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-tea-beige/40 uppercase tracking-[0.28em]">
          <span>© {new Date().getFullYear()} Kunthaville · Singapore</span>
          <div className="flex gap-8">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
