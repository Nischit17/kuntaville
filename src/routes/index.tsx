import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import storefront from "@/assets/storefront-marquee.jpg";
import appamImg from "@/assets/dish-appam.jpg";
import kothuImg from "@/assets/dish-kothu.jpg";
import teaBlends from "@/assets/tea-blends.jpg";
import afternoonTea from "@/assets/afternoon-tea.jpg";
import sauces from "@/assets/sauces-chutneys.jpg";
import snacks from "@/assets/dish-snacks.jpg";
import delivery from "@/assets/delivery.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kunthaville — Best Sri Lankan Restaurant in Singapore" },
      {
        name: "description",
        content:
          "Authentic Sri Lankan cuisine and Ceylon tea in the heart of Little India, Singapore. Plant-based, halal-friendly menu with a playful twist of local & Indian classics.",
      },
      { property: "og:title", content: "Kunthaville — Sri Lankan Restaurant & Tea House, Singapore" },
      { property: "og:description", content: "The taste of Ceylon in Singapore — Little India." },
      { property: "og:image", content: storefront },
      { property: "twitter:image", content: storefront },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative h-screen min-h-[760px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={storefront}
            alt="Kunthaville storefront with double striped marquee, Veerasamy Road, Little India, Singapore"
            className="w-full h-full object-cover anim-reveal"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-black/70 via-warm-black/40 to-warm-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.16_0.005_60/0.6)_100%)]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="eyebrow mb-8 anim-fade-up">Sri Lankan · Ceylon Tea · Little India, Singapore</p>
          <h1 className="headline text-[3rem] sm:text-7xl md:text-8xl lg:text-[9rem] anim-fade-up delay-1">
            Welcome to
            <br />
            <em>Kunthaville</em>
          </h1>
          <p className="mt-10 max-w-xl mx-auto text-lg text-tea-beige/75 font-light leading-relaxed anim-fade-up delay-2">
            Experience the taste of Ceylon in Singapore — bold Sri Lankan
            flavours with a playful twist of local and Indian classics.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 anim-fade-up delay-3">
            <Link to="/reservation" className="px-8 py-4 bg-cinnamon text-warm-black rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon/90 transition">
              Reserve a Table
            </Link>
            <Link to="/menu" className="px-8 py-4 border border-border rounded-full text-[10px] uppercase tracking-[0.3em] hover:border-cinnamon transition">
              View the Menu
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 anim-fade-in delay-4">
          <div className="w-px h-14 bg-gradient-to-b from-cinnamon to-transparent" />
          <span className="text-[9px] uppercase tracking-[0.32em] text-tea-beige/50">Scroll to immerse</span>
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-32 md:py-44 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <p className="eyebrow mb-6">01 — Welcome</p>
            <h2 className="headline text-4xl md:text-6xl mb-8">
              The taste of <em>Ceylon</em>,
              <br /> in Singapore.
            </h2>
            <p className="text-tea-beige/75 leading-relaxed mb-6 max-w-md font-light">
              At Kunthaville, we serve up the best of Sri Lankan cuisine right
              in the heart of Little India — with a fun twist that also celebrates
              Singaporean favourites and Indian classics.
            </p>
            <p className="text-tea-beige/55 leading-relaxed mb-10 max-w-md font-light text-sm">
              From the crispy edges of appam and our fragrant curry leaf coconut
              rice, to local icons like chicken rice and street favourites such
              as dosas and prata — our menu is all about bold flavours that
              bring people together. Whether you're vegetarian, plant-based, or
              just here for the spice kick, there's always something you'll love.
            </p>
            <Link to="/menu" className="link-underline eyebrow text-cinnamon">
              Explore the Menu
            </Link>
          </div>
          <div className="md:col-span-7">
            <div className="relative image-mask aspect-[4/5] rounded-sm">
              <img src={appamImg} alt="Sri Lankan appam with chutney" width={1024} height={1280} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute -bottom-8 -right-8 w-64 h-80 border border-cinnamon/30 -z-10 hidden md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* TEA PASSION */}
      <section className="py-24 md:py-32 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7 order-2 md:order-1 image-mask aspect-[5/4] rounded-sm">
            <img src={teaBlends} alt="Curated Ceylon tea blends" width={1600} height={1280} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-5 order-1 md:order-2">
            <p className="eyebrow mb-4">02 — Tea House</p>
            <h2 className="headline text-4xl md:text-5xl mb-8">
              Kuntha's passion <em>for Ceylon Tea</em>.
            </h2>
            <p className="text-tea-beige/75 leading-relaxed mb-6 font-light max-w-md">
              No visit to Kunthaville is complete without tea. Driven by her
              love for premium Ceylon teas, Kuntha has curated exquisite blends
              using the finest tea tips from Sri Lanka — tailored to every palate.
            </p>
            <p className="text-tea-beige/55 leading-relaxed mb-10 font-light max-w-md text-sm">
              Our Tea House mirrors the charm of Colombo's classic tea rooms —
              a warm, immersive experience where every sip tells a story of heritage.
            </p>
            <Link to="/tea-experience" className="link-underline eyebrow text-cinnamon">
              The Ceylon Collection
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="py-32 md:py-48 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <p className="eyebrow mb-8">03 — Heritage</p>
        <blockquote className="headline text-3xl md:text-5xl leading-tight mb-10">
          "Food is more than just a meal — it's a connection to <em>home</em>,
          heritage, and the stories passed down through generations."
        </blockquote>
        <p className="text-tea-beige/70 leading-relaxed font-light max-w-2xl mx-auto mb-6">
          Kunthaville is Kuntha's way of sharing Sri Lanka with the world.
          Inspired by the rich flavours, spices and traditions that shaped her
          childhood, every dish is a tribute to the land her parents once called home.
        </p>
        <p className="text-tea-beige/60 italic leading-relaxed font-light max-w-2xl mx-auto">
          "I relish all the aspects that make Sri Lanka familiar but also unique.
          It's time to share its treasures with the world — my personal homage
          to a land full of potential and the legacy that made me who I am today."
        </p>
        <div className="mt-10">
          <p className="font-serif text-2xl">Kuntha Chelvanathan</p>
          <p className="eyebrow text-tea-beige/50 mt-2">Founder & Chef Owner</p>
        </div>

        <div className="rule my-20" />

        <p className="text-tea-beige/70 leading-relaxed font-light max-w-2xl mx-auto">
          At the heart of Kunthaville's hospitality is Rita Balasurian, whose
          warmth and passion infuse every corner of our restaurant. A cherished
          member of our family, Rita has been instrumental in shaping the magic
          of Kunthaville — bringing to life treasured recipes passed down
          through generations and leading our team with grace.
        </p>
        <div className="mt-10">
          <p className="font-serif text-2xl">Rita Balasurian</p>
          <p className="eyebrow text-tea-beige/50 mt-2">Venue Manager</p>
        </div>
      </section>

      {/* DOUBLE MARQUEE FEATURE */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden">
        <img src={storefront} alt="Kunthaville's signature double marquee" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/30 to-warm-black/40" />
        <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16 max-w-3xl">
          <p className="eyebrow mb-4">Find Us</p>
          <h3 className="headline text-4xl md:text-6xl mb-4">Under the <em>double marquee</em>.</h3>
          <p className="text-tea-beige/70 max-w-md font-light">
            18 Veerasamy Road, Level-1 · Singapore 207326. Step into a corner of
            Colombo, tucked into Little India.
          </p>
        </div>
      </section>

      {/* AFTERNOON TEA + SIGNATURES */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/menu" className="group relative block image-mask aspect-[4/5] rounded-sm">
            <img src={afternoonTea} alt="Ceylonese afternoon tea spread" width={1600} height={1200} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/40 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10">
              <p className="eyebrow mb-3">Afternoon Tea · 3–5pm</p>
              <h4 className="headline text-4xl md:text-5xl">A Ceylonese ritual.</h4>
            </div>
          </Link>
          <Link to="/menu" className="group relative block image-mask aspect-[4/5] rounded-sm">
            <img src={kothuImg} alt="Sri Lankan kothu roti" width={1280} height={1600} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/40 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10">
              <p className="eyebrow mb-3">Signatures</p>
              <h4 className="headline text-4xl md:text-5xl">Bold, comforting, unforgettable.</h4>
            </div>
          </Link>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="py-24 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 image-mask aspect-square rounded-sm max-w-md">
            <img src={delivery} alt="Order Kunthaville on GrabFood" width={1280} height={1280} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">Delivery</p>
            <h3 className="headline text-4xl md:text-5xl mb-6">We're on <em>GrabFood</em>.</h3>
            <p className="text-tea-beige/70 font-light max-w-md mb-8">
              Download the app and get your favourite dishes delivered straight
              to your door. Order now and enjoy your Sri Lankan favourites at home.
            </p>
            <p className="text-sm text-tea-beige/50 italic">Scan the QR code in store to download the app to your device.</p>
          </div>
        </div>
      </section>

      {/* AT HOME */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <p className="eyebrow mb-4">Kuntha at Home</p>
            <h2 className="headline text-4xl md:text-5xl mb-6">From Kuntha's kitchen <em>to yours</em>.</h2>
            <p className="text-tea-beige/70 font-light max-w-md mb-8">
              Handcrafted Sri Lankan chutneys, sauces and spices — made using
              traditional recipes and the finest ingredients. Bring home the
              warmth, the spice and the soul of Sri Lanka.
            </p>
            <Link to="/kuntha-at-home" className="link-underline eyebrow text-cinnamon">Shop the Pantry</Link>
          </div>
          <div className="md:col-span-7 image-mask aspect-[5/4] rounded-sm">
            <img src={sauces} alt="Sri Lankan sauces and chutneys" width={1600} height={1280} loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* SEO BLOCK */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <p className="eyebrow mb-6">In Singapore</p>
        <h2 className="headline text-3xl md:text-5xl mb-10">
          The best <em>Sri Lankan restaurant</em> in Singapore.
        </h2>
        <div className="space-y-6 text-tea-beige/70 font-light leading-relaxed">
          <p>
            Craving authentic Sri Lankan food in Singapore? At Kunthaville, we
            bring you the spice, colour and joy of Sri Lanka with a playful twist.
            Our menu celebrates Sri Lankan favourites alongside local Singaporean
            classics like chicken rice and beloved Indian street staples such as
            dosas and prata.
          </p>
          <p>
            From the crispy golden edges of appam to our fragrant curry leaf
            coconut rice, every dish is crafted to be bold, comforting and
            unforgettable. Don't forget to end on a sweet note with our
            indulgent falooda, or explore our curated Ceylon tea experience —
            a little piece of Sri Lanka's heritage poured into every cup.
          </p>
          <p>
            Whether you're vegetarian, plant-based, or just here for a spice fix,
            there's always something exciting on the table. Perfect for casual
            dinners, family outings, birthday celebrations, or simply when
            you're craving authentic Sri Lankan cuisine in Singapore with a
            twist of local and Indian favourites.
          </p>
        </div>
        <div className="mt-12 image-mask rounded-sm aspect-[16/9]">
          <img src={snacks} alt="Sri Lankan snacks" width={1280} height={720} loading="lazy" className="w-full h-full object-cover" />
        </div>
      </section>
    </Layout>
  );
}
