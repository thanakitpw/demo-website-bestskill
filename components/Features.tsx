import Reveal from "./Reveal";
import { LeafIcon, FlameIcon, TruckIcon, MountainIcon } from "./icons";

const FEATURES = [
  {
    Icon: MountainIcon,
    title: "Single-origin คัดด้วยมือ",
    desc: "เลือกเฉพาะเมล็ดเกรดพิเศษจากไร่ที่เรารู้จักชื่อเกษตรกรทุกคน ตรวจย้อนกลับได้ทุกล็อต.",
  },
  {
    Icon: FlameIcon,
    title: "คั่วทีละล็อตเล็ก",
    desc: "คั่วสดทุกสัปดาห์ด้วยเครื่องคั่วเยอรมัน ควบคุมเส้นโค้งอุณหภูมิเองทุกถุง.",
  },
  {
    Icon: TruckIcon,
    title: "ส่งไวภายใน 48 ชม.",
    desc: "แพ็กในถุงวาล์วกันอากาศทันทีหลังคั่ว ส่งฟรีทั่วประเทศเมื่อสั่งครบ ฿800.",
  },
  {
    Icon: LeafIcon,
    title: "ยุติธรรมและยั่งยืน",
    desc: "รับซื้อตรงจากเกษตรกรในราคาที่เป็นธรรม สูงกว่าราคาตลาด บรรจุภัณฑ์รีไซเคิลได้.",
  },
];

export default function Features() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:sticky lg:top-28">
            ใส่ใจตั้งแต่
            <br />
            ต้นน้ำถึงแก้ว
          </h2>
        </Reveal>

        <dl className="lg:col-span-8">
          {FEATURES.map((f, i) => (
            <Reveal
              as="div"
              key={f.title}
              delay={i * 70}
              className="flex gap-5 border-t border-line py-7 first:border-t-0 first:pt-0 lg:gap-8"
            >
              <span className="mt-1 shrink-0 text-primary" aria-hidden="true">
                <f.Icon className="h-7 w-7" />
              </span>
              <div>
                <dt className="font-display text-xl font-semibold text-ink">
                  {f.title}
                </dt>
                <dd className="mt-1.5 max-w-md leading-relaxed text-muted">
                  {f.desc}
                </dd>
              </div>
              <span className="ml-auto hidden font-display text-sm text-line sm:block">
                0{i + 1}
              </span>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
