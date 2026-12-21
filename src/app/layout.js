import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle"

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
