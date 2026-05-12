import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import a from "@/assets/architecture.jpg";
import b from "@/assets/tea-pour.jpg";
import c from "@/assets/dish.jpg";
import d from "@/assets/wellness.jpg";
import e from "@/assets/tea-leaves.jpg";
import f from "@/assets/botanicals.jpg";
import g from "@/assets/private-dining.jpg";
import h from "@/assets/hero-plantation.jpg";

const imgs = [
  { src: h, span: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" },
  { src: b, span: "aspect-[3/4]" },
  { src: e, span: "aspect-square" },
  { src: c, span: "aspect-[3/4]" },
  { src: a, span: "aspect-[4/5]" },
  { src: f, span: "aspect-square" },
  { src: g, span: "md:col-span-2 aspect-[16/9]" },
  { src: d, span: "aspect-[3/4]" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Kuntha" },
      { name: "description", content: "A visual journal of Kuntha — architecture, food, tea and sanctuary." },
      { property: "og:title", content: "Gallery — Kuntha" },
      { property: "og:description", content: "A visual journal of Kuntha." },
      { property: "og:image", content: h },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  return (
    <Layout>
      <PageHeader
        eyebrow="A Visual Journal"
        title={<>The house, <em>seen</em>.</>}
        subtitle="A slow-curated archive of architecture, kitchen, garden and tea."
      />
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[260px]">
          {imgs.map((im, i) => (
            <div key={i} className={`image-mask rounded-sm ${im.span} h-full overflow-hidden`}>
              <img src={im.src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
