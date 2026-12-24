import localFont from "next/font/local";
import Header from "@/shared/components/layout/Header";
import Nav from "@/shared/components/layout/Nav";
import FooterReveal from "@/shared/components/layout/FooterReveal";
import Footer from "@/shared/components/layout/Footer";
import FooterSwitch from "@/shared/components/layout/FooterSwitch";
import TouchHover from "@/shared/components/layout/TouchHover";
import Cursor from "@/shared/components/layout/Cursor";
import { site } from "@/shared/config/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
});
const rubik = localFont({
  src: "../../node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2",
  variable: "--font-rubik",
});

const poppins = localFont({
  src: [
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--ff-poppins",
});
const nunito = localFont({
  src: "../../node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
  variable: "--ff-nunito",
});
const roboto = localFont({
  src: [
    { path: "../../node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/roboto/files/roboto-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--ff-roboto",
});

export const metadata = {
  title: site.name,
  description: `${site.name}: distributors and dealers of construction chemicals in Pune.`,
  icons: { icon: "/images/logo-mark.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${rubik.variable} ${poppins.variable} ${nunito.variable} ${roboto.variable}`}>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
        <div className="relative isolate">
          <div id="pxl-main" className="bg-white">
            <Header />
            <Nav />
            <div id="content">{children}</div>
          </div>
          <FooterReveal><FooterSwitch><Footer /></FooterSwitch></FooterReveal>
        <Cursor />
        <TouchHover />
        </div>
      </body>
    </html>
  );
}
