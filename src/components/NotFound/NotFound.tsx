import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
  return (
    <section className={styles.container} aria-label="Página no encontrada">
      <div className={styles.card}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Aun construyendo un mundo sin violencia policial</h1>
        <p className={styles.text}>
          
        </p>

        <Link to="/" className={styles.backButton}>
          Volver al mapa
        </Link>
      </div>
    </section>
  );
};

export default NotFound;