import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Joshua Hotama — Full-Stack Developer",
  description:
    "Interactive 3D daylight portfolio of Joshua Hotama, Full-Stack Software Developer based in Tangerang. Explore web systems, UI/UX work, CV preview, and portfolio deck.",
  icons: {
    icon: "/assets/img/logoHtml.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} scroll-smooth`}>
      <body className="font-sans min-h-screen bg-[#f6f4ee] text-[#141c2f] antialiased flex flex-col selection:bg-[#2f5df5]/15 selection:text-[#141c2f]">
        {children}
      </body>
    </html>
  );
}
