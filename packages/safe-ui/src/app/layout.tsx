import "./globals.css";

export const metadata = { title: "Aegis Vaults | Multisig", description: "Smart Treasury Management on Soroban" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen p-8 max-w-5xl mx-auto font-sans">{children}</body>
    </html>
  );
}