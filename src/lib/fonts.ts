import { Inter, Lora } from "next/font/google";

/**
 * Typography pairing for the redesign:
 * - Lora (variable serif) for academic headings and statement copy.
 * - Inter (variable sans) for UI, navigation, body and forms.
 * Variable fonts keep the payload small (one file per family).
 */
export const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
