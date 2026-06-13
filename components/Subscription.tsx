import Reveal from "./Reveal";
import { CheckIcon } from "./icons";

type Plan = {
  name: string;
  tagline: string;
  price: string;
  unit: string;
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Explorer",
    tagline: "สำหรับคนเริ่มต้น",
    price: "฿350",
    unit: "/ เดือน",
    features: [
      "เมล็ดกาแฟ 250 กรัม / เดือน",
      "เปลี่ยนชนิดได้ทุกเดือน",
      "ส่งฟรีทั่วประเทศ",
      "ยกเลิกได้ทุกเมื่อ",
    ],
  },
  {
    name: "Enthusiast",
    tagline: "ยอดนิยม",
    price: "฿620",
    unit: "/ เดือน",
    featured: true,
    features: [
      "เมล็ดกาแฟ 500 กรัม / เดือน",
      "ซิงเกิลออริจินหมุนเวียน 2 ชนิด",
      "ส่งฟรี + ของแถมทุกไตรมาส",
      "เข้าถึง micro-lot รุ่นพิเศษก่อนใคร",
      "ส่วนลด 10% เมื่อซื้อเพิ่ม",
    ],
  },
  {
    name: "Roastery",
    tagline: "คาเฟ่ / ร้านอาหาร",
    price: "ตามดีล",
    unit: "ขายส่ง",
    features: [
      "สั่งขั้นต่ำ 5 กก. / เดือน",
      "ราคาขายส่งพิเศษ",
      "ที่ปรึกษาด้านการชงโดยเฉพาะ",
      "เทรนนิ่งบาริสต้าให้ทีมงาน",
    ],
  },
];

export default function Subscription() {
  return (
    <section id="subscribe" className="scroll-mt-24 py-20 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            กาแฟสดส่งถึงบ้าน
            <br />
            ทุกเดือน ไม่ต้องสั่งซ้ำ
          </h2>
          <p className="mt-5 text-lg text-muted">
            เลือกแพ็กเกจที่ใช่ ปรับเปลี่ยนหรือหยุดได้ทุกเมื่อ ไม่มีข้อผูกมัด.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal as="article" key={plan.name} delay={i * 90}>
              <div
                className={`flex h-full flex-col rounded-sm p-7 lg:p-8 ${
                  plan.featured
                    ? "bg-primary-deep text-on-primary"
                    : "border border-line bg-bg text-ink"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold">
                    {plan.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      plan.featured
                        ? "bg-accent text-on-accent"
                        : "bg-surface text-muted"
                    }`}
                  >
                    {plan.tagline}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-semibold">
                    {plan.price}
                  </span>
                  <span
                    className={plan.featured ? "text-on-primary/70" : "text-muted"}
                  >
                    {plan.unit}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckIcon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-accent" : "text-primary"
                        }`}
                      />
                      <span
                        className={
                          plan.featured ? "text-on-primary/85" : "text-ink/80"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#lead"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition-colors ${
                    plan.featured
                      ? "bg-accent text-on-accent hover:brightness-105"
                      : "bg-primary text-on-primary hover:bg-primary-deep"
                  }`}
                >
                  {plan.name === "Roastery" ? "ติดต่อทีมขาย" : "เริ่มสมัครสมาชิก"}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
