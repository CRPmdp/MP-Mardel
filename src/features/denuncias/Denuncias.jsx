import Icons from "../../components/Iconos/Icons";
import Mapa from "../mapa/Mapa";
import styles from "./Denuncias.module.css";

const GOOGLE_FORM_CON_GMAIL_URL = "https://forms.gle/iarnft6vMTuRmcLR8";

const GOOGLE_FORM_SIN_GMAIL_URL = "https://forms.gle/hAwtQn4qiczWX8cm9";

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
                  Si vos o alguien en tu entorno sufrió violencia institucional: no estás solx.
                  Registrando tu caso en este mapa ayudas a visibilizar el problema y sumar información para cuidarnos entre todxs. 
                  Si cargas tu nombre y teléfono podemos contactarnos para acompañarte y brindar asesoramiento legal. 
                  Si preferís el anonimato podes registrar tu caso sin cargar tus datos personales.
                </p>
                <p>
                  Si preferis, te podes comunicar con nosotros escribiendonos a WhatsApp 
            
            <a
              className={styles.orgLink}
              href="https://wa.me/message/SELDDOFOWCB6K1"
              target="_blank"
              rel="noopener noreferrer"
            >
              (+54 9 2236 75-2615) 
            </a>
          
                  {" "}las 24hs del dia o nuestras redes{" "}
            
            <a
              className={styles.orgLink}
              href="https://www.instagram.com/mapadelapoliciamdp/"
              target="_blank"
              rel="noopener noreferrer"
            >
              (mapadelapoliciamdp)
            </a>
          .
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
