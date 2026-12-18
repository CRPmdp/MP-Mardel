import styles from "./ReporteCero.module.css";
import { Link } from "react-router-dom";

const BASE = import.meta.env.BASE_URL || "/";
const baseUrl = BASE.endsWith("/") ? BASE : `${BASE}/`;
const reporteImageSrc = `${baseUrl}images/reportes/sillaMDP-campañas.png`;

const ReporteCero = () => {
  return (
    <article className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.h1}>Reporte en desarrollo</h1>
        
      </header>

      <section className={styles.section}>
        <figure className={styles.imageWrapper}>
          <img
            src={reporteImageSrc}
            alt="Campaña de silla en Mar del Plata del Mapa de la Policía"
            className={styles.reporteImage}
          />
        </figure>

        <p className={styles.text}>
          Proximamente
        </p>

        <Link to="/" className={styles.instagramButton}>
          Ver mapa
        </Link>
      </section>
    </article>
  );
};

export default ReporteCero;