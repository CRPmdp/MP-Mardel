import type { FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./DenunciaForm.module.css";

type ReportFormData = {
  fecha: string;
  hora: string;
  lugar: string;
  descripcion: string;
  agresor: string | null;
  identificacion: string | null;
  patente: string | null;
  nombre: string;
  telefono: string;
  email: string;
  visibilizar: boolean;
  denunciarLegalmente: boolean;
  anonima: boolean;
};

const uninitalizedReportFormData: ReportFormData = {
  agresor: null,
  denunciarLegalmente: false,
  descripcion: "",
  email: "",
  fecha: "",
  hora: "",
  identificacion: null,
  lugar: "",
  nombre: "",
  patente: null,
  telefono: "",
  visibilizar: false,
  anonima: false,
};

const FIELD_LABELS: Partial<Record<keyof ReportFormData, string>> = {
  nombre: "Tu nombre",
  telefono: "Tu teléfono",
  email: "Tu correo electrónico",
  fecha: "Fecha",
  hora: "Hora aproximada",
  lugar: "Lugar del hecho",
  descripcion: "Descripción del hecho",
};

const getRequiredFields = (
  formData: ReportFormData,
): (keyof ReportFormData)[] => [
  ...(formData.anonima ? [] : (["nombre", "telefono", "email"] as const)),
  "fecha",
  "hora",
  "lugar",
  "descripcion",
];

const getUnfilledRequiredFieldsKeys = (formData: ReportFormData) => {
  const requiredKeys = getRequiredFields(formData);
  return requiredKeys.filter((key) => {
    const value = formData[key];
    return value === null || (typeof value === "string" && value.trim() === "");
  });
};

const DenunciaForm = () => {
  const [formData, setFormData] = useState<ReportFormData>(
    uninitalizedReportFormData,
  );
  const [aceptoTerminos, setAceptoTerminos] = useState(false);
  const [error, setError] = useState("");

  const validateForm = () => {
    const emptyFields = getUnfilledRequiredFieldsKeys(formData);
    if (emptyFields.length > 0) {
      const labels = emptyFields.map((key) => FIELD_LABELS[key] ?? key);
      setError(
        `Por favor completá los campos obligatorios: ${labels.join(", ")}.`,
      );
      return false;
    }

    const trimmedEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Si no es anónima, el email ya pasó el chequeo de vacío; validamos formato.
    // Si es anónima pero escribió un email, también validamos que esté bien escrito.
    if (trimmedEmail !== "" && !emailRegex.test(trimmedEmail)) {
      setError("Por favor ingresá un correo electrónico válido.");
      return false;
    }

    // Si es anónima y pidió asesoramiento legal pero no dejó email de contacto
    if (
      formData.anonima &&
      formData.denunciarLegalmente &&
      trimmedEmail === ""
    ) {
      setError(
        "Para brindarte asesoramiento legal necesitamos que dejes un correo electrónico de contacto en la sección I.",
      );
      return false;
    }

    if (!aceptoTerminos) {
      setError("Debés aceptar los términos y condiciones para continuar.");
      return false;
    }

    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;

    setError(
      "Este formulario todavía no recibe denuncias. Para enviar una, usá las opciones disponibles en Denuncias.",
    );
  };

  return (
    <div className={styles["denuncia-form-container"]}>
      <div className={styles["denuncia-title"]}>
        <h2>Quiero Denunciar</h2>
        <h4>un hecho de violencia policial</h4>
      </div>

      <p role="status" className={styles["form-unavailable"]}>
        El envío de este formulario está temporalmente desactivado. Para enviar
        una denuncia, usá las opciones disponibles en{" "}
        <Link to="/denuncias">Denuncias</Link>.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* ============================================================
            SECCIÓN I — TUS DATOS (primero para garantizar anonimato)
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>I</span>
          Tus datos
        </h3>

        <div
          className={`${styles["checkbox-group"]} ${styles["checkbox-highlight"]}`}
        >
          <input
            type="checkbox"
            id="anonima"
            checked={formData.anonima}
            onChange={(e) => {
              const checked = e.target.checked;
              setFormData((prev) => ({
                ...prev,
                anonima: checked,
                // Al activar anónima limpiamos nombre y teléfono, pero mantenemos email por si quiere dejarlo
                ...(checked ? { nombre: "", telefono: "" } : {}),
              }));
            }}
          />
          <label htmlFor="anonima">
            <strong>Quiero que mi denuncia sea anónima.</strong> No guardaremos
            tu nombre ni teléfono.
          </label>
        </div>

        {formData.anonima ? (
          <>
            <div className={styles["anonimo-note"]}>
              Tu denuncia se registrará sin datos personales. Si querés recibir
              asesoramiento legal o que podamos escribirte, podés dejar un
              correo electrónico opcional acá abajo.
            </div>

            <div className={styles["form-group"]}>
              <label htmlFor="email-anonimo">
                Correo electrónico (opcional)
              </label>
              <input
                id="email-anonimo"
                type="email"
                value={formData.email}
                placeholder="Tu correo electrónico (opcional)"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
            </div>
          </>
        ) : (
          <>
            <div className={styles["form-group"]}>
              <input
                type="text"
                value={formData.nombre}
                placeholder="Tu nombre completo"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    nombre: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className={styles["form-row"]}>
              <div className={styles["form-group"]}>
                <input
                  type="tel"
                  value={formData.telefono}
                  placeholder="Tu teléfono"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      telefono: e.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className={styles["form-group"]}>
                <input
                  type="email"
                  value={formData.email}
                  placeholder="Tu correo electrónico"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>
          </>
        )}

        {/* ============================================================
            SECCIÓN II — LUGAR Y FECHA
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>II</span>
          Lugar y fecha
        </h3>
        <h4>¿Cuándo fue?</h4>
        <div className={styles["form-row"]}>
          <div className={styles["form-group"]}>
            <label htmlFor="fecha">Fecha</label>
            <input
              id="fecha"
              type="date"
              value={formData.fecha}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  fecha: e.target.value,
                }))
              }
              required
            />
          </div>
          <div className={styles["form-group"]}>
            <label htmlFor="hora">Hora aproximada</label>
            <input
              id="hora"
              type="time"
              value={formData.hora}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  hora: e.target.value,
                }))
              }
              required
            />
          </div>
        </div>

        <h4>¿Dónde fue?</h4>
        <div className={styles["form-group"]}>
          <input
            type="text"
            value={formData.lugar}
            placeholder="Especificá el lugar (barrio, calle, esquina, etc.)"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                lugar: e.target.value,
              }))
            }
            required
          />
        </div>

        {/* ============================================================
            SECCIÓN III — DESCRIPCIÓN DEL HECHO
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>III</span>
          Descripción del hecho
        </h3>
        <div className={styles["form-group"]}>
          <textarea
            value={formData.descripcion}
            placeholder="Contanos qué pasó con la mayor cantidad de detalle posible"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                descripcion: e.target.value,
              }))
            }
            rows={5}
            required
          />
        </div>

        {/* ============================================================
            SECCIÓN IV — DATOS DEL AGRESOR
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>IV</span>
          Datos del agresor
        </h3>
        <div className={styles["form-group"]}>
          <select
            value={formData.agresor ?? ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                agresor: e.target.value || null,
              }))
            }
          >
            <option value="">Seleccioná una fuerza</option>
            <option value="Policía de la Provincia de Buenos Aires">
              Policía de la Provincia de Buenos Aires
            </option>
            <option value="Comando de Patrullas">Comando de Patrullas</option>
            <option value="Grupo de Apoyo Departamental (GAD)">
              Grupo de Apoyo Departamental (GAD)
            </option>
            <option value="UTOI - Unidad Táctica de Operaciones Inmediatas">
              UTOI - Unidad Táctica de Operaciones Inmediatas
            </option>
            <option value="Guardia Urbana Municipal (GUM)">
              Guardia Urbana Municipal (GUM)
            </option>
            <option value="Prefectura Naval Argentina">
              Prefectura Naval Argentina
            </option>
            <option value="Gendarmería Nacional">Gendarmería Nacional</option>
            <option value="Policía Federal Argentina">
              Policía Federal Argentina
            </option>
            <option value="Servicio Penitenciario Bonaerense">
              Servicio Penitenciario Bonaerense
            </option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className={styles["form-group"]}>
          <input
            type="text"
            value={formData.identificacion ?? ""}
            placeholder="Identificación (número de placa o distintivo)"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                identificacion: e.target.value || null,
              }))
            }
          />
        </div>

        <div className={styles["form-group"]}>
          <input
            type="text"
            value={formData.patente ?? ""}
            placeholder="Patente del móvil (si corresponde)"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                patente: e.target.value || null,
              }))
            }
          />
        </div>

        {/* ============================================================
            SECCIÓN V — ARCHIVOS ADJUNTOS
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>V</span>
          Archivos adjuntos
        </h3>
        <div className={styles["form-group"]}>
          <input
            type="file"
            multiple
            accept="video/*,image/*,.pdf,.doc,.docx"
            disabled
          />
          <small>
            La carga de archivos estará disponible cuando se habilite el envío.
          </small>
        </div>

        {/* ============================================================
            SECCIÓN VI — OPCIONES
            ============================================================ */}
        <h3>
          <span className={styles["section-number"]}>VI</span>
          Opciones
        </h3>

        <div className={styles["checkbox-group"]}>
          <input
            type="checkbox"
            id="visibilizar"
            checked={formData.visibilizar}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                visibilizar: e.target.checked,
              }))
            }
          />
          <label htmlFor="visibilizar">
            Autorizo que mi caso sea difundido en las redes sociales de la
            organización
          </label>
        </div>

        <div className={styles["checkbox-group"]}>
          <input
            type="checkbox"
            id="denunciarLegalmente"
            checked={formData.denunciarLegalmente}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                denunciarLegalmente: e.target.checked,
              }))
            }
          />
          <label htmlFor="denunciarLegalmente">
            Quiero asesoramiento legal para realizar una denuncia formal
          </label>
        </div>

        <div className={styles["checkbox-group"]}>
          <input
            type="checkbox"
            id="aceptoTerminos"
            checked={aceptoTerminos}
            onChange={(e) => setAceptoTerminos(e.target.checked)}
            required
          />
          <label htmlFor="aceptoTerminos">
            Acepto los{" "}
            <Link
              to="/terminos-y-condiciones"
              target="_blank"
              rel="noopener noreferrer"
              className={styles["terms-link"]}
              onClick={(e) => e.stopPropagation()}
            >
              términos y condiciones
            </Link>{" "}
            de privacidad
          </label>
        </div>

        {error && (
          <p role="status" className={styles["form-unavailable"]}>
            {error}
          </p>
        )}
        <div className={styles["form-actions"]}>
          <button type="submit" disabled className={styles["submit-button"]}>
            Envío desactivado temporalmente
          </button>
        </div>
      </form>
    </div>
  );
};

export default DenunciaForm;
