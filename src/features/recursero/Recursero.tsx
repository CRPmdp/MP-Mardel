import { Link } from "react-router-dom";
import Mapa from "../mapa/Mapa";
import Icons from "../../components/Iconos/Icons";
import styles from "./Recursero.module.css";

const recursosItems = [
  {
    path: "institucionales",
    icon: "institucionales",
    nombre: "Recursos Institucionales",
  },
  { path: "detencion", icon: "detencion", nombre: "Ante Detención" },
  { path: "guia", icon: "guia", nombre: "Guía Básica" },
  { path: "genero", icon: "genero", nombre: "Recursos de Género" },
  { path: "migrantes", icon: "migrantes", nombre: "Recursos para Migrantes" },
  { path: "filmar", icon: "filmar", nombre: "Cómo Filmar" },
] as const;

const Recursos = () => {
  return (
    <>
      <div className={styles.mapBlur} aria-hidden="true" />

      <section className={styles.recursosContainer} aria-label="Recursos">
        <header className={styles.titleContainer}>
          <div className={styles.headerText}>
            <h2 className={styles.title}>RECURSOS</h2>
            <p className={styles.subTitle}>
              Recomendaciones <br /> para enfrentar <br />
              la violencia policial
            </p>
            <Link to="/organizate" className={styles.organizate}>
              ORGANIZATE
            </Link>
          </div>

          <Icons
            icon="recursos"
            className={styles.headerIcon}
            iconSize="4rem"
          />
        </header>

        <nav className={styles.recursos} aria-label="Categorías de recursos">
          {recursosItems.map((recursosItem) => (
            <Link
              key={recursosItem.path}
              to={recursosItem.path}
              className={styles.recursoContainer}
            >
              <span className={styles.iconName}>{recursosItem.nombre}</span>
              <span className={styles.icon}>
                <Icons icon={recursosItem.icon} iconSize="2.2rem" />
              </span>
            </Link>
          ))}
        </nav>
      </section>

      <Mapa />
    </>
  );
};

export default Recursos;