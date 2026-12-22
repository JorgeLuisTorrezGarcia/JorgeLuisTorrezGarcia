import Link from "next/link";
import { siteName } from "../lib/site";
import "./globals.css";

export default function Layout({ children }) {
  return (
    <html lang="es-BO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=DM+Sans:wght@400..700&display=swap"
        />
      </head>
      <body>
        <a className="skip-link" href="#contenido">Ir al contenido</a>
        <header className="shell site-header">
          <Link className="signature" href="/">
            <img
              className="signature-avatar"
              src="/recursos/imagenes/logotipo_simbolo_jltg.png"
              alt=""
              width="36"
              height="36"
            />
            JLTG
          </Link>
          <nav aria-label="Navegación principal">
            <Link href="/#proyectos">Proyectos</Link>
            <Link href="/#sobre-mi">Sobre mí</Link>
          </nav>
        </header>
        <main className="shell" id="contenido" tabIndex={-1}>{children}</main>
        <footer className="shell site-footer">{siteName}</footer>
      </body>
    </html>
  );
}
