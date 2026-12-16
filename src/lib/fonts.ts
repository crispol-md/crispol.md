import { Inter, JetBrains_Mono, Onest } from "next/font/google";

const onest = Onest({
  subsets: ["cyrillic", "latin"],
  weight: "variable",
  variable: "--font-onest",
  display: "swap",
});

const inter = Inter({
  preload: false,
  subsets: ["cyrillic", "latin"],
  weight: "variable",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  weight: "variable",
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const fontVariablesClassName = `${onest.variable} ${inter.variable} ${jetbrainsMono.variable}`;
