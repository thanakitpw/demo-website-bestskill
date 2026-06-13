import Image from "next/image";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="scroll-mt-24 py-20 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="grid grid-cols-5 grid-rows-5 gap-3">
            <div className="relative col-span-3 row-span-5 overflow-hidden rounded-sm bg-surface">
              <Image
                src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?auto=format&fit=crop&w=700&q=80"
                alt="เกษตรกรกำลังเก็บเชอร์รีกาแฟสุกแดงด้วยมือบนดอย"
                fill
                sizes="(max-width:1024px) 60vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-sm bg-surface">
              <Image
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=500&q=80"
                alt="เมล็ดกาแฟกำลังหมุนวนในเครื่องคั่ว"
                fill
                sizes="(max-width:1024px) 40vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 row-span-2 flex flex-col justify-center rounded-sm bg-primary-deep p-5 text-on-primary">
              <p className="font-display text-4xl font-semibold leading-none">
                ’19
              </p>
              <p className="mt-2 text-sm text-on-primary/75">
                ปีที่เราคั่วถุงแรก
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              เรารู้จักชื่อ
              <br />
              เกษตรกรทุกคน
              <br />
              ที่ปลูกกาแฟให้เรา
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-ink/75">
              RÅST เริ่มจากความเชื่อง่าย ๆ ว่ากาแฟที่ดีไม่ควรเดินทางไกลจากมือ
              เกษตรกรถึงแก้วของคุณนานเกินไป เราทำงานใกล้ชิดกับไร่เล็กบนดอยทาง
              ภาคเหนือ คัดเฉพาะเมล็ดที่สุกได้ที่ แล้วคั่วทีละล็อตเล็กเพื่อดึงรสชาติ
              แท้ของแต่ละแหล่งปลูกออกมา.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              ทุกถุงระบุวันคั่วชัดเจน เพราะเราอยากให้คุณดื่มกาแฟในช่วงที่อร่อย
              ที่สุด ไม่ใช่กาแฟที่ค้างบนชั้นวางมาหลายเดือน.
            </p>

            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 text-sm">
              <div className="flex items-baseline gap-2">
                <dt className="font-display text-lg font-semibold text-ink">12</dt>
                <dd className="text-muted">ไร่พันธมิตรบนดอย</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="font-display text-lg font-semibold text-ink">
                  8 ปี
                </dt>
                <dd className="text-muted">ประสบการณ์คั่ว</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="font-display text-lg font-semibold text-ink">
                  84+
                </dt>
                <dd className="text-muted">cupping score ขั้นต่ำ</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
