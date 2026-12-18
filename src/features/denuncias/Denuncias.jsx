import Icons from "../../components/Iconos/Icons";
import Mapa from "../mapa/Mapa";
import styles from "./Denuncias.module.css";

const GOOGLE_FORM_CON_GMAIL_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScBHJdtks69k8R0h3uqQvCbSUm72fYogMYQ_OW5Fygy-hTXDA/viewform";

// Temporalmente apunta al mismo form hasta tener la versión sin campo de subida de archivos
const GOOGLE_FORM_SIN_GMAIL_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScBHJdtks69k8R0h3uqQvCbSUm72fYogMYQ_OW5Fygy-hTXDA/viewform";

const Denuncias = () => {
  return (
    <>
      <section className={styles.denunciasContainer} aria-label="Denuncias">
        <div className={styles.denuncias}>
          <header className={styles.titleContainer}>
            <div className={styles.headerTop}>
              <div>
                <h2 className={styles.title}>
                  QUIERO <br />
                  DENUNCIAR
                </h2>
                <p className={styles.subTitle}>
                  Un hecho de violencia policial como víctima o testigo
                </p>
              </div>

              <Icons
                icon="denuncias"
                className={styles.headerIcon}
                iconSize="3.25rem"
              />
            </div>

            <div className={styles.linksGroup}>
              <a
                href={GOOGLE_FORM_SIN_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.button} ${styles.buttonPrimary}`}
              >
                Denunciar [sin Gmail]
              </a>

              <a
                href={GOOGLE_FORM_CON_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.button} ${styles.buttonSecondary}`}
              >
                Denunciar [con Gmail] (permite subir fotos/videos)
              </a>
            </div>
          </header>

          <div className={styles.menuContainer}>
            <div className={styles.menu}>
              <div className={styles.buttonContainer}>
                <p>
                  El objetivo de este registro es visibilizar el abuso policial,
                  para fortalecer las redes de cuidado ciudadano. Pero no
                  implica automáticamente ninguna presentación institucional. En
                  el caso de que quieras hacer una denuncia legal luego de
                  llenar este formulario, podemos recomendarte cómo proceder.
                </p>
                <p>
                  Te pedimos información de contacto, para verificar los hechos.
                  Por eso nos vamos a comunicar con vos, por el canal que
                  elijas. Si querés, podés mantener el anonimato. Y solo
                  publicaremos la fuente, en el caso de que vos nos autorices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Mapa className={styles.mapa} />
    </>
  );
};

export default Denuncias;