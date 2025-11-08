import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Neuro-Symbolic CARS Blueprint",
  description:
    "High-level blueprint for integrating compositional generalization into neuro-symbolic contextual awareness recommender systems."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-ink antialiased">
        <main className="mx-auto max-w-5xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
