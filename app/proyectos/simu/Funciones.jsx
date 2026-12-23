import styles from "./simu.module.css";

const features = [
  {
    id: "copiloto",
    title: "SIMU, tu copiloto",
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
