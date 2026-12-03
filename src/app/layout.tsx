import type { Metadata } from "next";
import "./styles.css";
import "./auth.css";
import "./home.css";

export const metadata: Metadata = {
  title: "MEME MACHINE — Turn memes into machines",
  description: "Build original software inspired by memes and internet culture.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
