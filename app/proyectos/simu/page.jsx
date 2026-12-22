import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { pageMetadata, simuPath } from "../../../lib/site";
import styles from "./simu.module.css";

const navigationImages = ["/simu/navegacion.webp", "/simu/navegacion.png"];
const routeVideo = "/simu/recorrido.mp4";
const appUrl = process.env.SIMU_APP_URL?.trim();
const updates = [];

const features = [
  {
    id: "rutas",
    title: "Rutas de micros",
    icon: "M6 17h12a2 2 0 0 0 2-2V6c0-2-2-3-8-3S4 4 4 6v9a2 2 0 0 0 2 2Zm-2-6h16M7 17l-2 4m12-4 2 4M8 14h.5m7 0h.5",
    description: "Consulta por dónde pasa una línea antes de subir y comprueba si te acerca a tu destino.",
  },
  {
    id: "navegacion",
    title: "Navegación paso a paso",
    shortTitle: "Transbordos",
    icon: "M3 10V8a2 2 0 0 1 2-2h15m-3-3 3 3-3 3m4 5v2a2 2 0 0 1-2 2H4m3-3-3 3 3 3",
    description: "Indica el origen y el destino. El mapa muestra los tramos a pie, las líneas de micro y los puntos de transbordo.",
  },
  {
    id: "copiloto",
    title: "Copiloto con IA",
    icon: "M12 3v3M5 6h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-3a2 2 0 0 1-1-2V8a2 2 0 0 1 2-2Zm4 5v1m6-1v1m-5 3h4",
    description: "Pregunta por un lugar con el nombre que usas habitualmente. SIMU muestra el recorrido directamente en el mapa.",
  },
  {
    id: "recorrido",
    title: "Recorridos 3D",
    icon: "m12 2 9 5v10l-9 5-9-5V7Zm0 20V12m-9-5 9 5 9-5",
    description: "Anima un trayecto entre dos puntos y descarga el video para mostrar cómo llegar.",
  },
];

export const metadata = pageMetadata({
  path: simuPath,
  title: "SIMU · Rutas de micros en Santa Cruz | Jorge Torrez",
  description: "Conoce SIMU, una aplicación para consultar rutas de micros en Santa Cruz. Aprende a planificar un viaje, preguntar al copiloto con IA y exportar recorridos 3D.",
});

export default function Simu() {
  const publicDirectory = join(process.cwd(), "public");
  const navigationImage = navigationImages.find((path) => existsSync(join(publicDirectory, path)));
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
          <ul className={styles.shortcuts}>
            {features.map(({ id, title, shortTitle, icon }) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"
                    fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                  {shortTitle ?? title}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            {appUrl && <a className={styles.primary} href={appUrl}>Abrir SIMU</a>}
            <a className={appUrl ? styles.secondary : styles.primary} href="#guia">Ver guía de uso</a>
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
        <a href="#guia">Guía de uso</a>
        {updates.length > 0 && <a href="#actualizaciones">Actualizaciones</a>}
        <a href="#como-lo-construi">Cómo lo construí</a>
      </nav>

      <section className={styles.section} id="funciones" aria-labelledby="funciones-titulo">
        <h2 id="funciones-titulo">Qué puedes hacer con SIMU</h2>
        <div className={styles.features}>
          {features.map(({ id, title, description }) => (
            <div className={styles.feature} key={id} id={id}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        {hasRouteVideo && (
          <figure className={styles.media}>
            <video controls preload="none" src={routeVideo} aria-label="Recorrido 3D exportado desde SIMU" />
            <figcaption>Ejemplo de un recorrido 3D exportado desde SIMU.</figcaption>
          </figure>
        )}
      </section>

      <section className={styles.section} id="guia" aria-labelledby="guia-titulo">
        <h2 id="guia-titulo">Cómo planificar un viaje</h2>
        <ol className={styles.steps}>
          <li>Abre <strong>Navegación</strong> e indica desde dónde sales y adónde quieres ir.</li>
          <li>Revisa las opciones del mapa. Fíjate en cuánto debes caminar y si necesitas cambiar de micro.</li>
          <li>Elige un recorrido y sigue el itinerario paso a paso. Si quieres verlo en movimiento, abre <strong>Animación 3D de Navegación</strong>.</li>
        </ol>
        <p>También puedes empezar con una pregunta al copiloto.</p>
        <blockquote className={styles.question}>¿Qué micro me lleva de mi ubicación a la Gabriel?</blockquote>
        {navigationImage && (
          <figure className={styles.media}>
            <img
              src={navigationImage}
              alt="Mapa de SIMU con un itinerario de la Gabriel al Ventura Mall y un transbordo de la línea 3 a la 82."
              loading="lazy"
            />
            <figcaption>Otra consulta en SIMU, de la Gabriel al Ventura Mall.</figcaption>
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
