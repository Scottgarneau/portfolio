import type { Metadata } from "next";
import { Inter, Roboto, Poppins, Montserrat, Open_Sans, Lato } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const roboto = Roboto({ variable: "--font-roboto", weight: ["400", "700"], subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", weight: ["400", "600", "700"], subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", weight: ["400", "600", "700"], subsets: ["latin"] });
const openSans = Open_Sans({ variable: "--font-opensans", subsets: ["latin"] });
const lato = Lato({ variable: "--font-lato", weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Scott's Portfolio | Electrical & Software Projects",
  description: "A showcase of my electrical engineering and software development projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${roboto.variable} ${poppins.variable} ${montserrat.variable} ${openSans.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
