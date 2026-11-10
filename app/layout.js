import "./globals.css";

export const metadata = {
  title: "♥ Túnel do tempo ♥",
};

export const viewport = {
  themeColor: "#080b38",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
