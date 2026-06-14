import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Hiring Filter — Find Developers by Code Quality",
  description: "Analyze GitHub profiles to score developers on code quality, contribution consistency, and project complexity for smarter hiring decisions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="849098f3-bf1a-4735-9b52-43a841b65eb0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
