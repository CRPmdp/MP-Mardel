import { FaWhatsapp } from "react-icons/fa";
import styles from "./WhatsappFloat.module.css";

const WhatsappFloat = () => {
  return (
    <a
      href="https://wa.me/5492236752615"
      target="_blank"
      rel="noreferrer"
      className={styles.whatsappFloat}
      aria-label="Contactar por WhatsApp"
      title="Escribinos por WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
};

export default WhatsappFloat;