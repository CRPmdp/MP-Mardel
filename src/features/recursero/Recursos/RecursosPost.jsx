import styles from "./RecursosPost.module.css";
import { Link } from "react-router-dom";

const isExternalUrl = (url) => {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const isInternalRoute = (url) => {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Evita //evil.com (protocol-relative externo)
  if (trimmed.startsWith("//")) return false;
  return trimmed.startsWith("/") || trimmed.startsWith("#/");
};

const toRouterPath = (url) => {
  const trimmed = url.trim();
  // HashRouter: "#/recursos" -> "/recursos"
  return trimmed.startsWith("#/") ? trimmed.slice(1) : trimmed;
};

const RecursoPost = ({
  title,
  subtitle,
  direccion,
  Dirección,
  whatsapp,
  WhatsApp,
  telefono,
  Teléfono,
  email,
  Email,
  content,
  link,
  id,
}) => {
  const resolvedDireccion = direccion ?? Dirección;
  const resolvedTelefono = telefono ?? Teléfono;
  const resolvedWhatsapp = whatsapp ?? WhatsApp;
  const resolvedEmail = email ?? Email;

  const resolvedLink = (() => {
    if (typeof link !== "string") return null;
    const trimmed = link.trim();
    if (!trimmed) return null;

    if (isExternalUrl(trimmed)) {
      return { href: trimmed, external: true };
    }
    if (isInternalRoute(trimmed)) {
      return { href: toRouterPath(trimmed), external: false };
    }
    return null;
  })();

  const contactItems = [
    { label: "Dirección", value: resolvedDireccion },
    { label: "Teléfono", value: resolvedTelefono },
    { label: "WhatsApp", value: resolvedWhatsapp },
    { label: "Email", value: resolvedEmail, isEmail: true },
  ].filter((item) => Boolean(item.value));

  return (
    <article className={styles.post} id={id}>
      <header className={styles.titleContainer}>
        <h4 className={styles.postTitle}>{title}</h4>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </header>

      <div className={styles.submenu}>
        {contactItems.length > 0 && (
          <dl className={styles.detailsList}>
            {contactItems.map(({ label, value, isEmail }) => (
              <div key={label} className={styles.detail}>
                <dt className={styles.detailType}>{label}:</dt>
                <dd className={styles.detailValue}>
                  {isEmail ? (
                    <a
                      href={`mailto:${value}`}
                      className={styles.inlineLink}
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {content && <p className={styles.content}>{content}</p>}

        {resolvedLink &&
          (resolvedLink.external ? (
            <a
              className={styles.link}
              href={resolvedLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver recurso
            </a>
          ) : (
            <Link to={resolvedLink.href} className={styles.link}>
              Ver recurso
            </Link>
          ))}
      </div>
    </article>
  );
};

export default RecursoPost;