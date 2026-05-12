import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import heroImg from "@/assets/hero-plantation.jpg";
import leavesImg from "@/assets/tea-leaves.jpg";
import architectureImg from "@/assets/architecture.jpg";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Kuntha" },
      { name: "description", content: "Three generations of Sri Lankan tea-growers, a grandmother's garden, and the slow birth of Kuntha." },
      { property: "og:title", content: "Our Story — Kuntha" },
      { property: "og:description", content: "Three generations, a grandmother's garden, and the birth of Kuntha." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Story,
});

function Story() {
  return (
    <Layout>
      <PageHeader
        eyebrow="An Inheritance"
        title={<>A grandmother,<br /> a <em>garden</em>, a kettle.</>}
        subtitle="The slow story of how three generations of Sri Lankan tea-growers became a quiet house in Colombo."
        image={heroImg}
      />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-3xl mx-auto space-y-14 text-tea-beige/75 font-light leading-loose">
        <p className="first-letter:font-serif first-letter:text-7xl first-letter:float-left first-letter:mr-4 first-letter:leading-none first-letter:text-cinnamon">
          On the highest slope of the family estate, our grandmother kept a small
          garden of seventeen tea plants. She tended them at dawn, plucking only the
          two leaves and a bud — never more, never less.
        </p>
        <p>
          Each afternoon, she opened that small garden's pour to whoever happened to
          walk by — the village postman, the children returning from school, the
          monks from the temple down the road. She called this her hour of nothing,
          and it was the most important hour of the day.
        </p>
        <div className="image-mask aspect-[4/3] rounded-sm my-16">
          <img src={leavesImg} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <p>
          Kuntha is, in the end, the long shadow of that hour. A house built so that
          the act of being received — by tea, by a plate of garden vegetables, by a
          quiet room — might happen once again, slowly, every evening of the year.
        </p>
        <p>
          We thank the island, the monsoon, and the quiet woman who taught us that
          hospitality is the deliberate act of having nothing else to do.
        </p>
        <div className="image-mask aspect-[16/10] rounded-sm my-12">
          <img src={architectureImg} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <p className="text-center font-serif text-2xl italic text-cinnamon">— Anika & Ravi Wijesinghe</p>
      </section>
    </Layout>
  );
}
