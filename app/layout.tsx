import "./globals.css";

export const metadata = {
  title: "Лена — Fullstack Developer",
  description: "Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
