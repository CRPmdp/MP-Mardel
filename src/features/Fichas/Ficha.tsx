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

const getOfficerDataByDependencia =
  (cargos: Cargo[]) => (dependencia: CasoDependencia) => {
    const associatedOfficer = cargos.find(
      (cargo) => cargo.C_Dependencia === dependencia.properties.Nombre,
    );
    if (associatedOfficer === undefined) return null;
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
    casosGatillo == "loading"
  )
    return <p>Cargando...</p>;

  if (cargos === null)
    return <p>Ocurrió un error al cargar los datos de cargos</p>;

  if (casosDependencia === null)
    return <p>Ocurrió un error al cargar los datos de dependencias</p>;

  if (casosReportes === null)
    return <p>Ocurrió un error al cargar los datos de reportes</p>;

  if (casosGatillo === null)
    return <p>Ocurrió un error al cargar los casos de gatillo fácil</p>;

  if (contador === undefined) return <div>URL inválido (sin contador).</div>;
  const tipoCaso = getTipoDeCasoByContadorParam(contador);
  if (tipoCaso === "no encontrado") return <div>Tipo de caso inválido.</div>;

  const dataByTipoCaso: Record<TipoDeCaso, DataDeCasos> = {
    gatillo: casosGatillo,
    dependencias: casosDependencia,
    reportes: casosReportes,
  };

  const dataDelTipoDelCaso = dataByTipoCaso[tipoCaso];
  const caso = dataDelTipoDelCaso.features.find(
    // "contador" es el ID del caso
    (c) => c.properties.Contador === contador,
  );
  if (!caso) return <div>Caso no encontrado.</div>;
  const dependenciaOfficerData = casoIsCasoDependencia(caso)
    ? getOfficerDataByDependencia(cargos)(caso)
    : null;
  const thereIsPoliceData =
    dependenciaOfficerData !== null ||
    (!casoIsCasoDependencia(caso) &&
      (caso.properties.fuerza_involucrada !== "" ||
        caso.properties.policia_involucrado !== ""));
  return (
    <section className={styles.ficha}>
      <div className={styles.data}>
        <h2 className={styles.title}>{titleByTipoCaso[tipoCaso]}</h2>
        <ul>
          {casoIsCasoDependencia(caso) && (
            <>
              <li className={styles.age}>{caso.properties.Dependencia}</li>
              <li className={styles.name}>{caso.properties.Nombre}</li>
              <li className={styles.age}>
                Depende de: {caso.properties.Organismo}
              </li>
              <li className={styles.age}>
                Dirección: {caso.properties.Dirección}
              </li>
              <li className={styles.age}>
                Teléfono: {caso.properties.Teléfono}
              </li>
            </>
          )}
          {casoIsCasoGatillo(caso) && (
            <>
              <li className={styles.name}>{caso.properties.Nombre}</li>
              <li className={styles.age}>Fecha: {caso.properties.Fecha}</li>
              <li className={styles.age}>Edad: {caso.properties.Edad}</li>
              <li className={styles.age}>
                Dirección: {caso.properties.Direccion}
              </li>
              <li className={styles.age}>Ciudad: {caso.properties.Barrio}</li>
              <li className={styles.cronica}>
                Crónica: {caso.properties.cronica}
              </li>
              {caso.properties.link && (
                <li>
                  <a
                    className={styles.linkCronica}
                    href={caso.properties.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    [Ver crónica en medios]
                  </a>
                </li>
              )}
            </>
          )}
          {casoIsCasoReportes(caso) && (
            <>
              <li className={styles.name}>{caso.properties.Nombre}</li>
              <li className={styles.age}>Fecha: {caso.properties.Fecha}</li>
              <li className={styles.age}>
                Dirección: {caso.properties.Direccion}
              </li>
              <li className={styles.age}>Ciudad: {caso.properties.Barrio}</li>
              <li className={styles.cronica}>
                Crónica: {caso.properties.cronica}
              </li>
            </>
          )}
        </ul>
      </div>
      {thereIsPoliceData && (
        <div className={styles.policeData}>
          {casoIsCasoGatillo(caso) && (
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
          {casoIsCasoReportes(caso) && (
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
          {casoIsCasoDependencia(caso) && dependenciaOfficerData && (
            <>
              <li className={styles.number}>
                Nombre y apellido: {dependenciaOfficerData.nombreCompleto}
              </li>
              <li className={styles.number}>
                Número de legajo: {dependenciaOfficerData.lps}
              </li>
              <li className={styles.number}>
                Grado: {dependenciaOfficerData.grado}
              </li>
              <li className={styles.number}>
                Desde: {dependenciaOfficerData.desde}
              </li>
              {dependenciaOfficerData.hasta && (
                <li className={styles.number}>
                  Hasta: {dependenciaOfficerData.hasta}
                </li>
              )}
              {dependenciaOfficerData.email && (
                <li className={styles.number}>
                  Correo: {dependenciaOfficerData.email}
                </li>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default Ficha;
