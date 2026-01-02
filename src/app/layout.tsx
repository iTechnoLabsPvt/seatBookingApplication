import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Event Seating Map - Interactive Seat Selection",
  description: "Select your seats for the event with our interactive seating map. Choose up to 8 seats and view real-time pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
