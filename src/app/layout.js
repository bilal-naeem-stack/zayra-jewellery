import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Zayra Jewellery",
  description: "Timeless luxury gold, silver, and diamond jewellery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F5F2EB] text-[#0A2424]">
        <StoreProvider>
          <Navbar />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}