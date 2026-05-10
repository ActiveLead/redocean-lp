import type { Metadata } from "next";
import { Heebo, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";

const sans = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const display = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "שיווק באוקיינוס הכחול",
  description:
    "איך לשים יד על השלל בשוק הישראלי הקטן שמוצף בכרישים — מסע שיווקי באוקיינוס הכחול.",
  openGraph: {
    title: "שיווק באוקיינוס הכחול",
    description:
      "המסע מאוקיינוס אדום מלא במתחרים אל אוקיינוס כחול שבו אתה האופציה היחידה.",
    locale: "he_IL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-abyss-950 text-white antialiased selection:bg-teal-glow/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
