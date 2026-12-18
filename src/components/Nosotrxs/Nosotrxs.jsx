import styles from "./Nosotrxs.module.css";
import Logos from "../Logos/Logos";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { APP_VERSION } from "../../config/version";

const BASE = import.meta.env.BASE_URL || "/MP-Mardel/";
const baseUrl = BASE.endsWith("/") ? BASE : `${BASE}/`;


const listaDeLogos = [
  {
    image: `${baseUrl}logos/crp-mardel.png`,
    link: "https://www.instagram.com/correpimdp/",
    name: "CRP Mar del Plata",
  },
  {
    image: `${baseUrl}logos/Logo CNBR.png`,
    link: "https://www.instagram.com/justicia.por.brandon.romero",
    name: "Centro Cultural América Libre",
  },
  {
    image: `${baseUrl}logos/Poderosa.Blanco.png`,
    link: "https://www.instagram.com/centroculturalramonamedina/",
    name: "La Poderosa",
  },
  {
    image: `${baseUrl}logos/PatriaGrande.png`,
    link: "https://www.instagram.com/patriagrandemdp",
    name: "Patria Grande",
  },
  {
    image: `${baseUrl}logos/AmericaLibre.png`,
    link: "https://www.instagram.com/ccamericalibre",
    name: "Centro Cultural América Libre",
  },


];

const Nosotrxs = () => {
  return (
    <section className={styles.nosotrxsContainer} aria-label="Sobre nosotrxs">
      {/* 1. TÍTULOS GRANDES Y CENTRADOS */}
      <header className={styles.header}>
        <h1 className={styles.mainTitle}>MAPA DE LA POLICÍA</h1>
        <h2 className={styles.subTitle}>
          Red de cuidados ciudadanos contra la violencia policial
        </h2>
      </header>

      {/* 2. DESCRIPCIÓN (TEXTO LIMPIO) */}
      <article className={styles.bajadaContainer}>
        <p className={styles.bajada}>
          El <strong>Mapa de la Policía</strong> es una herramienta de cuidados
        ciudadanos para contrarrestar la violencia policial. En un contexto de
        creciente deterioro social y de un avance represivo que amenaza los
        consensos democráticos, el Mapa apuesta a la organización desde abajo
        para denunciar y combatir la crueldad. Nuestra iniciativa parte de una
        intuición clave: democratizar la información y asumir el compromiso de
        dar testimonio es hoy un arma fundamental para enfrentar la opacidad de
        los poderes. Somos una red de personas y organizaciones que queremos
        construir estrategias novedosas de lucha por los derechos humanos.
      </p>
      </article>

      {/* 3. REDES SOCIALES */}
      <nav className={styles.redesContainer} aria-label="Redes sociales">
        <a
          href="https://www.instagram.com/mapadelapoliciamdp/"
          target="_blank"
          rel="noreferrer"
          className={styles.socialCircle}
          aria-label="Instagram"
          title="Instagram"
        >
          <FaInstagram aria-hidden="true" />
        </a>
        <a
          href="https://wa.me/5492236752615"
          target="_blank"
          rel="noreferrer"
          className={styles.socialCircle}
          aria-label="WhatsApp"
          title="WhatsApp"
        >
         <FaWhatsapp aria-hidden="true" />
        </a>
      </nav>

      {/* 4. ORGANIZACIONES */}
      <section
        className={styles.organizacionesContainer}
        aria-label="Organizaciones"
      >
        <div className={styles.logosCircularesWrapper}>
          <Logos logos={listaDeLogos} />
        </div>
      </section>

      {/* 5. CIERRE SUTIL */}
      <footer className={styles.footer}>
        <p className={styles.version}>{APP_VERSION}</p>
      </footer>
    </section>
  );
};

export default Nosotrxs;