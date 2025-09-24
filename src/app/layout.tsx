// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { FaShoppingCart, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export const metadata: Metadata = {
  title: "MediConnect | Your Health, Our Priority",
  description: "Connect with trusted pharmacies, get medications delivered fast, and manage your health with our e-pharmacy platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900">
        
               {children}
              

       
      </body>
      
    </html>
  );
}
