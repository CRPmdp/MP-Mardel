import type { FormEventHandler } from "react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getStorage, ref, uploadBytes } from "firebase/storage";
import type { FieldValue } from "firebase/firestore";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../../services/firebase.js";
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

const MAX_TOTAL_BYTES = 1024 * 1024 * 1024; // 1 GB

const getRequiredFields = (formData: ReportFormData): (keyof ReportFormData)[] => [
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
  const [isSending, setIsSending] = useState<boolean>(false);
  const [archivos, setArchivos] = useState<FileList | null>(null);
  const [aceptoTerminos, setAceptoTerminos] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [wasAnonymous, setWasAnonymous] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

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

    if (archivos && archivos.length > 0) {
      const totalSize = Array.from(archivos).reduce(
        (acc, file) => acc + file.size,
        0,
      );
      if (totalSize > MAX_TOTAL_BYTES) {
        setError("Los archivos adjuntos superan el límite máximo de 1 GB.");
        return false;
      }
    }

    if (!aceptoTerminos) {
      setError("Debés aceptar los términos y condiciones para continuar.");
      return false;
    }

    return true;
  };

  const handleSubmit: FormEventHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setIsSending(true);

    try {
      const data: ReportFormData & {
        fechaCreacion: FieldValue;
        estado: "nuevo";
        tieneArchivos: boolean;
      } = {
        ...formData,
        // Si es anónima, limpiamos nombre y teléfono, pero conservamos el email opcional si lo dejó
        ...(formData.anonima
          ? {
              nombre: "",
              telefono: "",
              email: formData.email.trim(),
            }
          : {
              nombre: formData.nombre.trim(),
              telefono: formData.telefono.trim(),
              email: formData.email.trim(),
            }),
        fechaCreacion: serverTimestamp(),
        estado: "nuevo",
        tieneArchivos: (archivos?.length ?? 0) > 0,
      };

      // 1. Creamos la denuncia para obtener su ID
      const denunciaRef = await addDoc(collection(db, "denuncias"), data);

      // 2. Subir archivos en paralelo si los hay
      if (archivos && archivos.length > 0) {
        const storage = getStorage();
        const uploads = Array.from(archivos).map((archivo) => {
          const filePath = `${denunciaRef.id}/${Date.now()}_${archivo.name}`;
          const storageRef = ref(storage, `archivos/${filePath}`);
          return uploadBytes(storageRef, archivo);
        });
        await Promise.all(uploads);
      }

      setWasAnonymous(formData.anonima);
      setSuccess(true);

      // Resetear formulario e input file
      setFormData(uninitalizedReportFormData);
      setArchivos(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setAceptoTerminos(false);
    } catch (err) {
      console.error("Error al enviar la denuncia:", err);
      setError(
        "Ocurrió un error al enviar la denuncia. Por favor intentá nuevamente.",
      );
    } finally {
      setIsSending(false);
    }
  };

  if (success) {
    return (
      <div className={styles["denuncia-success"]}>
        <div className={styles["success-icon"]}>✓</div>
        <h2>Gracias por tu denuncia</h2>
        <p>
          {wasAnonymous
            ? "Hemos recibido tu denuncia de forma anónima. Gracias por tu valentía."
            : "Hemos recibido tu mensaje y nos pondremos en contacto con vos si es necesario."}
        </p>
      </div>
    );
  }

  return (
    <div className={styles["denuncia-form-container"]}>
      <div className={styles["denuncia-title"]}>
        <h2>Quiero Denunciar</h2>
        <h4>un hecho de violencia policial</h4>
      </div>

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
            ref={fileInputRef}
            type="file"
            onChange={(e) => setArchivos(e.target.files)}
            multiple
            accept="video/*,image/*,.pdf,.doc,.docx"
          />
          <small>
            Podés subir fotos, videos o documentos (máx. 1GB en total)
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

        {error && <div className={styles["error-message"]}>{error}</div>}
        <div className={styles["form-actions"]}>
          <button
            type="submit"
            disabled={isSending}
            className={styles["submit-button"]}
          >
            {isSending
              ? "Enviando..."
              : formData.anonima
                ? "Enviar denuncia anónima"
                : "Enviar denuncia"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DenunciaForm;