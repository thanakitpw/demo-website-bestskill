"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { PlusIcon } from "./icons";

const ITEMS = [
  {
    q: "เมล็ดกาแฟคั่วมานานแค่ไหนก่อนส่ง?",
    a: "เราคั่วตามออเดอร์และจัดส่งภายใน 24–48 ชั่วโมงหลังคั่ว ทุกถุงระบุวันคั่วชัดเจน แนะนำให้ดื่มภายใน 4 สัปดาห์เพื่อรสชาติที่ดีที่สุด.",
  },
  {
    q: "มีบริการบดเมล็ดกาแฟให้ไหม?",
    a: "มีครับ เลือกระดับการบดให้เหมาะกับอุปกรณ์ได้ตอนสั่งซื้อ ตั้งแต่ดริป เฟรนช์เพรส ไปจนถึงเอสเปรสโซ แต่เราแนะนำให้ซื้อแบบเมล็ดเพื่อความสดที่สุด.",
  },
  {
    q: "ค่าจัดส่งและระยะเวลาเป็นอย่างไร?",
    a: "ส่งฟรีเมื่อสั่งครบ ฿800 ขึ้นไป ออเดอร์ทั่วไปค่าส่ง ฿50 จัดส่งถึงมือภายใน 1–3 วันทำการทั่วประเทศ.",
  },
  {
    q: "สมาชิกรายเดือนยกเลิกได้ไหม?",
    a: "ได้ทุกเมื่อ ไม่มีข้อผูกมัด ข้าม เลื่อน หรือยกเลิกรอบจัดส่งได้เองผ่านหน้าบัญชี ก่อนวันตัดรอบ 3 วัน.",
  },
  {
    q: "รับทำขายส่งสำหรับคาเฟ่หรือไม่?",
    a: "รับครับ เรามีแพ็กเกจ Roastery สำหรับร้านกาแฟและร้านอาหาร พร้อมราคาขายส่ง การเทรนบาริสต้า และที่ปรึกษาด้านการชง กรอกฟอร์มด้านบนเพื่อให้ทีมขายติดต่อกลับ.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            มีคำถาม?
            <br />
            เรามีคำตอบ
          </h2>
          <p className="mt-5 text-muted">
            ไม่เจอสิ่งที่ต้องการ? ทักหาเราที่{" "}
            <a
              href="mailto:hello@rast.coffee"
              className="border-b border-primary text-primary"
            >
              hello@rast.coffee
            </a>
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          <ul className="border-t border-line">
            {ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-ink sm:text-xl">
                      {item.q}
                    </span>
                    <PlusIcon
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
