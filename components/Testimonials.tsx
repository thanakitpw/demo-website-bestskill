import Image from "next/image";
import Reveal from "./Reveal";
import { StarIcon } from "./icons";

const FEATURED = {
  quote:
    "Doi Chang ของที่นี่เปลี่ยนเช้าวันธรรมดาให้พิเศษขึ้นจริง ๆ กลิ่นตอนเปิดถุงคือสดมาก รู้เลยว่าเพิ่งคั่ว ไม่เคยเจอร้านไหนที่บอกวันคั่วชัดขนาดนี้.",
  name: "ปุณณภา ว.",
  role: "สมาชิก Enthusiast · กรุงเทพฯ",
  avatar: "photo-1494790108377-be9c29b29330",
};

const MORE = [
  {
    quote:
      "สั่งให้คาเฟ่มา 8 เดือนแล้ว คุณภาพคงที่ทุกล็อต ทีมซัพพอร์ตแนะนำเรื่องการชงดีมาก.",
    name: "Nattapong S.",
    role: "เจ้าของคาเฟ่ · เชียงใหม่",
    avatar: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    quote:
      "ชอบที่ทุกถุงบอกวันคั่วและโน้ตการชง มือใหม่อย่างเราชงตามได้ง่าย อร่อยทุกครั้ง.",
    name: "Mira T.",
    role: "ลูกค้าประจำ · ภูเก็ต",
    avatar: "photo-1438761681033-6461ffad8d80",
  },
];

function Avatar({ id }: { id: string }) {
  return (
    <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-surface">
      <Image
        src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=80&q=70`}
        alt=""
        fill
        sizes="40px"
        className="object-cover"
      />
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            คนรักกาแฟทั่วไทย
            <br />
            ไว้วางใจเรา
          </h2>
          <p className="flex items-center gap-2 text-muted">
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </span>
            <span className="font-medium text-ink">4.9</span> · 2,400+ รีวิว
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Featured pull-quote */}
          <Reveal as="article" className="lg:col-span-7">
            <figure className="flex h-full flex-col justify-between rounded-sm bg-surface p-8 lg:p-10">
              <blockquote className="font-display text-2xl font-medium leading-snug text-ink sm:text-[1.7rem]">
                “{FEATURED.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <Avatar id={FEATURED.avatar} />
                <div className="text-sm">
                  <div className="font-medium text-ink">{FEATURED.name}</div>
                  <div className="text-muted">{FEATURED.role}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          {/* Supporting quotes */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {MORE.map((r, i) => (
              <Reveal as="article" key={r.name} delay={(i + 1) * 80}>
                <figure className="rounded-sm border border-line p-6">
                  <blockquote className="leading-relaxed text-ink/85">
                    “{r.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <Avatar id={r.avatar} />
                    <div className="text-sm">
                      <div className="font-medium text-ink">{r.name}</div>
                      <div className="text-muted">{r.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
