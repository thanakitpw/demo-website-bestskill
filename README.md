# RÅST — Demo Coffee Roastery Landing Page

เว็บไซต์ตัวอย่าง (demo) สำหรับนำเสนอลูกค้า — ร้านขายเมล็ดกาแฟพิเศษ
ดีไซน์มินิมอลแนว editorial (อ้างอิงสไตล์ [impeccable.style](https://impeccable.style/))
ภาษาไทย + อังกฤษผสม

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- ฟอนต์: Fraunces (display serif, อังกฤษ) + IBM Plex Sans Thai (เนื้อหา/ไทย)
- รูปภาพจาก Unsplash ผ่าน `next/image`

## เริ่มใช้งาน

```bash
npm install
npm run dev      # เปิด http://localhost:3000
npm run build    # production build
npm start        # รัน production
```

## Sections (จากการ research landing page ที่ดีควรมี)

1. **Nav** — sticky, เปลี่ยนพื้นหลังเมื่อ scroll, มีเมนูมือถือ
2. **Hero** — headline editorial + CTA + social proof
3. **Trust bar** — logo สื่อ/รางวัล (marquee)
4. **Story** — เรื่องราวแบรนด์ + สถิติ
5. **Products** — เมล็ดกาแฟแนะนำ (การ์ดสินค้า)
6. **Features** — จุดเด่น 4 ข้อ (single-origin, คั่วสด, ส่งไว, ยั่งยืน)
7. **Process** — From Bean to Cup 4 ขั้นตอน (โทนเข้ม)
8. **Subscription** — แพ็กเกจสมาชิก 3 ระดับ
9. **Testimonials** — รีวิวลูกค้า
10. **Lead form** — แบบฟอร์มเก็บ lead (ส่วนหลักของหน้า)
11. **FAQ** — accordion
12. **Footer** — ลิงก์ + ติดต่อ + newsletter

## แบบฟอร์มเก็บ Lead

- ฟอร์มอยู่ที่ section `#lead` (ปุ่ม "สั่งซื้อ / ติดต่อ" และ CTA ต่าง ๆ ลิงก์มาที่นี่)
- Validation ทั้งฝั่ง client และ server (ชื่อ, อีเมล, เบอร์โทร) + honeypot กันบอท
- API endpoint: `POST /api/lead`

### การเก็บข้อมูล (สำคัญสำหรับ production)

ตอนนี้ลูกค้าที่กรอกฟอร์มจะถูกบันทึกลงไฟล์ **`data/leads.json`** (สำหรับ demo เท่านั้น)

> ⚠️ บน serverless/Vercel ระบบไฟล์เป็น ephemeral — ข้อมูลจะไม่คงอยู่
> **ก่อนใช้งานจริง** ให้แก้บล็อก persistence ใน [`app/api/lead/route.ts`](app/api/lead/route.ts)
> ไปเชื่อมต่อกับบริการจริง เช่น:
> - ส่งอีเมลแจ้งเตือน (Resend / SendGrid)
> - บันทึกลง CRM (HubSpot, Salesforce)
> - บันทึกลงฐานข้อมูล (Vercel Marketplace: Neon Postgres / Upstash)
> - Google Sheets / Airtable

## ปรับแต่งสำหรับลูกค้าจริง

- **สี/ฟอนต์**: แก้ที่ `@theme` ใน [`app/globals.css`](app/globals.css)
- **เนื้อหา/สินค้า**: ข้อมูลอยู่ในแต่ละ component ใน `components/`
- **รูปภาพ**: เปลี่ยน URL ใน component (หรือย้ายมาเก็บใน `/public`)
- **โลโก้/ชื่อแบรนด์**: แก้ใน `Nav.tsx`, `Footer.tsx`, `layout.tsx` (metadata)
