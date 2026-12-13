import styles from "./ReporteCero.module.css";
import { Link } from "react-router-dom";


const ReporteCero = () => {
  return (
    <article className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.h1}>
          Reporte Cero: El mapa de la policía de Mar del Plata, una necesidad
          local
        </h1>
        <p className={styles.dateText}>Diciembre de 2025</p>

        <p className={styles.introText}>
          Una publicación del <strong>Mapa de la Policía</strong>
        </p>
        <p className={styles.introText}>
          El Mapa de la Policía es una herramienta ciudadana que propone
          construir una{" "}
          <strong>RED DE CUIDADOS CONTRA LA VIOLENCIA POLICIAL</strong>,
          integrada por colectivos y personas de diversa procedencia y
          condición. El principal objetivo de esta iniciativa es{" "}
          <strong>VISIBILIZAR EL ABUSO</strong> de las fuerzas de seguridad para
          evitar que se naturalice.
        </p>
      </header>

      <section className={styles.section}>
        <p className={styles.text}>
          Mar del Plata no es ajena a la violencia policial. Como en el resto de
          la Provincia, los casos existen, circulan de boca en boca, en redes
          sociales y en denuncias que muchas veces no prosperan. Pero no hay un
          registro público, accesible y sistematizado que permita ver el
          fenómeno en conjunto: cuántos casos hay, dónde ocurren, quiénes son
          las víctimas, qué fuerzas intervienen.
        </p>

        <p className={styles.text}>
          La ciudad tiene particularidades que vuelven urgente ese registro. La
          temporada turística concentra operativos en la vía pública; los barrios
          populares conviven con requisas y detenciones por averiguación de
          identidad; trabajadores de la economía popular, manteros, cartoneros y
          trabajadoras sexuales son hostigados de manera sistemática. Sin datos,
          cada caso queda aislado, y la violencia se vuelve un rumor difícil de
          probar.
        </p>

        <p className={styles.text}>
          Un mapa local no resuelve todo, pero cambia el punto de partida:
          convierte denuncias dispersas en información pública, permite ver
          patrones, exigir rendición de cuentas y acompañar a las víctimas. No se
          trata solo de denunciar un hecho puntual: se trata de producir un
          registro colectivo que sirva para prevenir y para exigir justicia.
        </p>

        <p className={styles.text}>
          El Mapa de la Policía es una herramienta abierta. Para que funcione en
          Mar del Plata necesita de quienes habitan la ciudad: reportar casos,
          compartir el mapa, sumarse a la red de cuidados. La información es un
          derecho, y construirla entre muchas es la única forma de que no quede
          en manos de quienes ejercen la violencia.
        </p>

        <p className={styles.text}>
          Si vivís o conocés casos de violencia policial en Mar del Plata,
          escribinos. El mapa se construye con cada testimonio.
        </p>

        <Link to="/" className={styles.instagramButton}>
          Ver mapa
        </Link>
      </section>
    </article>
  );
};

export default ReporteCero;