import Image from "next/image";
import { ArrowRight, StarIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden"
    >
      {/* Full-bleed photograph */}
      <Image
        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1920&q=80"
        alt="เมล็ดกาแฟคั่วเข้มและแก้วกาแฟบนโต๊ะไม้โทนเข้ม"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Olive-dark wash — brand-tinted, stronger on the left for text contrast */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep/95 via-primary-deep/75 to-primary-deep/25" />
      <div className="absolute inset-0 -z-10 bg-primary-deep/25" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-32 sm:px-8 lg:pt-36">
        <div className="max-w-2xl text-on-primary">
          <p className="flex items-center gap-2.5 text-sm font-medium text-accent">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            โรงคั่วกาแฟพิเศษ · เชียงใหม่
          </p>

          <h1 className="mt-5 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.9rem]">
            เริ่มต้นที่เมล็ดสีเขียว
            <br />
            จบที่<span className="text-accent">แก้วโปรด</span>ของคุณ
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-on-primary/85">
            เราคั่วเมล็ด single-origin จากไร่บนดอยทีละล็อตเล็กทุกสัปดาห์
            แล้วส่งถึงคุณภายใน 48 ชั่วโมง สดจนได้กลิ่นตั้งแต่แกะถุง.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#shop"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-on-accent transition-[filter] hover:brightness-105"
            >
              เลือกซื้อเมล็ดกาแฟ
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#subscribe"
              className="inline-flex items-center justify-center rounded-full border border-on-primary/40 px-7 py-4 text-base font-medium text-on-primary transition-colors hover:bg-on-primary/10"
            >
              สมัครสมาชิกรายเดือน
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[
                "photo-1438761681033-6461ffad8d80",
                "photo-1500648767791-00dcc994a43e",
                "photo-1494790108377-be9c29b29330",
                "photo-1507003211169-0a1dd7228f2d",
              ].map((id) => (
                <span
                  key={id}
                  className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-primary-deep"
                >
                  <Image
                    src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=80&q=70`}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div className="text-sm leading-tight">
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="mt-0.5 text-on-primary/75">
                <span className="font-medium text-on-primary">4.9/5</span>{" "}
                จากลูกค้ากว่า 2,400 รีวิว
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
