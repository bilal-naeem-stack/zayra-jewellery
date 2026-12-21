import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

export const metadata = {
  title: "Aurelia | Fine Jewellery Store",
  description: "Gold, silver, and diamond luxury jewellery collection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body  class="bg-white font-serif text-gray-900">
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}