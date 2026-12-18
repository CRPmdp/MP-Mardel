import { useContext } from "react";
import { Link } from "react-router-dom";
import LinesEllipsis from "react-lines-ellipsis";
import { IoIosCloseCircleOutline } from "react-icons/io";

import { CargosContext } from "../../../routes/Root";
import type { Cargo } from "../../../models/cargos";
import type { Caso } from "../../../models/casos";
import {
  casoIsCasoDependencia,
  casoIsCasoGatillo,
  casoIsCasoReportes,
} from "../../../models/casos";

import styles from "./SelectionOverview.module.css";

type Props = {
  caso: Caso | null;
  onClose: () => void;
};

type SelectionOverviewData = {
  title: string;
  date?: string;
  address?: string;
  phone?: string;
  age?: string;
  circs?: string;
  caseId?: string;
  grade?: string;
  authority?: string;
  authorityTitle?: string;
  level?: string;
};

const getSelectionOverviewDataForCase =
  (cargos: Cargo[]) =>
  (caso: Caso | null): SelectionOverviewData => {
    const title = caso?.properties.Nombre ?? "Elegí una dependencia o un caso";

    if (caso !== null) {
      if (casoIsCasoDependencia(caso)) {
        const oficialAsociado = cargos.find(
          (cargo) => cargo.C_Dependencia === caso.properties.Nombre,
        );

        return {
          title,
          caseId: caso.properties.Contador,
          level: caso.properties.Dependencia,
          address: caso.properties.Direccion,
          phone: caso.properties.Telefono,
          grade: oficialAsociado?.C_GRADO,
          authorityTitle: "Comisario:",
          authority: oficialAsociado?.C_Efectivo_AyN ?? "No cargado",
        };
      }

      if (casoIsCasoGatillo(caso)) {
        return {
          title,
          date: caso.properties.Fecha,
          caseId: caso.properties.Contador,
          circs: caso.properties.cronica,
          authority: caso.properties.policia_involucrado,
          authorityTitle: "Imputadxs:",
        };
      }

      if (casoIsCasoReportes(caso)) {
        return {
          title,
          date: caso.properties.Fecha,
          circs: caso.properties.cronica,
          caseId: caso.properties.Contador,
          authority: caso.properties.policia_involucrado,
          authorityTitle: "Imputadxs:",
        };
      }
    }

    return { title };
  };

const SelectionOverview = ({ caso, onClose }: Props) => {
  const cargos = useContext(CargosContext);

  if (!caso) return null;

  if (cargos === "loading") {
    return (
      <section className={styles.SelectionOverview} aria-live="polite">
        <div className={styles.comisaria}>
          <p>Cargando...</p>
        </div>
      </section>
    );
  }

  if (cargos === null) {
    return (
      <section className={styles.SelectionOverview} aria-live="polite">
        <div className={styles.comisaria}>
          <p>Ocurrió un error al cargar los datos de la página</p>
        </div>
      </section>
    );
  }

  const selectionOverviewData = getSelectionOverviewDataForCase(cargos)(caso);
  const {
    title,
    date,
    address,
    phone,
    age,
    circs,
    caseId,
    grade,
    authority,
    authorityTitle,
    level,
  } = selectionOverviewData;

  let colorClass = "";
  if (casoIsCasoDependencia(caso)) colorClass = styles.esComisaria ?? "";
  if (casoIsCasoGatillo(caso)) colorClass = styles.esGatillo ?? "";
  if (casoIsCasoReportes(caso)) colorClass = styles.esReporte ?? "";

  return (
    <aside
      aria-label="Resumen de selección"
      className={`${styles.SelectionOverview} ${colorClass}`}
    >
      {/* Sección Superior: Autoridad / Responsables */}
      {(grade || authority) && (
        <section className={styles.autoridadData}>
          {authorityTitle && (
            <h2 className={styles.authorityTitle}>{authorityTitle}</h2>
          )}
          {grade && <p className={styles.grade}>{grade}</p>}
          {authority && (
            <LinesEllipsis
              text={authority}
              title={authority}
              maxLine="4"
              ellipsis="..."
              trimRight
              basedOn="letters"
              className={styles.authority}
              component="p"
            />
          )}
        </section>
      )}

      {/* Sección Inferior: Información de la Dependencia o Suceso */}
      <section className={styles.comisaria}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Cerrar detalle"
          title="Cerrar"
        >
          <IoIosCloseCircleOutline size={20} aria-hidden="true" />
        </button>

        {level && <h3 className={styles.level}>{level}</h3>}

        {title && (
          <LinesEllipsis
            text={title}
            component="p"
            maxLine="3"
            ellipsis="..."
            trimRight
            basedOn="letters"
            className={styles.title}
            title={title}
          />
        )}

        {date && <p className={styles.date}>{date}</p>}
        {address && <p className={styles.address}>{address}</p>}
        {phone && <p className={styles.phone}>{phone}</p>}
        {age && <p className={styles.age}>{age}</p>}

        {circs && (
          <LinesEllipsis
            text={circs}
            maxLine="4"
            ellipsis="..."
            trimRight
            basedOn="letters"
            component="p"
            className={styles.circs}
          />
        )}

        {caseId && (
          <Link className={styles.moreButton} to={`/ficha/${caseId}`}>
            <span>Ver +</span>
          </Link>
        )}
      </section>
    </aside>
  );
};

export default SelectionOverview;