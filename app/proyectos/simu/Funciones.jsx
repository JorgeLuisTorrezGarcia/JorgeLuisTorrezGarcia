import styles from "./simu.module.css";

const features = [
  {
    id: "copiloto",
    title: "SIMU, tu copiloto",
    shortTitle: "Copiloto",
    icon: "M12 3v3M5 6h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-3a2 2 0 0 1-1-2V8a2 2 0 0 1 2-2Zm4 5v1m6-1v1m-5 3h4",
    image: "copiloto",
    alt: "El copiloto propone una acción en el chat y muestra el botón Ejecutar.",
    summary: <>Pregunta qué micro tomar, consulta qué líneas pasan cerca o pide una alarma de bajada. Revisa la propuesta de SIMU y pulsa <strong>Ejecutar</strong> para aplicarla en el mapa.</>,
    details: (
      <>
        <p>Prueba con «¿Qué micro me lleva de la Gabriel al Ventura Mall?» o «Avísame cuando esté cerca de la plaza».</p>
        <p>También puedes explorar lugares, destacar una línea o consultar su recorrido. Si el servicio de IA no está disponible, el asistente local puede resolver varias de estas consultas.</p>
      </>
    ),
  },
  {
    id: "rutas",
    title: "Líneas",
    icon: "M6 17h12a2 2 0 0 0 2-2V6c0-2-2-3-8-3S4 4 4 6v9a2 2 0 0 0 2 2Zm-2-6h16M7 17l-2 4m12-4 2 4M8 14h.5m7 0h.5",
    image: "lineas",
    alt: "La ficha de la línea 115 distingue la ida (S1) de la vuelta (S2).",
    summary: "Busca una línea por número o nombre y compara sus recorridos de ida (S1) y vuelta (S2) en el mapa.",
    details: (
      <>
        <p>Las líneas aparecen en orden ascendente. Selecciona una para destacarla, centrar el mapa o mostrar y ocultar sus recorridos.</p>
        <p>Puedes reportar cambios y desvíos. Si inicias sesión, también puedes guardar tus líneas favoritas.</p>
      </>
    ),
  },
  {
    id: "cerca",
    title: "Cerca",
    icon: "M12 2v3m0 14v3M2 12h3m14 0h3M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    image: "cerca",
    alt: "Un círculo delimita la búsqueda de micros alrededor de un punto del mapa.",
    summary: "Marca un punto o usa Mi GPS para ver qué micros pasan cerca y cuánto caminarías hasta cada recorrido.",
    details: (
      <>
        <p>Elige un radio sugerido o ajústalo con el control. Las distancias a pie son aproximadas. <strong>Mi GPS</strong> requiere permiso de ubicación.</p>
        <p>Toca un resultado para destacar la línea. También puedes usar el punto como origen <strong>A</strong> o destino <strong>B</strong> de un viaje.</p>
      </>
    ),
  },
  {
    id: "navegacion",
    title: "Navegación",
    icon: "M3 10 21 3l-7 18-3-8-8-3Z",
    image: "navegacion",
    alt: "Un itinerario de A a B con transbordo y la opción de descargar la animación 3D.",
    summary: "Compara rutas a pie, en micro directo o con transbordo. Sigue el itinerario paso a paso o descarga un video 3D del viaje.",
    details: (
      <>
        <p>Marca <strong>A</strong> y <strong>B</strong> en el mapa, usa un punto de <strong>Cerca</strong> o sal desde tu ubicación. Puedes invertir el trayecto, guardar un viaje favorito o informar de un problema. La alarma de bajada necesita permiso de ubicación.</p>
        <h4 id="recorrido">Animación 3D de Navegación</h4>
        <p>Abre una ruta y sigue con la cámara los tramos a pie y en micro. Elige la orientación vertical u horizontal y la calidad. Según tu navegador, descargarás un MP4 o WebM que puedes editar en CapCut para mostrar cómo llegar.</p>
      </>
    ),
  },
  {
    id: "lugares",
    title: "Lugares",
    icon: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    image: "lugares",
    alt: "El mapa muestra una catedral, un mercado, una plaza y la opción Nuevo Lugar.",
    summary: "Busca sitios por nombre o categoría. Desde la ficha de un lugar puedes planificar una ruta o consultar los micros cercanos.",
    details: (
      <>
        <p>Para agregar un sitio, inicia sesión con Google y elige <strong>Nuevo</strong>. Indica el nombre y la categoría, y ubícalo en el mapa o con el GPS. La dirección y la descripción son opcionales.</p>
        <p>Guárdalo como privado o proponlo a la comunidad. Las propuestas públicas pueden pasar por revisión.</p>
      </>
    ),
  },
  {
    id: "denunciar",
    title: "Denunciar",
    icon: "M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v4m0 4h.01",
    image: "denunciar",
    alt: "Formulario de reporte de un incidente en una línea de micro.",
    summary: "Reporta un incidente de transporte sin iniciar sesión. Tú decides si incluyes la ubicación del hecho.",
    details: (
      <>
        <p>Indica la línea, el tipo de incidente, la fecha y la hora. Describe lo ocurrido sin incluir nombres ni datos personales. El personal autorizado revisará el reporte.</p>
        <p>Si los conoces, añade el número interno, el sentido, un cruce o una parada y, en caso de cobro excesivo, el monto. Puedes marcar la ubicación en el mapa o usar el GPS.</p>
      </>
    ),
  },
  {
    id: "feedback",
    title: "Feedback",
    icon: "M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2Zm3 5h8m-8 4h5",
    image: "feedback",
    alt: "Una valoración con estrellas y opciones para proponer mejoras o reportar problemas.",
    summary: "Sugiere mejoras, califica la precisión de los datos o avisa de un problema con la app, una línea, un viaje o un lugar.",
    details: (
      <>
        <p>Elige el tema y la categoría, describe lo que encontraste o propones y añade una referencia si ayuda a identificarlo.</p>
        <p>Puedes enviar comentarios sin iniciar sesión. Si ya entraste en tu cuenta, el comentario puede asociarse a ella para facilitar el seguimiento.</p>
      </>
    ),
  },
];

export function AccesosFunciones() {
  return (
    <ul className={styles.shortcuts} aria-label="Funciones de SIMU">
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
  );
}

export default function Funciones() {
  return (
    <>
      <h2 id="funciones-titulo" className={styles.featureTitle}>Qué puedes hacer con <span>SIMU</span></h2>
      <div className={styles.features}>
        {features.map(({ id, title, image, alt, summary, details }) => (
          <article key={id} id={id} className={styles.feature} aria-labelledby={`${id}-titulo`}>
            <img src={`/simu/funciones/${image}.webp`} alt={alt} width="1200" height="896" loading="lazy" />
            <div className={styles.featureBody}>
              <h3 id={`${id}-titulo`}>{title}</h3>
              <p>{summary}</p>
              <details>
                <summary id={`${id}-control`} aria-labelledby={`${id}-control ${id}-titulo`}>
                  <span>Ver detalles</span>
                  <span>Ocultar detalles</span>
                </summary>
                {details}
              </details>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
