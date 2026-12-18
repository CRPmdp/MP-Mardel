import { useParams } from "react-router-dom";
import { useContext } from "react";

import type { CasoDependencia, DataDeCasos } from "../../models/casos";
import {
  casoIsCasoDependencia,
  casoIsCasoGatillo,
  casoIsCasoReportes,
} from "../../models/casos";
import type { Cargo } from "../../models/cargos";
import {
  CargosContext,
  CasosDependenciaContext,
  CasosGatilloContext,
  CasosReportesContext,
} from "../../routes/Root";

import styles from "./Ficha.module.css";

type TipoDeCaso = "dependencias" | "gatillo" | "reportes";

interface OfficerData {
  nombreCompleto: string;
  lps: string | number;
  grado: string;
  desde: string;
  hasta?: string;
  email?: string;
}

const getTipoDeCasoByContadorParam = (
  contador: string,
): TipoDeCaso | "no encontrado" => {
  if (contador.startsWith("mdp-d-")) return "dependencias";
  if (contador.startsWith("mdp-g-")) return "gatillo";
  if (contador.startsWith("mdp-r-")) return "reportes";
  return "no encontrado";
};

const titleByTipoCaso: Record<TipoDeCaso, string> = {
  gatillo: "Muerte por violencia policial",
  dependencias: "Dependencia policial",
  reportes: "Reporte de violencia policial",
};

const isSafeHttpUrl = (url?: string): url is string => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const getOfficerDataByDependencia =
  (cargos: Cargo[]) =>
  (dependencia: CasoDependencia): OfficerData | null => {
    const associatedOfficer = cargos.find(
      (cargo) => cargo.C_Dependencia === dependencia.properties.Nombre,
    );
    if (!associatedOfficer) return null;

    return {
      nombreCompleto: associatedOfficer.C_Efectivo_AyN,
      lps: associatedOfficer.C_LPS,
      grado: associatedOfficer.C_GRADO,
      desde: associatedOfficer.C_Desde_Cargo,
      hasta: associatedOfficer.C_Hasta_Cargo,
      email: associatedOfficer.C_Correo,
    };
  };

