import Reveal from "./Reveal";

const STEPS = [
  {
    no: "01",
    title: "คัดสรรจากแหล่งปลูก",
    desc: "เดินทางไปชิมและคัดเลือกถึงไร่ เลือกเฉพาะล็อตที่ผ่าน cupping score 84 ขึ้นไป.",
  },
  {
    no: "02",
    title: "พักและบ่มเมล็ดดิบ",
    desc: "เก็บกรีนบีนในห้องคุมความชื้น ให้รสชาติเสถียรก่อนเข้าเครื่องคั่ว.",
  },
  {
    no: "03",
    title: "คั่วทีละล็อตเล็ก",
    desc: "นักคั่วออกแบบ roast profile เฉพาะตัวให้แต่ละแหล่งปลูก คั่วครั้งละไม่เกิน 5 กก.",
  },
  {
    no: "04",
    title: "แพ็กสดและจัดส่ง",
    desc: "บรรจุถุงวาล์วกันอากาศภายใน 24 ชม. หลังคั่ว ส่งถึงมือคุณใน 48 ชม.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-24 bg-primary-deep py-20 text-on-primary lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-accent">เส้นทางของเมล็ด</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            จากดอย ถึงแก้ว
            <br />
            สี่ขั้นตอนที่เราไม่ลัด
          </h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.no}
              delay={i * 90}
              className="border-t border-line-on-dark pt-5"
            >
              <span className="font-display text-2xl font-semibold text-accent">
                {s.no}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-on-primary/70">
                {s.desc}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
