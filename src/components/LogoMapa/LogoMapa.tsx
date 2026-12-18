import { Link } from "react-router-dom";

import styles from "./LogoMapa.module.css";

type Props = {
  nombreCiudad?: string;
  ocultarEnMobile: boolean; // Pasamos el 'selectedCase' como un booleano directo
};

const LogoMapa = ({ nombreCiudad, ocultarEnMobile }: Props) => {
  return (
    <Link
      to="/nosotrxs"
      className={`${styles.LogoMapa} ${ocultarEnMobile ? styles.hiddenOnMobile : ""}`}
    >
      <div className={styles.textoContainer}>
        <span className={styles.LogoTitulo}>MAPA DE LA POLICÍA</span>
        {nombreCiudad && (
          <span className={styles.LogoSubTitulo}>{nombreCiudad}</span>
        )}
      </div>
      <img className={styles.isotipo} src="/favicon.png" alt="Isotipo" />
    </Link>
  );
};

export default LogoMapa;
