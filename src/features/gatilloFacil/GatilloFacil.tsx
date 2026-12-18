import { useContext } from "react";
import { Link } from "react-router-dom";

import { CasosGatilloContext } from "../../routes/Root";
import Icons from "../../components/Iconos/Icons";
import styles from "./GatilloFacil.module.css";

const GatilloFacil = () => {
  const casesData = useContext(CasosGatilloContext);
  if (casesData === "loading") {
    return (
      <section className={styles.gatilloContainer} aria-live="polite">
        <p className={styles.statusMessage}>Cargando...</p>
      </section>
    );
  }

  if (casesData === null || !Array.isArray(casesData.features)) {
    return (
      <section className={styles.gatilloContainer} aria-live="polite">
        <p className={styles.statusMessage}>Error al obtener los casos.</p>
      </section>
    );
  }

  const cases = casesData.features;

  return (
    <section className={styles.gatilloContainer}>
      <header className={styles.header}>
        <h2 className={styles.title}>
          Intervenciones Policiales Letales({cases.length} casos)
        </h2>
        <Icons
          icon="reportes"
          className={styles.headerIcon}
          iconSize="4rem"
        />
      </header>

      <div className={styles.listContainer}>
        <ul className={styles.list}>
          {cases.map((feature, index) => {
            const props = feature?.properties ?? {};
              const key = props.Contador ?? `${props.Nombre ?? "caso"}-${props.Fecha ?? index}-${index}`;


            return (
              <li key={key} className={styles.item}>
                <div className={styles.itemFullData}>
                  <h3 className={styles.itemName}>{props.Nombre}</h3>
                  {props.Edad !== undefined && props.Edad !== null && (
                    <p className={styles.itemData}>{props.Edad} años</p>
                  )}
                  {props.Fecha && (
                    <p className={styles.itemData}>{props.Fecha}</p>
                  )}
                </div>

                <Link
                  to={`/ficha/${props.Contador}`}
                  className={styles.moreButton}
                >
                  Ver
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default GatilloFacil;
