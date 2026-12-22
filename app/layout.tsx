import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Bazaar",
  description: "Multi-Vendor Online Marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
