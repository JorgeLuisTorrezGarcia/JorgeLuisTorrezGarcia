import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { pageMetadata, simuPath } from "../../../lib/site";
import Funciones, { AccesosFunciones } from "./Funciones";
import styles from "./simu.module.css";

const routeVideo = "/simu/recorrido.mp4";
const updates = [];

export const metadata = pageMetadata({
  path: simuPath,
  title: "SIMU · Rutas de micros en Santa Cruz | Jorge Torrez",
  description: "Conoce SIMU, una aplicación para consultar rutas de micros en Santa Cruz. Planifica viajes, consulta al copiloto y explora lugares cercanos.",
});

export default function Simu() {
  const publicDirectory = join(process.cwd(), "public");
  const hasRouteVideo = existsSync(join(publicDirectory, routeVideo));

  return (
    <article className={styles.landing}>
      <Link className={styles.backLink} href="/#proyectos">← Proyectos de Jorge Torrez</Link>

      <header className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.location}>Aplicación web de navegación · Santa Cruz de la Sierra</p>
          <h1>
            <span className={styles.productName}>SIMU <span>SCZ</span></span>
            Sistema Interactivo de Movilidad Urbana
          </h1>
          <p className={styles.tagline}>Tu copiloto de micros y rutas en Santa Cruz</p>
          <AccesosFunciones />
          <div className={styles.actions}>
            <a className={styles.primary} href="https://simu.jorgetorrez.me/">Abrir SIMU <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="https://rutas-micros-santa-cruz.pages.dev/">Acceso alternativo <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img
          className={styles.illustration}
          src="/recursos/imagenes/ilustracion_simu.webp"
          alt="La mascota de SIMU muestra un mapa de rutas junto a un micro cruceño."
          width="2048"
          height="2048"
          fetchPriority="high"
        />
      </header>

      <nav className={styles.contents} aria-label="Contenido de SIMU">
        <a href="#funciones">Funciones</a>
        {updates.length > 0 && <a href="#actualizaciones">Actualizaciones</a>}
        <a href="#como-lo-construi">Cómo lo construí</a>
      </nav>

      <section className={styles.section} id="funciones" aria-labelledby="funciones-titulo">
        <Funciones />
        {hasRouteVideo && (
          <figure className={styles.media}>
            <video controls preload="none" src={routeVideo} aria-label="Recorrido 3D exportado desde SIMU" />
            <figcaption>Ejemplo de un recorrido 3D exportado desde SIMU.</figcaption>
          </figure>
        )}
      </section>

      {updates.length > 0 && (
        <section className={styles.section} id="actualizaciones" aria-labelledby="actualizaciones-titulo">
          <h2 id="actualizaciones-titulo">Actualizaciones</h2>
          <ul className={styles.updates}>
            {updates.map(({ date, label, title, description }) => (
              <li key={date + title}>
                <time dateTime={date}>{label}</time>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.section} id="como-lo-construi" aria-labelledby="historia-titulo">
        <h2 id="historia-titulo">Cómo construí SIMU</h2>
        <p>«¿Este micro pasa por donde quiero ir?» Me tocaba hacer esa pregunta varias veces porque desconocía por dónde pasaban muchas líneas. Construí SIMU para ayudar a quienes tuvieran la misma duda.</p>
        <ul className={styles.decisions}>
          <li><strong>Empecé por los recorridos.</strong> Quería resolver la duda antes de subir. Ver por dónde pasa una línea ayuda a compararla con el lugar al que uno quiere llegar.</li>
          <li><strong>Guardé lugares con sus coordenadas.</strong> Así pude incorporar un copiloto que permite preguntar por nombres conocidos, como «la Gabriel», y mostrar el resultado en el mapa.</li>
          <li><strong>Hice descargable el recorrido 3D.</strong> Quería que la animación también sirviera fuera de la aplicación. Por ejemplo, una tienda puede compartir el video para indicarles a sus clientes cómo llegar.</li>
        </ul>
      </section>
    </article>
  );
}
