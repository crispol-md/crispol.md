import { Inter, JetBrains_Mono, Onest } from "next/font/google";

const onest = Onest({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
  display: "swap",
});

const inter = Inter({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const fontVariablesClassName = `${onest.variable} ${inter.variable} ${jetbrainsMono.variable}`;
