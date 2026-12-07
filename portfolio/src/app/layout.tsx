import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import "./game.css";
import "./studio.css";
import "./observatory.css";
import Chatbot from "@/components/Chatbot";

export const metadata: Metadata = {
  title: "Bhavin Baldota — Applied AI Engineer",
  description: "Selected systems, research, and experiments by Bhavin Baldota, Lead Software Engineer in GenAI/ML at Persistent Systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
