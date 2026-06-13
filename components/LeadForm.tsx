"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { ArrowRight, CheckIcon } from "./icons";

const INTERESTS = [
  "ซื้อเมล็ดกาแฟปลีก",
  "สมัครสมาชิกรายเดือน",
  "ขายส่ง / คาเฟ่ (Roastery)",
  "สอบถามทั่วไป",
];

type FieldErrors = Partial<Record<"name" | "email" | "phone", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMsg, setServerMsg] = useState("");

  function validate(form: HTMLFormElement): FieldErrors {
    const data = new FormData(form);
    const next: FieldErrors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();

    if (name.length < 2) next.name = "กรุณากรอกชื่อ";
    if (!EMAIL_RE.test(email)) next.email = "กรุณากรอกอีเมลให้ถูกต้อง";
    if (phone && phone.replace(/\D/g, "").length < 9)
      next.phone = "เบอร์โทรไม่ถูกต้อง";
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fieldErrors = validate(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      const firstKey = Object.keys(fieldErrors)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMsg("");

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrors(json.errors ?? {});
        setServerMsg(json.message ?? "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        return;
      }

      setStatus("success");
      setServerMsg(json.message ?? "ขอบคุณ! เราได้รับข้อมูลของคุณแล้ว");
      form.reset();
    } catch {
      setStatus("error");
      setServerMsg("เชื่อมต่อไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    }
  }

  const inputBase =
    "w-full rounded-sm border bg-bg px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none";

  return (
    <section
      id="lead"
      className="scroll-mt-24 bg-primary-deep py-20 text-on-primary lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Pitch */}
        <Reveal className="lg:col-span-5">
          <p className="text-sm font-medium text-accent">เริ่มต้นกับเรา</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            รับกาแฟแก้วแรก
            <br />
            ในราคาพิเศษ 15%
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-on-primary/75">
            ทิ้งข้อมูลไว้ให้เรา แล้วทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง
            พร้อมโค้ดส่วนลดสำหรับออเดอร์แรกและคำแนะนำเมล็ดที่เหมาะกับคุณ.
          </p>

          <ul className="mt-8 space-y-3 text-on-primary/85">
            {[
              "ไม่มีข้อผูกมัด ยกเลิกได้ทุกเมื่อ",
              "คำแนะนำเมล็ดกาแฟเฉพาะบุคคล",
              "สิทธิ์เข้าถึง micro-lot รุ่นพิเศษก่อนใคร",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Form */}
        <Reveal className="lg:col-span-7">
          <div className="rounded-sm bg-bg p-6 text-ink sm:p-9">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[360px] flex-col items-center justify-center text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
                  <CheckIcon className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                  {serverMsg}
                </h3>
                <p className="mt-3 max-w-sm text-muted">
                  ทีมงาน RÅST จะติดต่อกลับภายใน 24 ชั่วโมง
                  ระหว่างนี้ลองดูเมล็ดกาแฟขายดีของเราได้เลย.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  ส่งข้อมูลอีกครั้ง
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  กรอกข้อมูลเพื่อรับส่วนลด
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  ช่องที่มี <span className="text-accent">*</span> จำเป็นต้องกรอก
                </p>

                {/* Honeypot */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label>
                    Company
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      ชื่อ <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="ชื่อ-นามสกุล"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      className={`${inputBase} ${
                        errors.name ? "border-red-500" : "border-line"
                      }`}
                    />
                    {errors.name && (
                      <p id="err-name" className="mt-1.5 text-sm text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      เบอร์โทร
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="08X-XXX-XXXX"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "err-phone" : undefined}
                      className={`${inputBase} ${
                        errors.phone ? "border-red-500" : "border-line"
                      }`}
                    />
                    {errors.phone && (
                      <p id="err-phone" className="mt-1.5 text-sm text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    อีเมล <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className={`${inputBase} ${
                      errors.email ? "border-red-500" : "border-line"
                    }`}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 text-sm text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="interest"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    สนใจเรื่อง
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    defaultValue={INTERESTS[0]}
                    className={`${inputBase} border-line appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23857f6e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    }}
                  >
                    {INTERESTS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    ข้อความเพิ่มเติม
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="เล่าให้เราฟังว่าคุณชอบกาแฟแบบไหน หรือมีคำถามอะไร..."
                    className={`${inputBase} border-line resize-none`}
                  />
                </div>

                {status === "error" && serverMsg && (
                  <p
                    role="alert"
                    className="mt-5 rounded-sm bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {serverMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-medium text-on-primary transition-colors hover:bg-primary-deep disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary/40 border-t-on-primary" />
                      กำลังส่ง...
                    </>
                  ) : (
                    <>
                      รับส่วนลด 15% เลย
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-muted">
                  เราเคารพความเป็นส่วนตัวของคุณ ข้อมูลจะไม่ถูกส่งต่อให้บุคคลที่สาม.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
