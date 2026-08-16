import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const pogonia = localFont({
  src: [
    {
      path: "../../public/fonts/pogonia-thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-extralight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-extrabold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/pogonia-black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-pogonia",
});

const pogoniaMono = localFont({
  src: "../../public/fonts/pogonia-medium.ttf",
  variable: "--font-pogonia-mono",
});


export const metadata: Metadata = {
  title: "Noted",
  description: "Modern Note Taking SaaS",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pogonia.variable} ${pogoniaMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
