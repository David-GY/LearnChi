import type { Metadata } from "next";
import "./styles.css";
import { DisplayPreferencesProvider } from "@/context/DisplayPreferences";

export const metadata: Metadata = { title: "Lingua Taiwan", description: "Mandarin and Taiwanese Hokkien learning" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DisplayPreferencesProvider>{children}</DisplayPreferencesProvider></body></html>;
}
