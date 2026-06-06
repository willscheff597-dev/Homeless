import "./globals.css";

export const metadata = {
  title: "HomeLens | See Beyond the Listing",
  description: "AI-powered home intelligence for real estate buyers, agents, and investors."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
