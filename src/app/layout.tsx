import type { Metadata } from "next";
import "../app/globals.css";

export const metadata: Metadata = {
  title: "Chisaa Support",
  description:
    "Chisaa is a caring and entertaining Discord bot created by ZenithByte Group, supported by ModuLoad.",
  icons: {
    icon: "/app_icon/chisa.jpg",
    shortcut: "/app_icon/chisa.jpg",
    apple: "/app_icon/chisa.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}