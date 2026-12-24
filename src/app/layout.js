import "bootstrap/dist/css/bootstrap.min.css";
import "./global.css";

export const metadata = {
  title: "noria",
  description: "soutient et aide morale",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" >
      <body>{children}</body>
    </html>
  );
}
