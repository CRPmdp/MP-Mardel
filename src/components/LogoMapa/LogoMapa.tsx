import { Link } from "react-router-dom";

import styles from "./LogoMapa.module.css";

type Props = {
  ocultarEnMobile: boolean; // Pasamos el 'selectedCase' como un booleano directo
};

const LogoMapa = ({ ocultarEnMobile }: Props) => {
  return (
    <Link
      to="/nosotrxs"
      className={`${styles.LogoMapa} ${ocultarEnMobile ? styles.hiddenOnMobile : ""}`}
    >
      <img
        className={styles.isotipo}
        src={`${import.meta.env.BASE_URL}favicon.png`}
        alt="Isotipo"
      />
    </Link>
  );
};

export default LogoMapa;
