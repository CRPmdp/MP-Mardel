import styles from "./Reportes.module.css";
import { Link } from "react-router-dom";

const BASE = import.meta.env.BASE_URL || "/";
const baseUrl = BASE.endsWith("/") ? BASE : `${BASE}/`;
const reporteImageSrc = `${baseUrl}images/reportes/LoboPunk-Investigaciones.png`;

const reportes = [
  {
    id: 0,
    titulo: "Reportes de la violencia policial",
    fecha: "Proximamente",
    urlReporte: "/reporte-cero",
    portada: reporteImageSrc,
    partes: [
      { titulo: "El mapa de la policia: una necesidad de la ciudad [proximamente]" },
    ],
  },
];

const ReportePrincipal = ({ reporte }) => {
  const { titulo, fecha, portada, partes, urlReporte } = reporte;

  return (
    <div className={styles.principalContainer}>
      <div className={styles.textContainer}>
        <Link to={urlReporte} className={styles.linkPrincipal}>
          <h2 className={styles.tituloPrincipal}>{titulo}</h2>
          <p className={styles.fechaPrincipal}>{fecha}</p>
        </Link>

        <div className={styles.partesContainer}>
          {partes.map(({ titulo }, i) => (
            <Link
              key={i}
              to={`${urlReporte}#parte-${i + 1}`}
              className={styles.parteButton}
            >
              {titulo.trim()}
            </Link>
          ))}
        </div>
      </div>

      <Link to={urlReporte} className={styles.imagenContainer}>
        <img
          src={portada}
          alt={`Portada del ${titulo}`}
          className={styles.portada}
        />
      </Link>
    </div>
  );
};

const ReporteAnterior = ({ titulo, fecha, urlReporte }) => (
  <div className={styles.reporteAnterior}>
    <h4 className={styles.tituloAnterior}>{titulo}</h4>
    <p className={styles.fechaAnterior}>{fecha}</p>
    <a
      href={urlReporte}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.botonPdf}
    >
      Ver PDF
    </a>
  </div>
);

const Reportes = () => {
  const [principal, ...anteriores] = reportes;

  return (
    <section className={styles.reportesSection}>
      <ReportePrincipal reporte={principal} />

      <div className={styles.anterioresContainer}>
        {anteriores.map((reporte) => (
          <ReporteAnterior key={reporte.id} {...reporte} />
        ))}
      </div>
    </section>
  );
};

export default Reportes;