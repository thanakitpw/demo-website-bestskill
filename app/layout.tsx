import type { Metadata } from "next";
import { Bricolage_Grotesque, Anuphan } from "next/font/google";
import "./globals.css";

// Display headings (Latin). Characterful grotesque — not on impeccable's reflex-reject list.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

// Body + UI + all Thai text. Clean modern Thai/Latin sans (Cadson Demak).
const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-anuphan",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RÅST · โรงคั่วกาแฟพิเศษ | Specialty Coffee Roastery",
  description:
    "เมล็ดกาแฟ single-origin คั่วสดทุกสัปดาห์ ส่งตรงจากโรงคั่วถึงหน้าบ้านคุณภายใน 48 ชั่วโมง. Freshly roasted specialty coffee beans, delivered.",
  openGraph: {
    title: "RÅST · โรงคั่วกาแฟพิเศษ",
    description:
      "เมล็ดกาแฟ single-origin คั่วสดทุกสัปดาห์ ส่งตรงจากโรงคั่วถึงหน้าบ้านคุณ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${bricolage.variable} ${anuphan.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
