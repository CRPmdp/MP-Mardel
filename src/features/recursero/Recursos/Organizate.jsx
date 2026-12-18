import styles from "./Organizate.module.css";

const Organizate = () => {
  return (
    <section className={styles.organizate}>
      <header className={styles.header}>
        <h3 className={styles.title}>Organizate</h3>
        <p className={styles.subTitle}>
          Ponete en contacto con organizaciones que luchan contra la violencia
          policial e institucional
        </p>

        <h3 style={{ marginTop: "2.5rem", marginBottom: "2.5rem" }}>
          ¿Quiénes integramos el Mapa de la Policía?
        </h3>

        <p>
          Venimos de tradiciones y experiencias de vida distintas, algunos
          pertenecemos a organizaciones políticas (como{" "}
          <strong>
            <a
              className={styles.orgLink}
              href="https://www.instagram.com/correpimdp/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Correpi
            </a>
          </strong>
          ,{" "}
          <strong>
            <a
              className={styles.orgLink}
              href="https://www.instagram.com/centroculturalramonamedina/"
              target="_blank"
              rel="noopener noreferrer"
            >
              la Garganta Poderosa
            </a>
          </strong>
          ,{" "}
          <strong>
            <a
              className={styles.orgLink}
              href="https://www.instagram.com/poderpopular_mardel/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Poder Popular
            </a>
          </strong>{" "}
          o{" "}
          <strong>
            <a
              className={styles.orgLink}
              href="https://www.instagram.com/patriagrandemdp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Patria Grande
            </a>
          </strong>
          ), algunos militaron en algún momento y encuentran en el{" "}
          <strong>MAPA</strong> la oportunidad de volver a hacerlo, para otros
          es su primera experiencia política donde poner cabeza y cuerpo y,
          para otros casos, fue la violencia policial y la pérdida de un
          familiar lo que los volcó a organizarse. Sin embargo, todxs nos
          encontramos en esta instancia para trabajar, de manera colectiva, en
          una herramienta al servicio de esta comunidad.
        </p>
      </header>
      <div className={styles.logosBox}>
        <div className={styles.logos} />
      </div>
    </section>
  );
};

export default Organizate;