const Ficha = () => {
  const { Contador: contador } = useParams();

  const cargos = useContext(CargosContext);
  const casosDependencia = useContext(CasosDependenciaContext);
  const casosReportes = useContext(CasosReportesContext);
  const casosGatillo = useContext(CasosGatilloContext);

  if (
    cargos === "loading" ||
    casosDependencia === "loading" ||
    casosReportes === "loading" ||
    casosGatillo === "loading"
  ) {
    return (
      <section className={styles.ficha} aria-live="polite">
        <p>Cargando...</p>
      </section>
    );
  }

  if (cargos === null)
    return <p>Ocurrió un error al cargar los datos de cargos</p>;

  if (casosDependencia === null)
    return <p>Ocurrió un error al cargar los datos de dependencias</p>;

  if (casosReportes === null)
    return <p>Ocurrió un error al cargar los datos de reportes</p>;

  if (casosGatillo === null)
    return <p>Ocurrió un error al cargar los casos de gatillo fácil</p>;

  if (!contador) return <div>URL inválido (sin contador).</div>;

  const tipoCaso = getTipoDeCasoByContadorParam(contador);
  if (tipoCaso === "no encontrado") return <div>Tipo de caso inválido.</div>;

  const dataByTipoCaso: Record<TipoDeCaso, DataDeCasos> = {
    gatillo: casosGatillo,
    dependencias: casosDependencia,
    reportes: casosReportes,
  };

  const caso = dataByTipoCaso[tipoCaso].features.find(
    (c) => c.properties.Contador === contador,
  );

  if (!caso) return <div>Caso no encontrado.</div>;

  const isDependencia = casoIsCasoDependencia(caso);
  const isGatillo = casoIsCasoGatillo(caso);
  const isReportes = casoIsCasoReportes(caso);

  const dependenciaOfficerData = isDependencia
    ? getOfficerDataByDependencia(cargos)(caso)
    : null;

  const hasCasePoliceData =
    !isDependencia &&
    (Boolean(caso.properties.fuerza_involucrada) ||
      Boolean(caso.properties.policia_involucrado));

  const thereIsPoliceData =
    dependenciaOfficerData !== null || hasCasePoliceData;

  const safeLink =
    isGatillo && isSafeHttpUrl(caso.properties.link)
      ? caso.properties.link
      : null;

  return (
    <section className={styles.ficha}>
      <div className={styles.data}>
        <h2 className={styles.title}>{titleByTipoCaso[tipoCaso]}</h2>

        <ul className={styles.dataList}>
          {isDependencia && (
            <>
              <li className={styles.age}>{caso.properties.Dependencia}</li>
              <li className={styles.name}>{caso.properties.Nombre}</li>
              <li className={styles.age}>
                Depende de: {caso.properties.Organismo}
              </li>
              <li className={styles.age}>
                Dirección: {caso.properties.Direccion}
              </li>
              <li className={styles.age}>
                Teléfono: {caso.properties.Telefono}
              </li>
            </>
          )}

          {(isGatillo || isReportes) && (
            <>
              <li className={styles.name}>{caso.properties.Nombre}</li>
              <li className={styles.age}>Fecha: {caso.properties.Fecha}</li>
              {isGatillo && (
                <li className={styles.age}>Edad: {caso.properties.Edad}</li>
              )}
              <li className={styles.age}>
                Dirección: {caso.properties.Direccion}
              </li>
              <li className={styles.age}>Ciudad: {caso.properties.Barrio}</li>
              <li className={styles.cronica}>
                Crónica: {caso.properties.cronica}
              </li>
              {safeLink && (
                <li>
                  <a
                    className={styles.linkCronica}
                    href={safeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    [Ver crónica en medios]
                  </a>
                </li>
              )}
            </>
          )}
        </ul>
      </div>

      {thereIsPoliceData && (
        <aside className={styles.policeData}>
          {(isGatillo || isReportes) && (
            <dl className={styles.policeList}>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Fuerza</dt>
                <dd className={styles.policeValue}>
                  {caso.properties.fuerza_involucrada}
                </dd>
              </div>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Imputados</dt>
                <dd className={styles.policeValue}>
                  {caso.properties.policia_involucrado}
                </dd>
              </div>
            </dl>
          )}

          {isDependencia && dependenciaOfficerData && (
            <dl className={styles.policeList}>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Nombre y apellido</dt>
                <dd className={styles.policeValue}>
                  {dependenciaOfficerData.nombreCompleto}
                </dd>
              </div>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Número de legajo</dt>
                <dd className={styles.policeValue}>
                  {dependenciaOfficerData.lps}
                </dd>
              </div>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Grado</dt>
                <dd className={styles.policeValue}>
                  {dependenciaOfficerData.grado}
                </dd>
              </div>
              <div className={styles.policeItem}>
                <dt className={styles.policeLabel}>Desde</dt>
                <dd className={styles.policeValue}>
                  {dependenciaOfficerData.desde}
                </dd>
              </div>
              {dependenciaOfficerData.hasta && (
                <div className={styles.policeItem}>
                  <dt className={styles.policeLabel}>Hasta</dt>
                  <dd className={styles.policeValue}>
                    {dependenciaOfficerData.hasta}
                  </dd>
                </div>
              )}
              {dependenciaOfficerData.email && (
                <div className={styles.policeItem}>
                  <dt className={styles.policeLabel}>Correo</dt>
                  <dd className={styles.policeValue}>
                    {dependenciaOfficerData.email}
                  </dd>
                </div>
              )}
            </dl>
          )}
        </aside>
      )}
    </section>
  );
};

export default Ficha;
