import Image from "next/image";
import Reveal from "./Reveal";
import { ArrowRight } from "./icons";

type Product = {
  name: string;
  origin: string;
  notes: string;
  roast: string;
  price: string;
  image: string;
};

const FEATURED: Product = {
  name: "Doi Chang",
  origin: "เชียงราย, ไทย",
  notes: "ช็อกโกแลตนม · ส้มแมนดาริน · คาราเมลปลายลิ้น",
  roast: "คั่วกลาง",
  price: "฿390",
  image:
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80",
};

const PRODUCTS: Product[] = [
  {
    name: "Ethiopia Yirgacheffe",
    origin: "Yirgacheffe, เอธิโอเปีย",
    notes: "ดอกไม้ · มะนาว · ชาเอิร์ลเกรย์",
    roast: "คั่วอ่อน",
    price: "฿450",
    image:
      "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Colombia Huila",
    origin: "Huila, โคลอมเบีย",
    notes: "น้ำตาลทรายแดง · เชอร์รี · อัลมอนด์",
    roast: "คั่วกลาง-เข้ม",
    price: "฿420",
    image:
      "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "House Espresso",
    origin: "เบลนด์ 3 แหล่งปลูก",
    notes: "ดาร์กช็อกโกแลต · เฮเซลนัท · บอดี้แน่น",
    roast: "คั่วเข้ม",
    price: "฿360",
    image:
      "https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=700&q=80",
  },
];

export default function Products() {
  return (
    <section id="shop" className="scroll-mt-24 py-20 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            คอลเลกชัน
            <br />
            ประจำฤดูกาล
          </h2>
          <p className="max-w-xs text-muted">
            ทุกถุง 250 กรัม คั่วตามออเดอร์ ระบุวันคั่วและโน้ตการชงทุกถุง.
          </p>
        </Reveal>

        {/* Featured — asymmetric, larger than the rest */}
        <Reveal>
          <a
            href="#lead"
            className="group mt-12 grid items-stretch gap-0 overflow-hidden rounded-sm border border-line lg:grid-cols-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface lg:aspect-auto">
              <Image
                src={FEATURED.image}
                alt={`ถุงเมล็ดกาแฟ ${FEATURED.name}`}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">
                ขายดีอันดับ 1
              </span>
            </div>
            <div className="flex flex-col justify-center gap-4 p-7 sm:p-10">
              <div>
                <p className="text-sm text-accent">{FEATURED.roast}</p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-ink">
                  {FEATURED.name}
                </h3>
                <p className="mt-1 text-muted">{FEATURED.origin}</p>
              </div>
              <p className="text-lg leading-relaxed text-ink/80">
                {FEATURED.notes}
              </p>
              <div className="mt-2 flex items-center gap-4">
                <span className="font-display text-2xl font-semibold text-ink">
                  {FEATURED.price}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5">
                  สั่งซื้อ
                  <ArrowRight className="h-4 w-4 transition-all" />
                </span>
              </div>
            </div>
          </a>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal as="article" key={p.name} delay={i * 80} className="group">
              <a href="#lead" className="block">
                <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-surface">
                  <Image
                    src={p.image}
                    alt={`ถุงเมล็ดกาแฟ ${p.name}`}
                    fill
                    sizes="(max-width:640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {p.name}
                    </h3>
                    <span className="font-medium text-ink">{p.price}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{p.origin}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {p.notes}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#lead"
            className="group inline-flex items-center gap-2 border-b border-ink pb-1 font-medium text-ink transition-colors hover:border-accent hover:text-primary"
          >
            ดูเมล็ดกาแฟทั้งหมด 30+ ชนิด
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
