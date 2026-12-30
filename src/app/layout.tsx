import type { Metadata } from "next";
import { Alexandria, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

// خط الاسم العربي
const alexandria = Alexandria({
  variable: "--font-alexandria",
  weight: "400",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "Prof Hamdy Badawy",
  description:
    "Prof. Hamdy Badawy is a consultant in obstetrics, gynecology and infertility in Nouakchott, Mauritania, with a doctorate from Al-Azhar University.",
  // الصورة اللي بتظهر لما حد يبعت لينك الموقع على WhatsApp أو Facebook
  openGraph: {
    images: [
      {
        url: "/prof-hamdy-share.jpg",
        width: 1200,
        height: 630,
        alt: "Prof. Hamdy Badawy, consultant in obstetrics and gynecology",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${schibsted.variable} ${alexandria.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-coral selection:text-petrol">{children}</body>
    </html>
  );
}
