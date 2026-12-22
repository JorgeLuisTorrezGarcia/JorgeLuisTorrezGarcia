import Link from "next/link";
import { pageMetadata, simuPath, siteName } from "../lib/site";

export const metadata = pageMetadata({
  path: "/",
  title: "Jorge Torrez · Portafolio",
  description: "Proyectos de Jorge Torrez y lo que aprendió al construirlos. Conoce SIMU, una aplicación para consultar rutas de micros en Santa Cruz, Bolivia.",
});

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="nombre">
        <div>
          <h1 id="nombre">{siteName}</h1>
          <p className="tagline">Construyo, comparto y enseño.</p>
          <p className="lead">Comparto los proyectos que desarrollo y enseño lo que aprendo al construirlos.</p>
          <a className="button" href="#proyectos">
            Ver proyectos <span aria-hidden="true">↘</span>
          </a>
        </div>
        <img
          className="hero-portrait"
          src="/recursos/imagenes/me-jt.webp"
          alt={`Retrato de ${siteName}`}
          width="1024"
          height="1024"
          fetchPriority="high"
        />
      </section>

      <section className="section" id="proyectos" aria-labelledby="proyectos-titulo">
        <h2 id="proyectos-titulo">Proyectos</h2>
        <article className="project-card">
          <div className="project-copy">
            <p className="project-name">SIMU</p>
            <h3>¿Este micro pasa por donde quiero ir?</h3>
            <p>Una aplicación web para consultar rutas de micros y planificar recorridos en Santa Cruz.</p>
            <Link className="case-link" href={simuPath}>
              Conocer SIMU <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <figure className="route-figure">
            <img
              className="route-illustration"
              src="/recursos/imagenes/ilustracion_simu.webp"
              alt="Ilustración de SIMU con un micro y rutas de transporte en un mapa."
              width="2048"
              height="2048"
              loading="lazy"
            />
          </figure>
        </article>
      </section>

      <section className="section about" id="sobre-mi" aria-labelledby="sobre-mi-titulo">
        <h2 id="sobre-mi-titulo">Sobre mí</h2>
        <p>Me gusta crear aplicaciones a partir de preguntas que surgen en mi día a día. En cada proyecto comparto qué me llevó a construirlo, qué decisiones tomé y cómo se reflejan en el resultado.</p>
      </section>
    </>
  );
}
