import "./globals.css";

export const metadata = {
  title: "Finance Activity Dashboard",
  description: "A simple financial activity dashboard built with Next.js"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
