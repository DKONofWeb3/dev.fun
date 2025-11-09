import "./globals.css";

export const metadata = { title: "dev.fun – desktop redesign prototype" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* prevent page-level horizontal scroll */}
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
