import type { FormEventHandler } from "react";
import { useState } from "react";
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

const getRequiredFields = (formData: ReportFormData): (keyof ReportFormData)[] => [
  "fecha",
  "hora",
  "lugar",
  "descripcion",
  // Los datos personales sólo son obligatorios si la denuncia NO es anónima
  ...(formData.anonima ? [] : (["nombre", "telefono", "email"] as const)),
];

const getUnfilledRequiredFieldsKeys = (formData: ReportFormData) => {
  const requiredKeys = getRequiredFields(formData);
  return Object.entries(formData)
    .filter(([key]) => requiredKeys.includes(key as keyof ReportFormData))
    .filter(([_key, value]) => value === null || value === "")
    .map(([key]) => key);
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

  const validateForm = () => {
    const emptyFields = getUnfilledRequiredFieldsKeys(formData);
    if (emptyFields.length > 0) {
      setError(
        `Por favor completa los campos obligatorios: ${emptyFields.join(", ")}`,
      );
      return false;
    }

    // El email sólo se valida si no es anónima
    if (!formData.anonima) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError("Por favor ingresa un correo electrónico válido.");
        return false;
      }
    }

    if (!aceptoTerminos) {
      setError("Debes aceptar los términos y condiciones para continuar.");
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
        // Si es anónima, borramos cualquier residuo de datos personales
        ...(formData.anonima
          ? { nombre: "", telefono: "", email: "" }
          : {}),
        fechaCreacion: serverTimestamp(),
        estado: "nuevo",
        tieneArchivos: (archivos?.length ?? 0) > 0,
      };

      // 1. Primero creamos la denuncia para obtener su ID
      const denunciaRef = await addDoc(collection(db, "denuncias"), data);

      // 2. Subir archivos si los hay
      if (archivos && archivos.length > 0) {
        for (let i = 0; i < archivos.length; i++) {
          const archivo = archivos[i];
          if (archivo) {
            const storage = getStorage();
            const filePath = `${denunciaRef.id}/${Date.now()}_${archivo.name}`;
            const storageRef = ref(storage, `archivos/${filePath}`);

            await uploadBytes(storageRef, archivo);
          }
        }
      }

      setWasAnonymous(formData.anonima);
      setSuccess(true);

      // Resetear formulario
      setFormData(uninitalizedReportFormData);
      setArchivos(null);
      setAceptoTerminos(false);
    } catch (err) {
      console.error("Error al enviar la denuncia:", err);
      setError(
        "Ocurrió un error al enviar la denuncia. Por favor intenta nuevamente.",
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
      <form onSubmit={handleSubmit}>
        <h3>
          <span className={styles["section-number"]}>I</span>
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
                setFormData((formData) => ({
                  ...formData,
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
                setFormData((formData) => ({
                  ...formData,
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
              setFormData((formData) => ({
                ...formData,
                lugar: e.target.value,
              }))
            }
            required
          />
        </div>

        <h3>
          <span className={styles["section-number"]}>II</span>
          Descripción del hecho
        </h3>
        <div className={styles["form-group"]}>
          <textarea
            value={formData.descripcion}
            placeholder="Contanos qué pasó con la mayor cantidad de detalle posible"
            onChange={(e) =>
              setFormData((formData) => ({
                ...formData,
                descripcion: e.target.value,
              }))
            }
            rows={5}
            required
          />
        </div>

        <h3>
          <span className={styles["section-number"]}>III</span>
          Datos del agresor
        </h3>
        <div className={styles["form-group"]}>
          <select
            value={formData.agresor ?? ""}
            onChange={(e) =>
              setFormData((formData) => ({
                ...formData,
                agresor: e.target.value,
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
              setFormData((formData) => ({
                ...formData,
                identificacion: e.target.value,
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
              setFormData((formData) => ({
                ...formData,
                patente: e.target.value,
              }))
            }
          />
        </div>

        <h3>
          <span className={styles["section-number"]}>IV</span>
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
                // Si se activa, limpiamos datos personales para no dejar residuos
                ...(checked ? { nombre: "", telefono: "", email: "" } : {}),
              }));
            }}
          />
          <label htmlFor="anonima">
            <strong>Quiero que mi denuncia sea anónima.</strong> No guardaremos
            tu nombre, teléfono ni correo electrónico.
          </label>
        </div>

        {formData.anonima ? (
          <div className={styles["anonimo-note"]}>
            Tu denuncia se registrará sin datos personales. Si más adelante
            querés que te contactemos, desmarcá esta opción y completá tus
            datos.
          </div>
        ) : (
          <>
            <div className={styles["form-group"]}>
              <input
                type="text"
                value={formData.nombre}
                placeholder="Tu nombre completo"
                onChange={(e) =>
                  setFormData((formData) => ({
                    ...formData,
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
                    setFormData((formData) => ({
                      ...formData,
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
                    setFormData((formData) => ({
                      ...formData,
                      email: e.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>
          </>
        )}

        <h3>
          <span className={styles["section-number"]}>V</span>
          Archivos adjuntos
        </h3>
        <div className={styles["form-group"]}>
          <input
            type="file"
            onChange={(e) => {
              setArchivos(e.target.files);
            }}
            multiple
            accept="video/*,image/*,.pdf,.doc,.docx"
          />
          <small>
            Podés subir fotos, videos o documentos (máx. 1GB en total)
          </small>
        </div>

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
              setFormData((formData) => ({
                ...formData,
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
              setFormData((formData) => ({
                ...formData,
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