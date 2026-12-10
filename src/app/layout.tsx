import type { Metadata } from "next";
import "./styles.css";
import "./declutter.css";
import "./mobile.css";
import "./hsk.css";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";

export const metadata: Metadata = { title: "LearnChi", description: "Practical Mandarin and Filipino-Chinese Hokkien courses from beginner to advanced" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DisplayPreferencesProvider>{children}</DisplayPreferencesProvider></body></html>;
}
