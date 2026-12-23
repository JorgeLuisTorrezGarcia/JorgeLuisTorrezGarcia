import Link from "next/link";
import { bnbPath, pageMetadata } from "../../../lib/site";
import styles from "./bnb.module.css";

export const metadata = pageMetadata({
  path: bnbPath,
  title: "Buscador de Normativa Boliviana (BNB) | Jorge Torrez",
  description: "Conoce BNB, un buscador experimental que combina búsqueda semántica y textual para responder preguntas sobre normas bolivianas con citas y fuentes oficiales.",
});

const appUrl = process.env.BNB_APP_URL?.trim();
const isAvailable = URL.canParse(appUrl) && /^https?:\/\//i.test(appUrl);

const features = [
  {
    id: "normas",
    title: "Normas disponibles",
    image: "1._explorar_normas_disponibles.webp",
    description: "Antes de preguntar, revisa qué leyes y códigos están cargados. La respuesta se basa en esa colección.",
  },
  {
    id: "consulta",
    title: "Preguntas y modelos",
    image: "2._consulta_inteligente_y_modelos_qwen_gemini.webp",
    description: "Escribe tu pregunta o edita una sugerencia. Elige el modelo, sigue el progreso y cancela la consulta si lo necesitas.",
    detailTitle: "¿Cuándo puedo elegir Gemini?",
    details: "Qwen se ejecuta localmente con Ollama. Si el servidor tiene configurada la clave de API de Gemini, también puedes elegir ese modelo y leer la respuesta a medida que se genera.",
  },
  {
    id: "citas",
    title: "Citas y fuentes oficiales",
    image: "3._respuesta_con_citas_y_fuente_oficial.webp",
    description: "Pulsa una cita de la respuesta para leer el artículo o la disposición completa y abrir su fuente oficial.",
  },
  {
    id: "resultados",
    title: "Hasta diez resultados",
    image: "4._explorar_hasta_10_resultados.webp",
    description: "Revisa primero los cinco resultados mejor clasificados. Si hay más, despliega el resto para comparar hasta diez textos.",
  },
  {
    id: "cambios",
    title: "Posibles cambios",
    image: "5._documentos_adjuntos_y_cambios.webp",
    description: "Consulta los documentos que mencionan posibles cambios en los artículos. Cada adjunto identifica los artículos relacionados y permite leer el pasaje y la norma completa.",
  },
  {
    id: "valoraciones",
    title: "Valoraciones voluntarias",
    image: "6._valoraci_n_y_feedback_voluntario.webp",
    description: "Valora la utilidad de la respuesta y, por separado, la pertinencia de cada resultado principal. Puedes cambiar tu valoración o iniciar otra consulta.",
  },
];

const processSteps = [
  {
    id: "versiones",
    title: "Carga y versiones de las normas",
    image: "7._ingesti_n_cli_control_de_versiones_y_markdown.webp",
    description: "Desde la terminal se validan e importan normas en Markdown. El sistema incorpora sus artículos y disposiciones, actualiza los textos que cambiaron y conserva las versiones anteriores.",
  },
  {
    id: "busqueda",
    title: "Búsqueda híbrida y citas",
    image: "8._b_squeda_h_brida_y_reranking_rrf.webp",
    description: "PostgreSQL busca por significado y por palabras clave. La fusión de rangos recíprocos (RRF) combina las dos clasificaciones. El modelo recibe los cinco primeros resultados de la lista combinada.",
    detailTitle: "Cómo se verifican las citas",
    details: "Ollama calcula una sola representación vectorial por pregunta. El servidor recupera hasta diez resultados semánticos y diez híbridos, comprueba que las citas apunten a las fuentes seleccionadas y registra la consulta filtrada y las fuentes utilizadas. Si falta evidencia, puede indicarlo en la respuesta.",
  },
];

function FeatureCard({ feature }) {
  const { id, title, image, description, detailTitle, details } = feature;
  return (
    <article id={id} className={styles.card}>
      <img src={`/rag_juridico/funciones/${image}`} width="1200" height="896" loading="lazy" alt="" />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        {details && (
          <details>
            <summary>{detailTitle}</summary>
            <p>{details}</p>
          </details>
        )}
      </div>
    </article>
  );
}

export default function Bnb() {
  return (
    <article className={styles.landing}>
      <Link className={styles.back} href="/#proyectos">← Volver a proyectos</Link>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>BNB · Proyecto experimental</p>
          <h1>Buscador de <span>Normativa Boliviana</span></h1>
          <p className={styles.lead}>Pregunta en español y comprueba la respuesta en los artículos que la respaldan.</p>
          <ul className={styles.shortcuts}>
            <li>
              <a href="#citas">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 21a2 2 0 0 1 0-4h15V3H5a2 2 0 0 0-2 2v14m2 2h15m-2-4v4M8 8h7m-7 4h5" /></svg>
                Respuestas con citas y fuentes oficiales
              </a>
            </li>
            <li>
              <a href="#busqueda">
                <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
                Búsqueda semántica y por palabras clave
              </a>
            </li>
            <li>
              <a href="#valoraciones">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 2 3.1 6.4 7 1-5.1 5 1.2 7L12 18l-6.2 3.4 1.2-7-5.1-5 7-1Z" /></svg>
                Valoración de respuestas y resultados
              </a>
            </li>
          </ul>
          <div className={styles.actions}>
            {isAvailable ? (
              <a className={styles.launch} href={appUrl}>Abrir BNB <span aria-hidden="true">↗</span></a>
            ) : (
              <button className={styles.launch} type="button" disabled>Abrir BNB · Próximamente</button>
            )}
            <a href="#funciones">Ver funciones <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className={styles.art}>
          <img src="/rag_juridico/header-rag-juridico.webp" alt="" width="2048" height="1152" fetchPriority="high" />
        </div>
      </header>

      <section className={styles.section} id="funciones" aria-labelledby="funciones-titulo">
        <h2 id="funciones-titulo">Qué puedes hacer con BNB</h2>
        <div className={styles.grid}>
          {features.map((feature) => <FeatureCard key={feature.id} feature={feature} />)}
        </div>
      </section>

      <section className={styles.section} id="proceso" aria-labelledby="proceso-titulo">
        <h2 id="proceso-titulo">Cómo funciona el buscador</h2>
        <p className={styles.explanation}>BNB usa generación aumentada por recuperación (RAG). Para cada pregunta, primero busca los textos relevantes y después los entrega al modelo para redactar la respuesta.</p>
        <div className={styles.process}>
          {processSteps.map((feature) => <FeatureCard key={feature.id} feature={feature} />)}
        </div>
      </section>
    </article>
  );
}
