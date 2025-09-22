import { Inter, Syne } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/ui/navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
});

// export const metadata = {
//   title: "Harjo Food",
//   description: "Landing page for Harjo Food",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${syne.className} ${inter.className} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
