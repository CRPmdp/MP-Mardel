import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
// componentes
import Icons from "../../../components/Iconos/Icons";
// recursos
import RecursoPost from "./RecursosPost";
import SubMenuPost from "./SubMenuPost";

// json fuente
import migrantesData from "./migrantes.json";
import ambulantesData from "./ambulantes.json";
import filmarData from "./filmar.json";
import generoData from "./genero.json";
import institucionalesData from "./institucionales.json";
import detencionData from "./detencion.json";
import guiaData from "./guia.json";
// css
import styles from "./RecursosPost.module.css";

const DOMINIO_CONFIG = {
  migrantes: { data: migrantesData, subtitle: "RECURSOS PARA MIGRANTES" },
  ambulantes: { data: ambulantesData, subtitle: "TRABAJADORES/AS AMBULANTES" },
  filmar: { data: filmarData, subtitle: "CÓMO FILMAR" },
  genero: { data: generoData, subtitle: "RECURSOS DE GÉNERO" },
  institucionales: {
    data: institucionalesData,
    subtitle: "RECURSOS INSTITUCIONALES",
  },
  detencion: { data: detencionData, subtitle: "ANTE DETENCIÓN" },
  guia: { data: guiaData, subtitle: "GUÍA BÁSICA" },
};

const getStringOfFirstLettersOfSentence = (sentence = "") =>
  sentence
    .split(" ")
    .filter(Boolean)
    .map((wrd) => wrd[0])
    .join("");

const addUniqueIdentifierToPosts = (posts = []) =>
  posts.map((p, index) => ({
    ...p,
    id: `${getStringOfFirstLettersOfSentence(p.title)}-${index}`,
  }));

const Recurso = () => {
  const { dominio } = useParams();

  const { posts, subtitle } = useMemo(() => {
    if (!dominio || !(dominio in DOMINIO_CONFIG)) {
      if (dominio) {
        console.error(`Dominio no válido: ${dominio}`);
      }
      return { posts: [], subtitle: "" };
    }

    const config = DOMINIO_CONFIG[dominio];
    const list = Array.isArray(config.data?.posts)
      ? addUniqueIdentifierToPosts(config.data.posts)
      : [];

    return { posts: list, subtitle: config.subtitle };
  }, [dominio]);

  return (
    <section className={styles.recurso} aria-label={subtitle || dominio || "Recurso"}>
      <div className={styles.layoutGrid}>
        <aside className={styles.identityCard}>
          <span className={styles.icon}>
            <Icons icon={dominio} iconSize="3rem" />
          </span>

          <h2 className={styles.title}>{dominio}</h2>

          {subtitle && <p className={styles.subTitle}>{subtitle}</p>}

          <Link to="/recursos" className={styles.backLink}>
            ← VOLVER A RECURSOS
          </Link>
        </aside>

        <nav className={styles.menuContainer} aria-label="Secciones del recurso">
          {posts.map((post) => (
            <SubMenuPost key={post.id} title={post.title} href={post.id} />
          ))}
        </nav>
      </div>

      <div className={styles.postContainer}>
        {posts.map((post) => (
          <RecursoPost key={post.id} {...post} />
        ))}
      </div>
    </section>
  );
};

export default Recurso;