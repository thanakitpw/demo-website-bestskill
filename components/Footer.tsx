import { ArrowRight } from "./icons";

const COLS = [
  {
    title: "ร้านค้า",
    links: ["เมล็ดกาแฟทั้งหมด", "ซิงเกิลออริจิน", "เบลนด์", "อุปกรณ์ชง", "บัตรของขวัญ"],
  },
  {
    title: "เกี่ยวกับ",
    links: ["เรื่องราวของเรา", "ไร่พันธมิตร", "ความยั่งยืน", "บล็อก", "ร่วมงานกับเรา"],
  },
  {
    title: "ช่วยเหลือ",
    links: ["วิธีชงกาแฟ", "การจัดส่ง", "คืนสินค้า", "ติดต่อเรา", "FAQ"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <a
              href="#top"
              className="font-display text-2xl font-semibold tracking-tight text-ink"
            >
              RÅST<span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              โรงคั่วกาแฟพิเศษ คั่วสดทีละล็อตเล็ก ส่งตรงจากดอยถึงแก้วของคุณ.
            </p>

            <form className="mt-6 flex max-w-sm items-center gap-2" action="#lead">
              <label htmlFor="footer-email" className="sr-only">
                อีเมลสำหรับรับข่าวสาร
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="อีเมลของคุณ"
                className="w-full rounded-full border border-line bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                aria-label="สมัครรับข่าวสาร"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-on-primary transition-colors hover:bg-primary-deep"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {COLS.map((col) => (
            <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
              <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-ink">ติดต่อ</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href="mailto:hello@rast.coffee"
                  className="transition-colors hover:text-primary"
                >
                  hello@rast.coffee
                </a>
              </li>
              <li>
                <a
                  href="tel:+6620000000"
                  className="transition-colors hover:text-primary"
                >
                  02-000-0000
                </a>
              </li>
              <li className="pt-2">
                ถนนนิมมานเหมินท์
                <br />
                เชียงใหม่ 50200
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 RÅST Coffee Roasters · เว็บไซต์ตัวอย่าง (Demo)</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-primary">
              นโยบายความเป็นส่วนตัว
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              ข้อกำหนดการใช้งาน
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
